/**
 * [IMPL-TIED_DETAIL_UNWRAP_AND_REPAIR] [ARCH-TIED_DETAIL_SHAPE_VALIDATION] [REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY]
 * Detect and peel double-wrapped TIED detail YAML (token key nested under itself).
 */

import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";

export const DETAIL_DOUBLE_WRAP_DIAGNOSTIC = "DIAGNOSTIC: DETAIL_DOUBLE_WRAP";

const TOKEN_KEY_RE = /^(REQ|ARCH|IMPL)-[A-Z0-9][A-Z0-9_-]*$/u;

function isObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

/**
 * True when `record` still nests the token as an object field (legacy double-wrap body).
 */
export function isDetailDoubleWrapped(record: Record<string, unknown>, token: string): boolean {
  if (!TOKEN_KEY_RE.test(token)) return false;
  const nested = record[token];
  return isObject(nested);
}

/**
 * Peel nested token keys (read-only consumers). Bounded depth avoids runaway loops.
 */
export function peelDetailRecord(record: Record<string, unknown>, token: string): Record<string, unknown> {
  let current = record;
  for (let depth = 0; depth < 4; depth += 1) {
    if (!isDetailDoubleWrapped(current, token)) break;
    const nested = current[token];
    if (!isObject(nested)) break;
    current = nested;
  }
  return current;
}

/**
 * Parse a single YAML document from raw text and detect double-wrap at the outer envelope.
 */
export function detectDoubleWrapInYamlText(raw: string, token: string): boolean {
  let data: unknown;
  try {
    data = yaml.load(raw);
  } catch {
    return false;
  }
  if (!isObject(data)) return false;
  const outer = data[token];
  if (!isObject(outer)) return false;
  return isDetailDoubleWrapped(outer, token);
}

export type DoubleWrapScanHit = { token: string; relative_path: string };

const DETAIL_SUBDIRS = ["requirements", "architecture-decisions", "implementation-decisions"] as const;

function tokenFromFilename(name: string): string | null {
  if (!name.endsWith(".yaml")) return null;
  const token = name.slice(0, -5);
  return TOKEN_KEY_RE.test(token) ? token : null;
}

/** List project detail YAML files whose on-disk envelope is double-wrapped. */
export function scanDoubleWrappedDetailFiles(basePath: string): DoubleWrapScanHit[] {
  const hits: DoubleWrapScanHit[] = [];
  for (const subdir of DETAIL_SUBDIRS) {
    const dir = path.join(basePath, subdir);
    if (!fs.existsSync(dir)) continue;
    let names: string[];
    try {
      names = fs.readdirSync(dir);
    } catch {
      continue;
    }
    for (const name of names) {
      const token = tokenFromFilename(name);
      if (!token) continue;
      const filePath = path.join(dir, name);
      try {
        const raw = fs.readFileSync(filePath, "utf8");
        if (detectDoubleWrapInYamlText(raw, token)) {
          hits.push({ token, relative_path: path.join(subdir, name) });
        }
      } catch {
        // skip unreadable
      }
    }
  }
  return hits.sort((a, b) => a.token.localeCompare(b.token));
}