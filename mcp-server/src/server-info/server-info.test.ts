/**
 * [REQ-MCP_SERVER_INFO] [IMPL-MCP_SERVER_INFO]
 * [REQ-MCP_PROTOCOL_2026_07_28] [IMPL-MCP_PROTOCOL_2026_07_28]
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, it } from "node:test";
import { fileURLToPath, pathToFileURL } from "node:url";
import Ajv from "ajv";
import addFormats from "ajv-formats";

import { clearBasePathCache } from "../yaml-loader.js";
import { bindWritableProjectCorpus } from "../test-helpers/client-path-env.js";
import { buildServerInfoSnapshot } from "./build.js";
import { loadServerInfoOutputSchema, resolveServerInfoOutputSchemaPath } from "./schema.js";
import {
  getServerInfoRuntimeContext,
  resetServerInfoRuntimeContextForTests,
  setServerInfoRuntimeContext,
} from "./runtime-context.js";
import {
  MCP_PROTOCOL_2026_07_28,
  RESPONSE_SCHEMA_VERSION,
  TOOL_CONTRACT_VERSION,
  resolveEffectiveSupportedMcpProtocolVersions,
} from "./constants.js";
import { captureAdversarialInquiryBootSnapshot } from "../linked-mcp-capability/runtime-snapshot.js";
import { ADVERSARIAL_INQUIRY_TOOL_REVISION, resolveMcpPackageVersion } from "../server-version.js";

const mcpServerRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const repoRoot = path.resolve(mcpServerRoot, "..");

function createValidator() {
  const ajv = new Ajv({ allErrors: true, strict: false, validateSchema: false });
  addFormats(ajv);
  const schema = { ...loadServerInfoOutputSchema() };
  delete schema.$schema;
  const validate = ajv.compile(schema);
  return { validate, schema };
}

async function loadFixtureHelpers() {
  const href = pathToFileURL(
    path.join(repoRoot, "tools/bootstrap/lib/tied-runtime-fixture-loader.mjs"),
  ).href;
  return import(href) as Promise<{
    materializeTiedRuntimeFixtureById: (id: string) => {
      workspaceRoot: string;
      processEnv: Record<string, string>;
      cleanup: () => void;
    };
  }>;
}

describe("server_info builder [REQ-MCP_SERVER_INFO]", () => {
  const savedEnv = { ...process.env };

  afterEach(() => {
    process.env = { ...savedEnv };
    clearBasePathCache();
    resetServerInfoRuntimeContextForTests();
  });

  it("linked-client fixture produces schema-valid snapshot", async () => {
    const { materializeTiedRuntimeFixtureById } = await loadFixtureHelpers();
    const mat = materializeTiedRuntimeFixtureById("linked-client");
    const mergedEnv = {
      ...process.env,
      ...mat.processEnv,
      TIED_MCP_TEST_REPO_ROOT: repoRoot,
    } as NodeJS.ProcessEnv;
    process.env = { ...mergedEnv };
    const tiedProject = path.join(mat.workspaceRoot, "tied-project");
    bindWritableProjectCorpus(tiedProject);
    setServerInfoRuntimeContext({
      implementation: { name: "tied-yaml", version: "1.0.0" },
      toolProfile: "full",
      activeToolCount: 10,
      resourcesRegistered: true,
      processEnv: process.env,
    });
    try {
      const snapshot = await buildServerInfoSnapshot(getServerInfoRuntimeContext());
      assert.equal(snapshot.schema_version, RESPONSE_SCHEMA_VERSION);
      assert.equal(snapshot.server.name, "tied-yaml");
      assert.ok(snapshot.health.checks.some((c) => c.id === "writable_corpus"));
      const { validate } = createValidator();
      const ok = validate(snapshot);
      if (!ok) {
        assert.fail(`schema validation failed: ${JSON.stringify(validate.errors)}`);
      }
      const blob = JSON.stringify(snapshot);
      assert.ok(!blob.includes("JEV_API_KEY"));
      const methodology = snapshot.extensions["tied.methodology"] as {
        version?: string;
        source?: string;
      };
      assert.ok(methodology?.version, "expected tied.methodology.version from fixture");
      assert.ok(methodology?.source);
    } finally {
      mat.cleanup();
    }
  });

  it("SC-MCP-SERVER-INFO lists 2026-07-28 when preview enabled", async () => {
    process.env.TIED_MCP_PROTOCOL_2026_PREVIEW = "1";
    setServerInfoRuntimeContext({
      implementation: { name: "tied-yaml", version: "1.0.0" },
      toolProfile: "core",
      activeToolCount: 3,
      resourcesRegistered: false,
      processEnv: process.env,
    });
    const snapshot = await buildServerInfoSnapshot(getServerInfoRuntimeContext());
    assert.ok(
      snapshot.compatibility.supported_mcp_protocol_versions.includes(
        MCP_PROTOCOL_2026_07_28,
      ),
    );
    const effective = resolveEffectiveSupportedMcpProtocolVersions(process.env);
    assert.equal(
      snapshot.compatibility.mcp_protocol_version,
      effective[effective.length - 1],
    );
  });

  it("exposes package version, tool contract, git build_commit, and adversarial tool revision", async () => {
    process.env.TIED_STORE_ROOT = repoRoot;
    setServerInfoRuntimeContext({
      implementation: { name: "tied-yaml", version: resolveMcpPackageVersion() },
      toolProfile: "core",
      activeToolCount: 3,
      resourcesRegistered: false,
      processEnv: process.env,
    });
    captureAdversarialInquiryBootSnapshot(process.env);
    const snapshot = await buildServerInfoSnapshot(getServerInfoRuntimeContext());
    assert.equal(snapshot.server.version, resolveMcpPackageVersion());
    assert.equal(snapshot.compatibility.tool_contract_version, TOOL_CONTRACT_VERSION);
    assert.match(snapshot.server.build_commit ?? "", /^[0-9a-f]+$/u);
    const ai = snapshot.extensions["tied.adversarial-inquiry"] as {
      tool_revision?: string;
      mode_b_test_classifiers?: string[];
      dist_fingerprint?: string | null;
    };
    assert.equal(ai?.tool_revision, ADVERSARIAL_INQUIRY_TOOL_REVISION);
    assert.ok(ai?.mode_b_test_classifiers?.includes("csharp"));
    assert.ok(typeof ai?.dist_fingerprint === "string" && ai.dist_fingerprint.length > 0);
  });

  it("schema rejects unknown root property", () => {
    const { validate, schema } = createValidator();
    const examplePath = path.join(
      path.dirname(resolveServerInfoOutputSchemaPath()),
      "server_info.response.example.json",
    );
    const good = JSON.parse(fs.readFileSync(examplePath, "utf8")) as Record<string, unknown>;
    assert.ok(validate(good));
    const bad = { ...good, unexpected: true };
    assert.ok(!validate(bad));
    assert.ok(schema.additionalProperties === false);
  });
});
