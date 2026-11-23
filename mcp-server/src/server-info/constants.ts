/**
 * [REQ-MCP_SERVER_INFO] [IMPL-MCP_SERVER_INFO] [ARCH-MCP_SERVER_INFO]
 * [REQ-MCP_PROTOCOL_2026_07_28] [IMPL-MCP_PROTOCOL_2026_07_28]
 * Response contract and tool-surface version constants.
 */

export const RESPONSE_SCHEMA_VERSION = "1.0.0";

/** MCP wire revision dates (distinct from tool_contract_version and methodology semver). */
export const MCP_PROTOCOL_2025_11_25 = "2025-11-25";
export const MCP_PROTOCOL_2026_07_28 = "2026-07-28";

/** Application MCP tool surface semver ([REQ-MCP_SERVER_INFO]). */
export const TOOL_CONTRACT_VERSION = "1.0.0";

export const API_SCHEMA_VERSION = "tied-yaml-canonical-v1";

export const SUPPORTED_OPERATIONS = ["read", "validate", "write", "verify"] as const;

/** MCP protocol dates this server is built to interoperate with (newest last; excludes preview-only). */
export const SUPPORTED_MCP_PROTOCOL_VERSIONS = [
  "2024-11-05",
  "2025-03-26",
  "2025-06-18",
  MCP_PROTOCOL_2025_11_25,
] as const;

export function isMcpProtocol2026PreviewEnabled(
  env: NodeJS.ProcessEnv = process.env,
): boolean {
  const raw = env.TIED_MCP_PROTOCOL_2026_PREVIEW?.trim().toLowerCase();
  return raw === "1" || raw === "true" || raw === "yes";
}

/** Effective supported wire revisions for negotiation and server_info (preview may add 2026-07-28). */
export function resolveEffectiveSupportedMcpProtocolVersions(
  env: NodeJS.ProcessEnv = process.env,
): readonly string[] {
  const base = [...SUPPORTED_MCP_PROTOCOL_VERSIONS] as string[];
  if (isMcpProtocol2026PreviewEnabled(env) && !base.includes(MCP_PROTOCOL_2026_07_28)) {
    return [...base, MCP_PROTOCOL_2026_07_28];
  }
  return base;
}

export const PROCESS_STARTED_AT = new Date();
