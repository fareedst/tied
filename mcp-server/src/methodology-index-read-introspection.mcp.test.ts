/**
 * [REQ-TIED_MCP_INDEX_READ_INTROSPECTION] Contract tests C1, H1 (store layout).
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, it } from "node:test";
import { allTools } from "./tools/index.js";
import { assembleHealthChecks } from "./server-info/health.js";
import {
  bindWritableProjectCorpus,
  restoreClientPathEnv,
  snapshotClientPathEnv,
} from "./test-helpers/client-path-env.js";
import { clearBasePathCache } from "./yaml-loader.js";

function toolHandler(name: string) {
  const tool = allTools.find((candidate) => candidate.name === name);
  assert.ok(tool, `missing tool ${name}`);
  return tool.handler;
}

describe("methodology index read introspection [REQ-TIED_MCP_INDEX_READ_INTROSPECTION]", () => {
  const savedEnv = snapshotClientPathEnv();

  afterEach(() => {
    restoreClientPathEnv(savedEnv);
    clearBasePathCache();
  });

  it("C1: tied_config_get_base_path exposes index_read_mode and methodology_root_source", async () => {
    const storeCheckout = fs.mkdtempSync(path.join(os.tmpdir(), "iri-config-tool-"));
    const tiedDir = path.join(storeCheckout, "tied-project");
    const bundleDir = path.join(storeCheckout, "tied-bundle");
    fs.mkdirSync(tiedDir, { recursive: true });
    fs.mkdirSync(bundleDir, { recursive: true });
    fs.writeFileSync(path.join(bundleDir, "requirements.yaml"), "{}\n", "utf8");
    fs.writeFileSync(path.join(tiedDir, "requirements.yaml"), "{}\n", "utf8");
    bindWritableProjectCorpus(tiedDir);
    delete process.env.TIED_STORE_ROOT;
    delete process.env.TIED_CLIENT_BUNDLE_PATH;
    delete process.env.TIED_METHODOLOGY_BUNDLE_PATH;
    clearBasePathCache();
    const handler = toolHandler("tied_config_get_base_path");
    const result = await handler({});
    const text = (result as { content: { text: string }[] }).content[0]?.text;
    assert.ok(text);
    const payload = JSON.parse(text) as Record<string, unknown>;
    assert.equal(payload.index_read_mode, "merged");
    assert.equal(payload.methodology_root_source, "store_sibling");
    assert.ok(payload.bundle_root);
    fs.rmSync(storeCheckout, { recursive: true, force: true });
  });

  it("H1: store layout methodology_corpus is not not_applicable when sibling bundle exists", async () => {
    const storeCheckout = fs.mkdtempSync(path.join(os.tmpdir(), "iri-health-store-"));
    const tiedDir = path.join(storeCheckout, "tied-project");
    const bundleDir = path.join(storeCheckout, "tied-bundle");
    fs.mkdirSync(tiedDir, { recursive: true });
    fs.mkdirSync(bundleDir, { recursive: true });
    fs.writeFileSync(path.join(bundleDir, "requirements.yaml"), "{}\n", "utf8");
    fs.writeFileSync(path.join(tiedDir, "requirements.yaml"), "{}\n", "utf8");
    bindWritableProjectCorpus(tiedDir);
    delete process.env.TIED_STORE_ROOT;
    delete process.env.TIED_CLIENT_BUNDLE_PATH;
    clearBasePathCache();
    const checks = await assembleHealthChecks({
      projectRoot: storeCheckout,
      processEnv: process.env,
    });
    const corpus = checks.find((c) => c.id === "methodology_corpus");
    assert.ok(corpus);
    assert.notEqual(corpus.status, "not_applicable");
    assert.equal(corpus.status, "ok");
    fs.rmSync(storeCheckout, { recursive: true, force: true });
  });
});