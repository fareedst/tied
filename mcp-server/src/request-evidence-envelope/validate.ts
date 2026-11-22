/**
 * [IMPL-REQUEST_EVIDENCE_ENVELOPE] [ARCH-REQUEST_EVIDENCE_ENVELOPE] [REQ-REQUEST_EVIDENCE_ENVELOPE]
 * VALIDATE_REQUEST_EVIDENCE_ENVELOPE
 */

import { promises as fs } from "node:fs";
import path from "node:path";

import { INTEGRATED_ENVELOPE_BLOCKING_PROCESS_GAPS, PROCESS_ADHERENCE_GAP_CODE_SET } from "./gap-codes.js";
import { collectDeploymentVarianceAdvisoryGaps } from "./deployment-variance.js";
import { collectIndependentProofAdvisoryGaps } from "./proof-kinds.js";
import { PROCESS_WARN_GAP_CODES } from "./process-adherence-gaps.js";
import { normalizeEnvelope } from "./normalize.js";
import type {
  RequestEvidenceEnvelope,
  ValidateRequestEvidenceEnvelopeInput,
  ValidateRequestEvidenceEnvelopeResult,
} from "./types.js";
import { isValidWorkingRequestToken } from "../working-request-token.js";
import { ENVELOPE_SCHEMA_VERSION } from "./types.js";

const FORBIDDEN_FIELDS = ["maturity_score", "maturity", "ranking", "client_rank"];

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function collectForbiddenFields(value: unknown, prefix = "", out: string[] = []): string[] {
  if (Array.isArray(value)) {
    value.forEach((item, index) => collectForbiddenFields(item, `${prefix}[${index}]`, out));
    return out;
  }
  if (!isRecord(value)) return out;
  for (const [key, nested] of Object.entries(value)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (FORBIDDEN_FIELDS.includes(key)) out.push(fullKey);
    collectForbiddenFields(nested, fullKey, out);
  }
  return out;
}

function validateShape(envelope: RequestEvidenceEnvelope): string[] {
  const diagnostics: string[] = [];
  if (envelope.schema_version !== ENVELOPE_SCHEMA_VERSION) {
    diagnostics.push("envelope_schema_invalid:schema_version");
  }
  const requestToken = envelope.identity?.request_token;
  if (!requestToken || !isValidWorkingRequestToken(requestToken)) {
    diagnostics.push("envelope_schema_invalid:identity.request_token");
  }
  if (!envelope.envelope_meta?.generator) {
    diagnostics.push("envelope_schema_invalid:envelope_meta.generator");
  }
  if (typeof envelope.envelope_meta?.revision !== "number") {
    diagnostics.push("envelope_schema_invalid:envelope_meta.revision");
  }
  if (!Array.isArray(envelope.artifacts)) {
    diagnostics.push("envelope_schema_invalid:artifacts");
  }
  for (const artifact of Array.isArray(envelope.artifacts) ? envelope.artifacts : []) {
    if (!artifact.kind || !artifact.path || !artifact.content_hash) {
      diagnostics.push("envelope_schema_invalid:artifacts[]");
      break;
    }
    if (!artifact.content_hash.startsWith("sha256:")) {
      diagnostics.push("envelope_schema_invalid:artifacts[].content_hash");
      break;
    }
  }
  if (!Array.isArray(envelope.gaps)) {
    diagnostics.push("envelope_schema_invalid:gaps");
  }
  for (const gap of Array.isArray(envelope.gaps) ? envelope.gaps : []) {
    if (!gap.code || !gap.severity) {
      diagnostics.push("envelope_schema_invalid:gaps[]");
      break;
    }
  }
  diagnostics.push(...collectForbiddenFields(envelope).map((field) => `envelope_schema_invalid:forbidden_field:${field}`));
  return diagnostics;
}

