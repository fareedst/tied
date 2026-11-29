import { prettyCanonicalJson } from "../storage-dump.js";
import { promises as fs } from "node:fs";
import path from "node:path";
import { resolveRequestWorkingBase, resolveWorkingPath } from "../working-root.js";
import { createHash } from "node:crypto";

import { runAdversarialInquiry, type AdversarialInquiryInput, type AdversarialInquiryResult } from "./core.js";
import type { FidelityFinding, FidelityVerdict, ReadOnlyReport } from "./types.js";
import { validateModeAInquiryScope, inferScopeMode } from "./scope-validation.js";
import type {
  FindingLedger,
  FindingObservation,
  StrictEligibilityResult,
} from "./workflow.js";
import { appendFinding } from "./workflow.js";
import { stableHash } from "../checklist-validator.js";
import { tryPatchArtifactFile } from "../request-evidence-envelope/hooks.js";
import type { GatePhase } from "../request-evidence-envelope/types.js";
import { isValidWorkingRequestToken } from "../working-request-token.js";
import { resolveMcpPackageVersion } from "../server-version.js";
import { assertKnownLedgerLineKind, parseLedgerJsonlLine } from "./ledger-line-kinds.js";

export type GatePolicy = "advisory" | "strict-candidate" | "strict-approved";

export type HumanStrictApproval = {
  reviewer: string;
  approvedScope: string[];
  thresholds: Record<string, string | number>;
  waiverOwner: string;
  waiverExpiry: string;
  rollbackCriteria: string;
  approvalRevision: string;
  citdpRecord: string;
};

export type ScopedGateResult = {
  schemaVersion: "adversarial-inquiry-gate.v1";
  policy: GatePolicy;
  scope: string[];
  status: "passed" | "warn" | "blocked";
  blocking: boolean;
  verdict: FidelityVerdict;
  diagnostics: string[];
  proofBoundary: "human_decision";
  approvalRevision?: string;
};

export type ArtifactPaths = {
  directory: string;
  obligationReport: string;
  findingLedger: string;
  gateResult: string;
  evidenceProvenance: string;
};

export type PersistWorkingArtifactsInput = {
  repositoryRoot: string;
  requestToken: string;
  phase?: InquiryActivation["phase"];
  runId?: string;
  artifactRoot?: string;
  command?: string;
  report: ReadOnlyReport;
  ledger: FindingLedger;
  gate: ScopedGateResult;
  provenance: unknown;
  redact?: readonly string[];
};

export type PersistedArtifactReferences = {
  directory: string;
  obligationReport: string;
  findingLedger: string;
  gateResult: string;
  evidenceProvenance: string;
};

export type InquiryActivation = {
  runId: string;
  phase: "pre_implementation" | "verification" | "close_out" | "post_test";
};

export type InquiryActivationReceipt = {
  success: true;
  tool: "tied_adversarial_inquiry_run";
  request_token: string;
  project_id: string;
  run_id: string;
  phase: InquiryActivation["phase"];
  scope: string[];
  scope_hash: string;
  artifact_hashes: Record<string, string>;
};

export type InquiryActivationArtifacts = Record<string, {
  valid: true;
  request_token: string;
  project_id: string;
  run_id: string;
  phase: InquiryActivation["phase"];
  scope_hash: string;
  hash: string;
  path?: string;
}>;

export type ChecklistInquiryInput = AdversarialInquiryInput & {
  policy?: GatePolicy;
  humanApproval?: HumanStrictApproval;
  repositoryRoot?: string;
  requestToken?: string;
  artifactRoot?: string;
  provenance?: unknown;
  redact?: readonly string[];
  ledger?: FindingLedger;
  activation?: InquiryActivation;
};

export type ChecklistInquiryResult = AdversarialInquiryResult & {
  gate?: ScopedGateResult;
  artifacts?: PersistedArtifactReferences;
  activation?: {
    receipt: InquiryActivationReceipt;
    artifacts: InquiryActivationArtifacts;
  };
};

function sortedUnique(values: readonly string[]): string[] {
  return [
    ...new Set(
      values
        .filter((value): value is string => typeof value === "string")
        .map((value) => value.trim())
        .filter(Boolean),
    ),
  ].sort();
}

