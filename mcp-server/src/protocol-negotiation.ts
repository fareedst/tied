/**
 * [REQ-MCP_PROTOCOL_2026_07_28] [IMPL-MCP_PROTOCOL_2026_07_28] [ARCH-MCP_PROTOCOL_2026_07_28]
 * NEGOTIATE_PROTOCOL_VERSION and SELECT_HTTP_TRANSPORT_MODE.
 */

import {
  isMcpProtocol2026PreviewEnabled,
  MCP_PROTOCOL_2025_11_25,
  MCP_PROTOCOL_2026_07_28,
  resolveEffectiveSupportedMcpProtocolVersions,
} from "./server-info/constants.js";

export type McpProtocolNegotiationError = { code: "unsupported"; requested: string };

export type McpHttpTransportMode = "stateful" | "stateless";

export { isMcpProtocol2026PreviewEnabled };

export function negotiateProtocolVersion(
  requestedRevision: string | null | undefined,
  env: NodeJS.ProcessEnv = process.env,
):
  | { ok: true; version: string }
  | { ok: false; error: McpProtocolNegotiationError } {
  const supported = resolveEffectiveSupportedMcpProtocolVersions(env);
  const trimmed = requestedRevision?.trim();
  if (!trimmed) {
    return { ok: true, version: supported[supported.length - 1]! };
  }
  if (!supported.includes(trimmed)) {
    return { ok: false, error: { code: "unsupported", requested: trimmed } };
  }
  return { ok: true, version: trimmed };
}

/** [IMPL-MCP_PROTOCOL_2026_07_28] SELECT_HTTP_TRANSPORT_MODE */
export function selectHttpTransportMode(negotiatedRevision: string): McpHttpTransportMode {
  if (negotiatedRevision === MCP_PROTOCOL_2026_07_28) {
    return "stateless";
  }
  return "stateful";
}

export function resolveDefaultHttpProtocolRevision(
  env: NodeJS.ProcessEnv = process.env,
): string {
  const configured = env.TIED_MCP_HTTP_PROTOCOL_REVISION?.trim();
  if (configured) {
    const negotiated = negotiateProtocolVersion(configured, env);
    if (negotiated.ok) {
      return negotiated.version;
    }
    console.error(
      "DIAGNOSTIC: TIED_MCP_HTTP_PROTOCOL_REVISION_UNSUPPORTED",
      configured,
    );
  }
  return MCP_PROTOCOL_2025_11_25;
}

export type DiscoverServerSnapshot = {
  server: { name: string; version: string };
  supported_protocol_versions: readonly string[];
};

/** Minimal discover payload until SDK wires server/discover. */
export function buildDiscoverServerSnapshot(
  serverVersion: string,
  env: NodeJS.ProcessEnv = process.env,
): DiscoverServerSnapshot {
  return {
    server: { name: "tied-yaml", version: serverVersion },
    supported_protocol_versions: resolveEffectiveSupportedMcpProtocolVersions(env),
  };
}