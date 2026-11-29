import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

import { resolveArtifactPaths, type InquiryActivation } from "./checklist-integration.js";
import {
  collectObservedInformationalFindingIds,
  hasObservedNonInformationalFindings,
  replayEffectiveFindingLifecycles,
} from "./ledger-replay.js";

export const DISPOSITION_TOOL_NAME = "tied_adversarial_inquiry_finding_disposition_apply";

export type DispositionToLifecycle = "accepted" | "resolved" | "waived";

export type FindingDispositionInput = {
  repository_root: string;
  request_token: string;
  phase: InquiryActivation["phase"];
  run_id: string;
  scope_hash: string;
  dispositions?: Array<{
    finding_id: string;
    to_lifecycle: DispositionToLifecycle;
    rationale?: string;
    sponsor_ref?: string;
    accepted_risk_expires_at?: string;
  }>;
  bulk?: {
    mode: "informational_observed";
    gate_verdict: "PASS";
  };
};

export type FindingDispositionResult =
  | {
      ok: true;
      ledger_path: string;
      artifact_hash: string;
      disposition_line_count: number;
      activation_patch: { artifact_hashes: Record<string, string> };
    }
  | { ok: false; error: string; code?: string };

function contentHash(value: string): string {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

function stableDispositionLine(record: Record<string, unknown>): string {
  return `${JSON.stringify(record)}\n`;
}

// [IMPL-TIED_AI_MODE_B_FINDING_DISPOSITION] [REQ-TIED_ADVERSARIAL_INQUIRY]
// How: APPEND_FINDING_DISPOSITION — sanctioned ledger append with hash refresh.
export async function applyFindingDisposition(
  input: FindingDispositionInput,
): Promise<FindingDispositionResult> {
  const runId = input.run_id?.trim();
  const scopeHash = input.scope_hash?.trim();
  if (!runId || !scopeHash) {
    return { ok: false, error: "run_id and scope_hash are required", code: "INVALID_BINDING" };
  }
  if (!input.phase) {
    return { ok: false, error: "phase is required", code: "INVALID_BINDING" };
  }

  let paths;
  try {
    paths = resolveArtifactPaths({
      repositoryRoot: input.repository_root,
      requestToken: input.request_token,
      phase: input.phase,
      runId: input.run_id,
    });
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    return { ok: false, error: msg, code: "INVALID_SCOPE" };
  }

  let ledgerText: string;
  try {
    ledgerText = await fs.readFile(paths.findingLedger, "utf8");
  } catch {
    return { ok: false, error: "finding-ledger.jsonl not found", code: "MISSING_LEDGER" };
  }

  const ledgerHashBefore = contentHash(ledgerText);
  const knownIds = new Set(replayEffectiveFindingLifecycles(ledgerText).keys());

  let targets: Array<{
    finding_id: string;
    to_lifecycle: DispositionToLifecycle;
    rationale?: string;
    sponsor_ref?: string;
    accepted_risk_expires_at?: string;
  }> = input.dispositions ?? [];
  let bulkGateSnapshotId: string | undefined;

  if (input.bulk?.mode === "informational_observed") {
    if (input.bulk.gate_verdict !== "PASS") {
      return { ok: false, error: "bulk requires gate_verdict PASS", code: "BULK_GATE_MISMATCH" };
    }
    let gateVerdict: string | undefined;
    let gateRaw = "";
    try {
      gateRaw = await fs.readFile(paths.gateResult, "utf8");
      const gate = JSON.parse(gateRaw) as Record<string, unknown>;
      gateVerdict = typeof gate.verdict === "string" ? gate.verdict : undefined;
    } catch {
      return { ok: false, error: "gate-result.json unreadable for bulk", code: "BULK_GATE_MISMATCH" };
    }
    if (gateVerdict !== "PASS") {
      return { ok: false, error: "gate verdict is not PASS", code: "BULK_GATE_MISMATCH" };
    }
    bulkGateSnapshotId = contentHash(gateRaw);
    if (hasObservedNonInformationalFindings(ledgerText)) {
      return {
        ok: false,
        error: "bulk informational_observed cannot target non-informational observed findings",
        code: "BULK_NON_INFORMATIONAL_OBSERVED",
      };
    }
    targets = collectObservedInformationalFindingIds(ledgerText).map((finding_id) => ({
      finding_id,
      to_lifecycle: "accepted" as const,
    }));
  }

  if (targets.length === 0) {
    return { ok: false, error: "no dispositions to apply", code: "EMPTY_DISPOSITION" };
  }

  const additions: string[] = [];
  const disposedAt = new Date().toISOString();
  for (const item of targets) {
    if (!input.bulk && item.to_lifecycle === "accepted" && !item.sponsor_ref?.trim()) {
      return { ok: false, error: "sponsor_ref is required for accepted dispositions", code: "SPONSOR_REF_REQUIRED" };
    }
    if (item.accepted_risk_expires_at && !Number.isFinite(Date.parse(item.accepted_risk_expires_at))) {
      return {
        ok: false,
        error: "accepted_risk_expires_at must be ISO-8601",
        code: "INVALID_ACCEPTED_RISK_EXPIRY",
      };
    }
    if (!knownIds.has(item.finding_id)) {
      return { ok: false, error: `unknown finding_id ${item.finding_id}`, code: "UNKNOWN_FINDING_ID" };
    }
    const effective = replayEffectiveFindingLifecycles(ledgerText).get(item.finding_id);
    if (effective !== "observed") {
      return { ok: false, error: `finding ${item.finding_id} is not observed`, code: "NOT_OBSERVED" };
    }
    additions.push(
      stableDispositionLine({
        schemaVersion: "adversarial-inquiry-finding.v1",
        kind: "disposition",
        target_finding_id: item.finding_id,
        to_lifecycle: item.to_lifecycle,
        run_id: runId,
        scope_hash: scopeHash,
        disposed_at: disposedAt,
        disposed_by: DISPOSITION_TOOL_NAME,
        ledger_hash_before: ledgerHashBefore,
        ...(item.rationale ? { rationale: item.rationale } : {}),
        ...(item.sponsor_ref ? { sponsor_ref: item.sponsor_ref } : {}),
        ...(item.accepted_risk_expires_at ? { accepted_risk_expires_at: item.accepted_risk_expires_at } : {}),
        ...(bulkGateSnapshotId ? { gate_snapshot_id: bulkGateSnapshotId } : {}),
      }),
    );
  }

  await fs.appendFile(paths.findingLedger, additions.join(""), { encoding: "utf8", mode: 0o600 });
  const updatedText = await fs.readFile(paths.findingLedger, "utf8");
  const artifactHash = contentHash(updatedText);

  return {
    ok: true,
    ledger_path: path.relative(path.resolve(input.repository_root), paths.findingLedger),
    artifact_hash: artifactHash,
    disposition_line_count: additions.length,
    activation_patch: {
      artifact_hashes: {
        "finding-ledger.jsonl": artifactHash,
      },
    },
  };
}