const INQUIRY_ACTIVATION_PHASES = new Set<InquiryActivation["phase"]>([
  "pre_implementation",
  "verification",
  "close_out",
  "post_test",
]);

/** Normalize MCP run_id + phase into activation pairing; both must be present and non-empty. */
export function normalizeInquiryActivation(
  runId: unknown,
  phase: unknown,
): InquiryActivation | undefined {
  if (typeof phase !== "string" || !INQUIRY_ACTIVATION_PHASES.has(phase as InquiryActivation["phase"])) {
    return undefined;
  }
  if (typeof runId !== "string") {
    return undefined;
  }
  const trimmedRunId = runId.trim();
  if (!trimmedRunId) {
    return undefined;
  }
  return { runId: trimmedRunId, phase: phase as InquiryActivation["phase"] };
}

function isWithin(root: string, candidate: string): boolean {
  const relative = path.relative(path.resolve(root), path.resolve(candidate));
  return relative === ""
    || (!relative.startsWith(`..${path.sep}`) && relative !== ".." && !path.isAbsolute(relative));
}

function validateApproval(
  approval: HumanStrictApproval | undefined,
  scope: readonly string[],
): string[] {
  if (!approval) return ["missing_human_approval"];
  const diagnostics: string[] = [];
  if (!approval.reviewer.trim()) diagnostics.push("missing_reviewer");
  if (!approval.approvalRevision.trim()) diagnostics.push("missing_approval_revision");
  if (!approval.citdpRecord.trim()) diagnostics.push("missing_citdp_record");
  if (!approval.rollbackCriteria.trim()) diagnostics.push("missing_rollback_criteria");
  if (!approval.waiverOwner.trim() || !approval.waiverExpiry.trim()) {
    diagnostics.push("missing_waiver_owner_or_expiry");
  }
  const expected = sortedUnique(scope);
  const approved = sortedUnique(approval.approvedScope);
  if (expected.length === 0
    || approved.length !== expected.length
    || expected.some((id, index) => approved[index] !== id)) {
    diagnostics.push("scope_mismatch");
  }
  if (Object.keys(approval.thresholds).length === 0) diagnostics.push("missing_thresholds");
  return diagnostics;
}

// [IMPL-TIED_ADVERSARIAL_INQUIRY_CHECKLIST] [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY] How: distinguish research profile, assurance profile, and gate policy before selecting checklist work.
export function evaluateScopedGate(input: {
  policy: GatePolicy;
  scope: readonly string[];
  verdict: FidelityVerdict;
  eligibility: StrictEligibilityResult;
  humanApproval?: HumanStrictApproval;
}): ScopedGateResult {
  const scope = sortedUnique(input.scope);
  const diagnostics = input.scope.length === 0 ? ["missing_scope"] : [];
  if (input.policy === "advisory") {
    return {
      schemaVersion: "adversarial-inquiry-gate.v1",
      policy: input.policy,
      scope,
      status: input.verdict === "PASS" ? "passed" : "warn",
      blocking: false,
      verdict: input.verdict,
      diagnostics,
      proofBoundary: "human_decision",
    };
  }
  if (input.policy === "strict-candidate") {
    return {
      schemaVersion: "adversarial-inquiry-gate.v1",
      policy: input.policy,
      scope,
      status: "warn",
      blocking: false,
      verdict: input.verdict,
      diagnostics: [...diagnostics, "strict_candidate_requires_human_approval"],
      proofBoundary: "human_decision",
    };
  }

  // [IMPL-TIED_ADVERSARIAL_INQUIRY_CHECKLIST] [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY] How: permit scoped blocking only after deterministic eligibility and explicit human CITDP approval; otherwise return warn-only.
  const approvalDiagnostics = validateApproval(input.humanApproval, scope);
  const eligibilityDiagnostics = input.eligibility.eligible
    ? []
    : input.eligibility.diagnostics.map((item) => item.code);
  const allDiagnostics = [...diagnostics, ...eligibilityDiagnostics, ...approvalDiagnostics];
  const canBlock = scope.length > 0
    && input.eligibility.eligible
    && approvalDiagnostics.length === 0;
  return {
    schemaVersion: "adversarial-inquiry-gate.v1",
    policy: input.policy,
    scope,
    status: canBlock ? (input.verdict === "PASS" ? "passed" : "blocked") : "warn",
    blocking: canBlock && input.verdict !== "PASS",
    verdict: input.verdict,
    diagnostics: sortedUnique(allDiagnostics),
    proofBoundary: "human_decision",
    approvalRevision: canBlock ? input.humanApproval?.approvalRevision : undefined,
  };
}

