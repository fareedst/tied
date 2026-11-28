/**
 * [REQ-MCP_SERVER_INFO] [IMPL-MCP_SERVER_INFO]
 * Package semver and adversarial-inquiry store capability revision for server_info.
 */

import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/** Bumped when Mode B adversarial-inquiry behavior changes in the store (client smoke signal). */
export const ADVERSARIAL_INQUIRY_TOOL_REVISION = "1.0.2-linked-mcp-capability-probe";

const packageJsonPath = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "package.json");

let cachedPackageVersion: string | undefined;

export function resolveMcpPackageVersion(): string {
  if (cachedPackageVersion) return cachedPackageVersion;
  try {
    const pkg = JSON.parse(readFileSync(packageJsonPath, "utf8")) as { version?: string };
    cachedPackageVersion = pkg.version?.trim() || "0.0.0";
  } catch {
    cachedPackageVersion = "0.0.0";
  }
  return cachedPackageVersion;
}

export function resolveMcpServerImplementation(): { name: string; version: string } {
  return {
    name: "tied-yaml",
    version: resolveMcpPackageVersion(),
  };
}