import assert from "node:assert/strict";
import { cpSync, existsSync, mkdirSync, mkdtempSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";

import { patchDeploymentVariance } from "./deployment-variance-patch.js";
import type { DeploymentContextVarianceRecord } from "./types.js";
import { ENVELOPE_SCHEMA_VERSION } from "./types.js";

const REQUEST_TOKEN = "REQ-DDV-PATCH-TEST";

function resolveRepoRoot(): string {
  let dir = process.cwd();
  for (let i = 0; i < 6; i += 1) {
    if (
      existsSync(path.join(dir, "tied-project", "requirements.yaml"))
      || existsSync(path.join(dir, "tied", "requirements.yaml"))
    ) {
      return dir;
    }
    const parent = path.dirname(dir);
    if (parent === dir) break;
    dir = parent;
  }
  return path.resolve(process.cwd(), "..");
}

const REPO_ROOT = resolveRepoRoot();

function seedWorkingRoot(tempRoot: string): void {
  mkdirSync(path.join(tempRoot, "working", REQUEST_TOKEN), { recursive: true });
  mkdirSync(path.join(tempRoot, "tied-project"), { recursive: true });
  cpSync(path.join(REPO_ROOT, "tied-bundle"), path.join(tempRoot, "tied-bundle"), { recursive: true });
}

function sampleRecord(overrides: Partial<DeploymentContextVarianceRecord> = {}): DeploymentContextVarianceRecord {
  return {
    record_id: "var-fde-handoff-1",
    context_class: "fde_sustainment",
    variance_status: "aligned",
    reported_claim_label: "TIED-existing",
    observed_locator: { path: "tied-project/working/REQ-X/evidence/session-handoff.md" },
    proof_boundary: "metadata-only; not gate pass",
    ...overrides,
  };
}

describe("PATCH_DEPLOYMENT_VARIANCE [REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3]", () => {
  process.env.TIED_MCP_TEST_REPO_ROOT = REPO_ROOT;

  it("bootstraps envelope when missing", async () => {
    const tempRoot = mkdtempSync(path.join(os.tmpdir(), "ddv-patch-bootstrap-"));
    try {
      seedWorkingRoot(tempRoot);
      const result = await patchDeploymentVariance({
        request_token: REQUEST_TOKEN,
        project_root: tempRoot,
        record: sampleRecord(),
        generated_at: "2026-11-22T16:00:00.000Z",
      });
      assert.equal(result.ok, true);
      if (!result.ok) return;
      assert.equal(result.revision, 1);
      assert.equal(result.envelope.schema_version, ENVELOPE_SCHEMA_VERSION);
      assert.equal(result.envelope.deployment_context_variances?.length, 1);
      const envelopePath = path.join(
        tempRoot,
        "working",
        REQUEST_TOKEN,
        "evidence",
        "request-evidence-envelope.v1.json",
      );
      assert.ok(existsSync(envelopePath));
    } finally {
      rmSync(tempRoot, { recursive: true, force: true });
    }
  });

  it("upserts by record_id", async () => {
    const tempRoot = mkdtempSync(path.join(os.tmpdir(), "ddv-patch-upsert-"));
    try {
      seedWorkingRoot(tempRoot);
      const first = await patchDeploymentVariance({
        request_token: REQUEST_TOKEN,
        project_root: tempRoot,
        record: sampleRecord({ variance_status: "aligned" }),
        generated_at: "2026-11-22T16:00:01.000Z",
      });
      const second = await patchDeploymentVariance({
        request_token: REQUEST_TOKEN,
        project_root: tempRoot,
        record: sampleRecord({ variance_status: "drift", observed_locator: { path: "gates/pre.json" } }),
        generated_at: "2026-11-22T16:00:02.000Z",
      });
      assert.equal(first.ok, true);
      assert.equal(second.ok, true);
      if (!second.ok) return;
      assert.equal(second.envelope.deployment_context_variances?.length, 1);
      assert.equal(second.envelope.deployment_context_variances?.[0]?.variance_status, "drift");
    } finally {
      rmSync(tempRoot, { recursive: true, force: true });
    }
  });

  it("increments revision monotonically", async () => {
    const tempRoot = mkdtempSync(path.join(os.tmpdir(), "ddv-patch-revision-"));
    try {
      seedWorkingRoot(tempRoot);
      const a = await patchDeploymentVariance({
        request_token: REQUEST_TOKEN,
        project_root: tempRoot,
        record: sampleRecord({ record_id: "var-a" }),
      });
      const b = await patchDeploymentVariance({
        request_token: REQUEST_TOKEN,
        project_root: tempRoot,
        record: sampleRecord({ record_id: "var-b" }),
      });
      assert.equal(a.ok, true);
      assert.equal(b.ok, true);
      if (!a.ok || !b.ok) return;
      assert.equal(a.revision, 1);
      assert.equal(b.revision, 2);
    } finally {
      rmSync(tempRoot, { recursive: true, force: true });
    }
  });

  it("rejects expected_revision mismatch", async () => {
    const tempRoot = mkdtempSync(path.join(os.tmpdir(), "ddv-patch-conflict-"));
    try {
      seedWorkingRoot(tempRoot);
      const first = await patchDeploymentVariance({
        request_token: REQUEST_TOKEN,
        project_root: tempRoot,
        record: sampleRecord(),
        expected_revision: 0,
      });
      assert.equal(first.ok, true);
      const conflict = await patchDeploymentVariance({
        request_token: REQUEST_TOKEN,
        project_root: tempRoot,
        record: sampleRecord({ record_id: "var-other" }),
        expected_revision: 0,
      });
      assert.equal(conflict.ok, false);
      if (conflict.ok) return;
      assert.ok(conflict.gaps.some((gap) => gap.code === "envelope_revision_conflict"));
    } finally {
      rmSync(tempRoot, { recursive: true, force: true });
    }
  });
});