const MAX_RUN_ID_SEGMENT_LENGTH = 128;

// [IMPL-TIED_ADVERSARIAL_INQUIRY_CHECKLIST] [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY] How: filesystem-safe run directory segment under phase-{phase}/run-{segment}/.
export function sanitizeRunIdSegment(runId: string): string {
  const trimmed = typeof runId === "string" ? runId.trim() : "";
  if (!trimmed) {
    throw new Error("INVALID_SCOPE: empty run_id");
  }
  if (trimmed.length > MAX_RUN_ID_SEGMENT_LENGTH) {
    throw new Error("INVALID_SCOPE: run_id too long");
  }
  if (trimmed.includes("..") || trimmed.includes("/") || trimmed.includes("\\")) {
    throw new Error("INVALID_SCOPE: unsafe run_id");
  }
  return trimmed;
}

// [IMPL-TIED_ADVERSARIAL_INQUIRY_CHECKLIST] [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY] How: write deterministic snapshots and append-only findings below working/{REQ-TOKEN}/adversarial-inquiry without touching canonical TIED YAML.
export function resolveArtifactPaths(input: {
  repositoryRoot: string;
  requestToken: string;
  phase?: InquiryActivation["phase"];
  runId?: string;
  artifactRoot?: string;
}): ArtifactPaths {
  const requestToken =
    typeof input.requestToken === "string" ? input.requestToken.trim() : "";
  if (!isValidWorkingRequestToken(requestToken)) {
    throw new Error(`INVALID_SCOPE: invalid request token ${input.requestToken}`);
  }
  const repositoryRoot = path.resolve(input.repositoryRoot);
  const inquiryRoot = resolveWorkingPath(repositoryRoot, requestToken, "adversarial-inquiry");
  let directory: string;
  if (input.artifactRoot) {
    directory = path.resolve(input.artifactRoot);
  } else if (input.phase && input.runId) {
    const segment = sanitizeRunIdSegment(input.runId);
    directory = path.join(inquiryRoot, `phase-${input.phase}`, `run-${segment}`);
  } else if (input.phase) {
    directory = path.join(inquiryRoot, `phase-${input.phase}`);
  } else {
    directory = inquiryRoot;
  }
  directory = path.resolve(directory);
  const localBase = resolveRequestWorkingBase(repositoryRoot, requestToken, "local");
  const committedBase = resolveRequestWorkingBase(repositoryRoot, requestToken, "committed");
  const withinRequest =
    isWithin(localBase, directory)
    || isWithin(committedBase, directory)
    || directory === localBase
    || directory === committedBase;
  if (!withinRequest || !isWithin(inquiryRoot, directory)) {
    throw new Error(`UNSAFE_ARTIFACT_PATH: ${directory}`);
  }
  return {
    directory,
    obligationReport: path.join(directory, "obligation-report.json"),
    findingLedger: path.join(directory, "finding-ledger.jsonl"),
    gateResult: path.join(directory, "gate-result.json"),
    evidenceProvenance: path.join(directory, "evidence-provenance.json"),
  };
}

export function relativeArtifactPath(repositoryRoot: string, filePath: string): string {
  return path.relative(path.resolve(repositoryRoot), path.resolve(filePath)).split(path.sep).join("/");
}

function redactValue(value: unknown, secrets: readonly string[]): unknown {
  if (typeof value === "string") {
    return secrets.filter(Boolean).reduce(
      (result, secret) => result.split(secret).join("[REDACTED]"),
      value,
    );
  }
  if (Array.isArray(value)) return value.map((item) => redactValue(item, secrets));
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, redactValue(item, secrets)]),
    );
  }
  return value;
}

