import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, it } from "node:test";
import { computeAdversarialInquiryDistFingerprint } from "./dist-fingerprint.js";
import { runLinkedMcpCapabilityProbe } from "./probe.js";
import {
  captureAdversarialInquiryBootSnapshot,
  resetAdversarialInquiryBootSnapshotForTests,
} from "./runtime-snapshot.js";
import {
  resetServerInfoRuntimeContextForTests,
  setServerInfoRuntimeContext,
} from "../server-info/runtime-context.js";

function seedDist(root: string, content: string): void {
  const distDir = path.join(root, "mcp-server", "dist", "adversarial-inquiry");
  fs.mkdirSync(distDir, { recursive: true });
  fs.writeFileSync(path.join(distDir, "probe-fixture.js"), content);
}

describe("tied_linked_mcp_capability_probe [REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION]", () => {
  it("P1 reports stale false when boot fingerprint matches disk", async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "tied-probe-ok-"));
    seedDist(root, "v1");
    const env = { TIED_STORE_ROOT: root } as NodeJS.ProcessEnv;
    resetServerInfoRuntimeContextForTests();
    setServerInfoRuntimeContext({
      implementation: { name: "tied-yaml", version: "0.0.0-test" },
      toolProfile: "core",
      activeToolCount: 1,
      resourcesRegistered: false,
      processEnv: env,
    });
    captureAdversarialInquiryBootSnapshot(env);
    const result = await runLinkedMcpCapabilityProbe(env);
    assert.equal(result.stale, false);
    assert.equal(result.diagnostics.length, 0);
    resetAdversarialInquiryBootSnapshotForTests();
  });

  it("P2 reports stale true when dist changes after boot capture", async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "tied-probe-stale-"));
    seedDist(root, "v1");
    const env = { TIED_STORE_ROOT: root } as NodeJS.ProcessEnv;
    resetServerInfoRuntimeContextForTests();
    setServerInfoRuntimeContext({
      implementation: { name: "tied-yaml", version: "0.0.0-test" },
      toolProfile: "core",
      activeToolCount: 1,
      resourcesRegistered: false,
      processEnv: env,
    });
    captureAdversarialInquiryBootSnapshot(env);
    seedDist(root, "v2-changed");
    const result = await runLinkedMcpCapabilityProbe(env);
    assert.equal(result.stale, true);
    assert.ok(result.diagnostics.some((d) => d.includes("dist_fingerprint_boot_vs_disk")));
    resetAdversarialInquiryBootSnapshotForTests();
  });

  it("P3 reports stale when boot snapshot was never captured", async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "tied-probe-noboot-"));
    seedDist(root, "v1");
    const env = { TIED_STORE_ROOT: root } as NodeJS.ProcessEnv;
    resetServerInfoRuntimeContextForTests();
    resetAdversarialInquiryBootSnapshotForTests();
    setServerInfoRuntimeContext({
      implementation: { name: "tied-yaml", version: "0.0.0-test" },
      toolProfile: "core",
      activeToolCount: 1,
      resourcesRegistered: false,
      processEnv: env,
    });
    const result = await runLinkedMcpCapabilityProbe(env);
    assert.equal(result.stale, true);
    assert.ok(result.diagnostics.some((d) => d.includes("boot_snapshot_missing")));
  });
});