export async function validateRequestEvidenceEnvelope(
  input: ValidateRequestEvidenceEnvelopeInput,
): Promise<ValidateRequestEvidenceEnvelopeResult> {
  let envelope = input.envelope;
  const diagnostics: string[] = [];

  if (!envelope && input.envelope_path) {
    const projectRoot = input.project_root ? path.resolve(input.project_root) : process.cwd();
    const absolute = path.isAbsolute(input.envelope_path)
      ? input.envelope_path
      : path.join(projectRoot, input.envelope_path);
    if (input.project_root && !absolute.startsWith(projectRoot)) {
      return { ok: false, diagnostics: ["envelope_schema_invalid:path_outside_project"] };
    }
    try {
      const raw = await fs.readFile(absolute, "utf8");
      envelope = JSON.parse(raw) as RequestEvidenceEnvelope;
    } catch {
      return { ok: false, diagnostics: ["envelope_schema_invalid:read_failed"] };
    }
  }

  if (!envelope) {
    return { ok: false, diagnostics: ["envelope_schema_invalid:missing_envelope"] };
  }

  diagnostics.push(...validateShape(envelope));
  if (diagnostics.length > 0) {
    return { ok: false, diagnostics };
  }

  // [IMPL-TIED_CHECKER_BACKED_ENVELOPE_PROOF] [ARCH-TIED_CHECKER_BACKED_ENVELOPE_PROOF] [REQ-TIED_TESTS_CHECKER_CLAIM_COMPOSE]
  const independentProofGaps = collectIndependentProofAdvisoryGaps(envelope.independent_proofs);
  const deploymentVarianceGaps = collectDeploymentVarianceAdvisoryGaps(
    envelope.deployment_context_variances,
  );
  const advisoryGaps = [...independentProofGaps, ...deploymentVarianceGaps];
  const envelopeWithAdvisoryGaps =
    advisoryGaps.length > 0
      ? { ...envelope, gaps: [...envelope.gaps, ...advisoryGaps] }
      : envelope;
  const normalized = normalizeEnvelope(envelopeWithAdvisoryGaps);
  const errorGaps = normalized.gaps.filter((gap) => gap.severity === "error");
  const warnGaps = normalized.gaps.filter((gap) => gap.severity === "warn");
  const processWarnGaps = warnGaps.filter(
    (gap) => PROCESS_WARN_GAP_CODES.has(gap.code) || PROCESS_ADHERENCE_GAP_CODE_SET.has(gap.code),
  );
  let blockingGapCount = errorGaps.length;
  const advisoryGapCount = warnGaps.length;
  const depthTier = normalized.identity?.depth_tier;
  const integratedDepth = depthTier === "integrated" || depthTier === "strict_candidate";
  const failOnProcessGaps = input.fail_on_process_gaps === true;
  const integratedEnvelopeBlocking = integratedDepth && Boolean(input.fail_on_error_gaps);
  const blockingProcessGaps = processWarnGaps.filter((gap) => {
    if (failOnProcessGaps) return true;
    if (integratedEnvelopeBlocking && INTEGRATED_ENVELOPE_BLOCKING_PROCESS_GAPS.has(gap.code)) {
      return true;
    }
    return false;
  });

  if (blockingProcessGaps.length > 0) {
    blockingGapCount += blockingProcessGaps.length;
    return {
      ok: false,
      envelope: normalized,
      diagnostics: [
        ...diagnostics,
        ...blockingProcessGaps.map((gap) => `envelope_process_gap:${gap.code}`),
      ],
      blocking_gap_count: blockingGapCount,
      advisory_gap_count: advisoryGapCount,
    };
  }

  if (input.fail_on_error_gaps && errorGaps.length > 0) {
    return {
      ok: false,
      envelope: normalized,
      diagnostics: [
        ...diagnostics,
        ...errorGaps.map((gap) => `envelope_blocking_gap:${gap.code}`),
      ],
      blocking_gap_count: blockingGapCount,
      advisory_gap_count: advisoryGapCount,
    };
  }

  return {
    ok: true,
    envelope: normalized,
    diagnostics,
    blocking_gap_count: blockingGapCount,
    advisory_gap_count: advisoryGapCount,
  };
}
