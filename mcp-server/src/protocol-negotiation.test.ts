/**
 * [REQ-MCP_PROTOCOL_2026_07_28] [IMPL-MCP_PROTOCOL_2026_07_28]
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  MCP_PROTOCOL_2025_11_25,
  MCP_PROTOCOL_2026_07_28,
  resolveEffectiveSupportedMcpProtocolVersions,
} from "./server-info/constants.js";
import {
  buildDiscoverServerSnapshot,
  negotiateProtocolVersion,
  resolveDefaultHttpProtocolRevision,
  selectHttpTransportMode,
} from "./protocol-negotiation.js";
import { resolveStreamableHttpTransportOptions } from "./mcp-http-server.js";

describe("protocol-negotiation [REQ-MCP_PROTOCOL_2026_07_28]", () => {
  it("SC-MCP-UNSUPPORTED rejects unknown protocol revision", () => {
    const result = negotiateProtocolVersion("2099-01-01", {});
    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(result.error.code, "unsupported");
    }
  });

  it("SC-MCP-NEGOTIATE-2025 picks 2025-11-25", () => {
    const result = negotiateProtocolVersion(MCP_PROTOCOL_2025_11_25, {});
    assert.equal(result.ok, true);
    if (result.ok) {
      assert.equal(result.version, MCP_PROTOCOL_2025_11_25);
    }
  });

  it("SC-MCP-NEGOTIATE-2026 requires preview for 2026-07-28", () => {
    const withoutPreview = negotiateProtocolVersion(MCP_PROTOCOL_2026_07_28, {});
    assert.equal(withoutPreview.ok, false);
    const withPreview = negotiateProtocolVersion(MCP_PROTOCOL_2026_07_28, {
      TIED_MCP_PROTOCOL_2026_PREVIEW: "1",
    });
    assert.equal(withPreview.ok, true);
    if (withPreview.ok) {
      assert.equal(withPreview.version, MCP_PROTOCOL_2026_07_28);
    }
  });

  it("SELECT_HTTP_TRANSPORT_MODE maps revision to stateful or stateless", () => {
    assert.equal(selectHttpTransportMode(MCP_PROTOCOL_2025_11_25), "stateful");
    assert.equal(selectHttpTransportMode(MCP_PROTOCOL_2026_07_28), "stateless");
  });

  it("SC-MCP-2026-HTTP-STATELESS transport options omit sessionIdGenerator", () => {
    const stateless = resolveStreamableHttpTransportOptions("stateless");
    assert.equal(stateless.sessionIdGenerator, undefined);
    const stateful = resolveStreamableHttpTransportOptions("stateful");
    assert.equal(typeof stateful.sessionIdGenerator, "function");
  });

  it("SC-MCP-DISCOVER snapshot lists preview versions when enabled", () => {
    const snap = buildDiscoverServerSnapshot("1.0.0", {
      TIED_MCP_PROTOCOL_2026_PREVIEW: "1",
    });
    assert.ok(snap.supported_protocol_versions.includes(MCP_PROTOCOL_2026_07_28));
    assert.equal(snap.server.name, "tied-yaml");
  });

  it("default HTTP revision stays 2025-11-25 without env override", () => {
    assert.equal(resolveDefaultHttpProtocolRevision({}), MCP_PROTOCOL_2025_11_25);
  });

  it("effective supported list grows with preview", () => {
    const base = resolveEffectiveSupportedMcpProtocolVersions({});
    assert.ok(!base.includes(MCP_PROTOCOL_2026_07_28));
    const preview = resolveEffectiveSupportedMcpProtocolVersions({
      TIED_MCP_PROTOCOL_2026_PREVIEW: "true",
    });
    assert.ok(preview.includes(MCP_PROTOCOL_2026_07_28));
  });
});