/**
 * [REQ-MCP_HTTPS_REMOTE_ACCESS] [IMPL-MCP_HTTP_SERVER]
 * [REQ-MCP_PROTOCOL_2026_07_28] [IMPL-MCP_PROTOCOL_2026_07_28]
 * [REQ-TIED_MCP_TEST_MCP_JSON_ISOLATION] corpus via temp tied-project only.
 */
import { describe, it, after, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";
import { createTiedYamlMcpServer } from "./tied-mcp-server-factory.js";
import { startMcpHttpServer } from "./mcp-http-server.js";
import { bindWritableProjectCorpus } from "./test-helpers/client-path-env.js";
import { allTools } from "./tools/index.js";
import { selectToolsForProfile } from "./tool-profiles.js";
import { clearBasePathCache as clearYamlLoaderCache } from "./yaml-loader.js";
import { MCP_PROTOCOL_2026_07_28 } from "./server-info/constants.js";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

describe("mcp-http-server [REQ-MCP_HTTPS_REMOTE_ACCESS]", () => {
  let close: (() => Promise<void>) | null = null;
  const bearer = "test-bearer-mhr";
  let baseUrl = "";
  let tempRoot = "";
  let tiedProject = "";

  beforeEach(() => {
    process.env.TIED_MCP_TEST_REPO_ROOT = repoRoot;
    tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), "mcp-http-fixture-"));
    tiedProject = path.join(tempRoot, "tied-project");
    fs.mkdirSync(tiedProject, { recursive: true });
  });

  afterEach(() => {
    if (tempRoot && fs.existsSync(tempRoot)) {
      fs.rmSync(tempRoot, { recursive: true, force: true });
    }
    clearYamlLoaderCache();
  });

  after(async () => {
    if (close) await close();
  });

  it("rejects unauthenticated POST with 401 when bearer configured", async () => {
    bindWritableProjectCorpus(tiedProject);
    process.env.TIED_MCP_TOOL_PROFILE = "core";
    const { server } = createTiedYamlMcpServer("core", {
      transport: "streamable_http",
      httpListen: { host: "127.0.0.1", port: 0, bearer_configured: true },
    });
    const handle = await startMcpHttpServer(server, {
      host: "127.0.0.1",
      port: 0,
      bearerToken: bearer,
      mountPath: "/mcp",
    });
    close = handle.close;
    baseUrl = `http://127.0.0.1:${handle.port}/mcp`;
    const res = await fetch(baseUrl, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "initialize",
        params: {
          protocolVersion: "2024-11-05",
          capabilities: {},
          clientInfo: { name: "test", version: "1" },
        },
      }),
    });
    assert.equal(res.status, 401);
  });

  it("SC-MCP-2025-HTTP-STATEFUL tools/list count matches core profile over HTTP", async () => {
    bindWritableProjectCorpus(tiedProject);
    delete process.env.TIED_MCP_HTTP_PROTOCOL_REVISION;
    delete process.env.TIED_MCP_PROTOCOL_2026_PREVIEW;
    const { server } = createTiedYamlMcpServer("core", {
      transport: "streamable_http",
      httpListen: { host: "127.0.0.1", port: 0, bearer_configured: true },
    });
    const handle = await startMcpHttpServer(server, {
      host: "127.0.0.1",
      port: 0,
      bearerToken: bearer,
      mountPath: "/mcp",
    });
    const url = `http://127.0.0.1:${handle.port}/mcp`;
    const transport = new StreamableHTTPClientTransport(new URL(url), {
      requestInit: {
        headers: { Authorization: `Bearer ${bearer}` },
      },
    });
    const client = new Client({ name: "mhr-test", version: "1.0.0" });
    await client.connect(transport);
    const listed = await client.listTools();
    const expected = selectToolsForProfile(allTools, "core").length;
    assert.equal(listed.tools.length, expected);
    await client.close();
    await handle.close();
  });

  // Full multi-request stateless interop requires ephemeral McpServer per HTTP request (SDK connect-once).
  it.skip("SC-MCP-2026-HTTP-STATELESS tools/list over HTTP when preview enabled", async () => {
    bindWritableProjectCorpus(tiedProject);
    process.env.TIED_MCP_PROTOCOL_2026_PREVIEW = "1";
    process.env.TIED_MCP_HTTP_PROTOCOL_REVISION = MCP_PROTOCOL_2026_07_28;
    const { server } = createTiedYamlMcpServer("core", {
      transport: "streamable_http",
      httpListen: { host: "127.0.0.1", port: 0, bearer_configured: true },
    });
    const handle = await startMcpHttpServer(server, {
      host: "127.0.0.1",
      port: 0,
      bearerToken: bearer,
      mountPath: "/mcp",
    });
    const url = `http://127.0.0.1:${handle.port}/mcp`;
    const transport = new StreamableHTTPClientTransport(new URL(url), {
      requestInit: {
        headers: { Authorization: `Bearer ${bearer}` },
      },
    });
    const client = new Client({ name: "mcp-2026-test", version: "1.0.0" });
    await client.connect(transport);
    const listed = await client.listTools();
    const expected = selectToolsForProfile(allTools, "core").length;
    assert.equal(listed.tools.length, expected);
    await client.close();
    await handle.close();
    delete process.env.TIED_MCP_PROTOCOL_2026_PREVIEW;
    delete process.env.TIED_MCP_HTTP_PROTOCOL_REVISION;
  });
});
