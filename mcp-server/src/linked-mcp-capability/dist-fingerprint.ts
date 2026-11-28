/**
 * [REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION] [IMPL-TIED_LINKED_CLIENT_MCP_CONSUMPTION]
 * SHA-256 over sorted adversarial-inquiry dist JavaScript artifacts.
 */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export type DistFingerprintErrorCode =
  | "STORE_ROOT_UNAVAILABLE"
  | "DIST_INCOMPLETE";

export type DistFingerprintResult =
  | { ok: true; fingerprint: string; fileCount: number; distDir: string }
  | { ok: false; code: DistFingerprintErrorCode; message: string };

export function resolveStoreRootFromEnv(env: NodeJS.ProcessEnv = process.env): string | null {
  const fromEnv = env.TIED_STORE_ROOT?.trim();
  if (fromEnv) return fromEnv;
  const moduleDir = path.dirname(fileURLToPath(import.meta.url));
  const guessed = path.resolve(moduleDir, "..", "..", "..");
  if (fs.existsSync(path.join(guessed, "mcp-server", "package.json"))) {
    return guessed;
  }
  return null;
}

function adversarialDistDir(storeRoot: string): string {
  return path.join(storeRoot, "mcp-server", "dist", "adversarial-inquiry");
}

export function computeAdversarialInquiryDistFingerprint(
  storeRoot: string,
): DistFingerprintResult {
  const distDir = adversarialDistDir(storeRoot);
  if (!fs.existsSync(distDir)) {
    return {
      ok: false,
      code: "DIST_INCOMPLETE",
      message: `Missing adversarial-inquiry dist directory at ${distDir}.`,
    };
  }
  const names = fs
    .readdirSync(distDir)
    .filter((name) => name.endsWith(".js") && !name.endsWith(".map"));
  if (names.length === 0) {
    return {
      ok: false,
      code: "DIST_INCOMPLETE",
      message: `No compiled .js files in ${distDir}.`,
    };
  }
  const hash = crypto.createHash("sha256");
  for (const name of [...names].sort()) {
    const filePath = path.join(distDir, name);
    hash.update(name);
    hash.update(fs.readFileSync(filePath));
  }
  return {
    ok: true,
    fingerprint: hash.digest("hex"),
    fileCount: names.length,
    distDir,
  };
}

export function computeAdversarialInquiryDistFingerprintFromEnv(
  env: NodeJS.ProcessEnv = process.env,
): DistFingerprintResult {
  const storeRoot = resolveStoreRootFromEnv(env);
  if (!storeRoot) {
    return {
      ok: false,
      code: "STORE_ROOT_UNAVAILABLE",
      message: "TIED_STORE_ROOT is unset and store root could not be inferred.",
    };
  }
  return computeAdversarialInquiryDistFingerprint(storeRoot);
}