function stableValue(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stableValue);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([key, item]) => [key, stableValue(item)]),
    );
  }
  return value;
}

function stableJson(value: unknown): string {
  return `${prettyCanonicalJson(stableValue(value))}\n`;
}

function contentHash(value: string): string {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

async function atomicWrite(filePath: string, value: unknown): Promise<void> {
  const temporary = `${filePath}.tmp-${process.pid}`;
  await fs.writeFile(temporary, stableJson(value), { encoding: "utf8", mode: 0o600 });
  await fs.rename(temporary, filePath);
}

type LedgerLine =
  | { schemaVersion: "adversarial-inquiry-finding.v1"; kind: "finding"; finding: FindingLedger["findings"][number] }
  | { schemaVersion: "adversarial-inquiry-finding.v1"; kind: "duplicate_link"; link: [string, string] }
  | { schemaVersion: "adversarial-inquiry-finding.v1"; kind: "disposition" };

// [IMPL-TIED_ADVERSARIAL_INQUIRY] [IMPL-TIED_AI_MODE_B_FINDING_DISPOSITION] [REQ-TIED_ADVERSARIAL_INQUIRY]
// How: APPEND_FINDING_LEDGER — scan existing JSONL with the same kinds as ledger-replay (disposition is audit-only).
function ingestExistingLedgerLine(
  parsed: Record<string, unknown>,
  findingIds: Set<string>,
  links: Set<string>,
  ledgerLine: number,
): void {
  assertKnownLedgerLineKind(parsed, ledgerLine);
  const kind = parsed.kind;
  if (kind === "finding") {
    const finding = parsed.finding;
    if (isRecord(finding) && typeof finding.id === "string") {
      findingIds.add(finding.id);
    }
    return;
  }
  if (kind === "duplicate_link") {
    const link = parsed.link;
    if (Array.isArray(link) && link.length === 2) {
      links.add(link.join("\0"));
    }
    return;
  }
  if (kind === "disposition") {
    return;
  }
  if (kind === undefined) {
    const finding = isRecord(parsed.finding) ? parsed.finding : parsed;
    if (isRecord(finding) && typeof finding.id === "string") {
      findingIds.add(finding.id);
    }
    return;
  }
  throw new Error(`unknown_ledger_line_kind:${String(kind)}`);
}

async function appendLedger(filePath: string, ledger: FindingLedger): Promise<void> {
  let existing = "";
  try {
    existing = await fs.readFile(filePath, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
  const findingIds = new Set<string>();
  const links = new Set<string>();
  const existingLines = existing.split("\n").filter(Boolean);
  for (const [index, line] of existingLines.entries()) {
    const parsed = parseLedgerJsonlLine(line, index + 1);
    ingestExistingLedgerLine(parsed, findingIds, links, index + 1);
  }
  const additions: string[] = [];
  for (const finding of [...ledger.findings].sort((left, right) => left.id.localeCompare(right.id))) {
    if (findingIds.has(finding.id)) continue;
    additions.push(JSON.stringify({
      schemaVersion: "adversarial-inquiry-finding.v1",
      kind: "finding",
      finding: stableValue(finding),
    }));
    findingIds.add(finding.id);
  }
  for (const link of [...ledger.duplicateLinks].sort(([left], [right]) => left.localeCompare(right))) {
    const key = link.join("\0");
    if (links.has(key)) continue;
    additions.push(JSON.stringify({
      schemaVersion: "adversarial-inquiry-finding.v1",
      kind: "duplicate_link",
      link,
    }));
    links.add(key);
  }
  if (additions.length > 0) await fs.appendFile(filePath, `${additions.join("\n")}\n`, "utf8");
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// [IMPL-REQUEST_EVIDENCE_ENVELOPE] [ARCH-REQUEST_EVIDENCE_ENVELOPE] [REQ-REQUEST_EVIDENCE_ENVELOPE] How: A3 provenance identity at write time.
function enrichProvenanceIdentity(input: {
  provenance: unknown;
  requestToken: string;
  phase?: InquiryActivation["phase"];
  runId?: string;
  command?: string;
}): Record<string, unknown> {
  const envelope = isRecord(input.provenance) ? structuredClone(input.provenance) : {};
  const inner = isRecord(envelope.provenance)
    ? structuredClone(envelope.provenance)
    : envelope;
  const provenanceBody = isRecord(inner) ? inner : {};
  provenanceBody.request_token = provenanceBody.request_token ?? input.requestToken;
  if (input.phase) {
    provenanceBody.phase = provenanceBody.phase ?? input.phase;
  }
  provenanceBody.run_id = provenanceBody.run_id ?? input.runId ?? (input.phase ? `run-${input.phase}` : "run-unknown");
  provenanceBody.command = provenanceBody.command ?? input.command ?? "tied_adversarial_inquiry_run";
  provenanceBody.tool_version = provenanceBody.tool_version ?? resolveMcpPackageVersion();
  return {
    schemaVersion: "adversarial-inquiry-provenance.v1",
    provenance: provenanceBody,
  };
}

async function patchInquiryEnvelopeArtifacts(
  input: PersistWorkingArtifactsInput,
  paths: PersistedArtifactReferences,
): Promise<void> {
  const phase = input.phase as GatePhase | undefined;
  const run = phase
    ? {
        run_id: input.runId ?? `run-${phase}`,
        phase,
        started_at: null,
        generator: "tied_adversarial_inquiry_run",
      }
    : undefined;
  const patchArgs = {
    request_token: input.requestToken,
    project_root: input.repositoryRoot,
    phase,
    run,
  };
  await tryPatchArtifactFile({
    ...patchArgs,
    absolute_path: paths.obligationReport,
    kind: "adversarial_inquiry_obligation",
    schema_version: "adversarial-inquiry-report.v1",
    proof_boundaries: ["gate_decision_only"],
  });
  await tryPatchArtifactFile({
    ...patchArgs,
    absolute_path: paths.gateResult,
    kind: "adversarial_inquiry_gate",
    schema_version: "adversarial-inquiry-gate.v1",
    proof_boundaries: ["gate_decision_only"],
  });
  await tryPatchArtifactFile({
    ...patchArgs,
    absolute_path: paths.evidenceProvenance,
    kind: "adversarial_inquiry_provenance",
    schema_version: "adversarial-inquiry-provenance.v1",
    proof_boundaries: ["provenance_identity"],
  });
  await tryPatchArtifactFile({
    ...patchArgs,
    absolute_path: paths.findingLedger,
    kind: "adversarial_inquiry_ledger",
    schema_version: "adversarial-inquiry-finding.v1",
    proof_boundaries: ["gate_decision_only"],
  });
}

// [IMPL-TIED_ADVERSARIAL_INQUIRY_CHECKLIST] [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY] How: write deterministic snapshots and append-only findings below working/{REQ-TOKEN}/adversarial-inquiry without touching canonical TIED YAML.
export async function persistWorkingArtifacts(
  input: PersistWorkingArtifactsInput,
): Promise<PersistedArtifactReferences> {
  const paths = resolveArtifactPaths({
    repositoryRoot: input.repositoryRoot,
    requestToken: input.requestToken,
    phase: input.phase,
    runId: input.runId,
    artifactRoot: input.artifactRoot,
  });
  await fs.mkdir(paths.directory, { recursive: true, mode: 0o700 });
  const secrets = input.redact ?? [];
  const provenanceDocument = enrichProvenanceIdentity({
    provenance: input.provenance,
    requestToken: input.requestToken,
    phase: input.phase,
    runId: input.runId,
    command: input.command,
  });
  await atomicWrite(paths.obligationReport, redactValue(input.report, secrets));
  await atomicWrite(paths.gateResult, redactValue(input.gate, secrets));
  await atomicWrite(paths.evidenceProvenance, redactValue(provenanceDocument, secrets));
  await appendLedger(paths.findingLedger, input.ledger);
  try {
    await fs.access(paths.findingLedger);
  } catch {
    await fs.writeFile(paths.findingLedger, "", { encoding: "utf8", mode: 0o600 });
  }
  await patchInquiryEnvelopeArtifacts(input, paths);
  return paths;
}

function findingObservation(finding: FidelityFinding, scope: readonly string[]): FindingObservation {
  return {
    obligationId: scope[0] ?? finding.id,
    blockRevision: "report",
    dimension: "semantic_fidelity",
    statementId: finding.statementId,
    message: finding.message,
    evidenceRefs: finding.evidenceRefs ?? [],
    proofBoundary: finding.proofBoundary,
  };
}

// [IMPL-TIED_ADVERSARIAL_INQUIRY_CHECKLIST] [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY] How: invoke the existing read-only analyzer for the declared checklist scope and preserve its proof boundaries.
export async function runChecklistInquiry(input: ChecklistInquiryInput): Promise<ChecklistInquiryResult> {
  const scopeMode = inferScopeMode(input.scope);
  if (scopeMode === "mixed") {
    throw new Error("INVALID_SCOPE: Scope mixes criterion IDs and block identities.");
  }
  if (scopeMode === "block") {
    const scopeValidation = validateModeAInquiryScope(input.scope, input.graph);
    if (!scopeValidation.ok) {
      throw new Error(`${scopeValidation.error.code}: ${scopeValidation.error.message}`);
    }
  }
  const result = runAdversarialInquiry(input);
  if (!result.ok) return result;
  const policy = input.policy ?? "advisory";
  const eligibility = input.eligibility ?? {
    eligible: true,
    diagnostics: [],
    proofBoundary: "human_decision" as const,
  };
  const gate = evaluateScopedGate({
    policy,
    scope: input.scope,
    verdict: result.verdict,
    eligibility,
    humanApproval: input.humanApproval,
  });
  if (!input.repositoryRoot && !input.requestToken) return { ...result, gate };
  if (!input.repositoryRoot || !input.requestToken) {
    throw new Error("INVALID_SCOPE: repositoryRoot and requestToken are both required for artifact persistence");
  }
  const ledger = input.ledger ?? { findings: [], duplicateLinks: [] };
  // [IMPL-TIED_ADVERSARIAL_INQUIRY_CHECKLIST] [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY] How: append observed findings and deterministic duplicate links without promoting them to canonical intent or LEAP actions.
  for (const finding of result.report.findings) {
    const observation = findingObservation(finding, input.scope);
    appendFinding(ledger, observation);
  }
  const artifacts = await persistWorkingArtifacts({
    repositoryRoot: input.repositoryRoot,
    requestToken: input.requestToken,
    phase: input.activation?.phase,
    runId: input.activation?.runId,
    artifactRoot: input.artifactRoot,
    command: "tied_adversarial_inquiry_run",
    report: result.report,
    ledger,
    gate,
    provenance: input.provenance ?? {
      scope: [...input.scope].sort(),
      proofBoundaries: result.report.proofBoundaries,
    },
    redact: input.redact,
  });
  if (!input.activation) return { ...result, gate, artifacts };
  const requestToken = input.requestToken.trim();
  const projectId = input.graph.projectId;
  const scope = [...input.scope];
  const scopeHash = stableHash(scope);
  const files = {
    "obligation-report.json": artifacts.obligationReport,
    "finding-ledger.jsonl": artifacts.findingLedger,
    "gate-result.json": artifacts.gateResult,
    "evidence-provenance.json": artifacts.evidenceProvenance,
  };
  const hashes: Record<string, string> = {};
  const activationArtifacts: InquiryActivationArtifacts = {};
  for (const [name, filePath] of Object.entries(files)) {
    const contents = await fs.readFile(filePath, "utf8");
    hashes[name] = contentHash(contents);
    activationArtifacts[name] = {
      valid: true,
      request_token: requestToken,
      project_id: projectId,
      run_id: input.activation.runId,
      phase: input.activation.phase,
      scope_hash: scopeHash,
      hash: hashes[name],
      path: relativeArtifactPath(input.repositoryRoot, filePath),
    };
  }
  return {
    ...result,
    gate,
    artifacts,
    activation: {
      receipt: {
        success: true,
        tool: "tied_adversarial_inquiry_run",
        request_token: requestToken,
        project_id: projectId,
        run_id: input.activation.runId,
        phase: input.activation.phase,
        scope,
        scope_hash: scopeHash,
        artifact_hashes: hashes,
      },
      artifacts: activationArtifacts,
    },
  };
}
