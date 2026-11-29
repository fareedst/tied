/**
 * [IMPL-TIED_DETAIL_UNWRAP_AND_REPAIR] [ARCH-TIED_DETAIL_SHAPE_VALIDATION] [REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY]
 * Repair double-wrapped detail YAML under tied-project/.
 */

import fs from "node:fs";
import path from "node:path";
import yaml from "js-yaml";
import { getBasePath } from "./yaml-loader.js";
import { safeDumpTiedDetailDoc } from "./yaml-dump.js";
import { writeAtomicText, type YamlFormatMetadata } from "./yaml-canonicalizer.js";
import { getDefaultTiedBasePath, resolveYamlStyle } from "./yaml-style-config.js";
import {
  detectDoubleWrapInYamlText,
  peelDetailRecord,
  scanDoubleWrappedDetailFiles,
  type DoubleWrapScanHit,
} from "./detail-shape.js";

export type DetailShapeRepairInput = {
  base_path?: string;
  dry_run?: boolean;
  tokens?: string[];
};

export type DetailShapeRepairItem = {
  token: string;
  relative_path: string;
  action: "would_repair" | "repaired" | "skipped";
  error?: string;
};

export type DetailShapeRepairResult = {
  ok: boolean;
  dry_run: boolean;
  base_path: string;
  scanned: number;
  items: DetailShapeRepairItem[];
  diagnostics: string[];
};

function readYamlRecord(raw: string, token: string): Record<string, unknown> | null {
  let data: unknown;
  try {
    data = yaml.load(raw);
  } catch {
    return null;
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) return null;
  const outer = (data as Record<string, unknown>)[token];
  if (!outer || typeof outer !== "object" || Array.isArray(outer)) return null;
  return outer as Record<string, unknown>;
}

function repairOneFile(
  basePath: string,
  hit: DoubleWrapScanHit,
  dryRun: boolean
): DetailShapeRepairItem {
  const filePath = path.join(basePath, hit.relative_path);
  let raw: string;
  try {
    raw = fs.readFileSync(filePath, "utf8");
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return { token: hit.token, relative_path: hit.relative_path, action: "skipped", error: message };
  }
  if (!detectDoubleWrapInYamlText(raw, hit.token)) {
    return { token: hit.token, relative_path: hit.relative_path, action: "skipped", error: "not_double_wrapped" };
  }
  const envelope = readYamlRecord(raw, hit.token);
  if (!envelope) {
    return { token: hit.token, relative_path: hit.relative_path, action: "skipped", error: "parse_failed" };
  }
  const peeled = peelDetailRecord(envelope, hit.token);
  if (dryRun) {
    return { token: hit.token, relative_path: hit.relative_path, action: "would_repair" };
  }
  try {
    const resolvedStyle = resolveYamlStyle(getDefaultTiedBasePath());
    const out = safeDumpTiedDetailDoc(hit.token, peeled, resolvedStyle);
    const result = writeAtomicText(filePath, out, resolvedStyle);
    if (!result.ok) {
      return { token: hit.token, relative_path: hit.relative_path, action: "skipped", error: result.error };
    }
    return { token: hit.token, relative_path: hit.relative_path, action: "repaired" };
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return { token: hit.token, relative_path: hit.relative_path, action: "skipped", error: message };
  }
}

export function runDetailShapeRepair(input: DetailShapeRepairInput = {}): DetailShapeRepairResult {
  const basePath = input.base_path ? path.resolve(input.base_path) : getBasePath();
  const dryRun = input.dry_run !== false;
  const hits = scanDoubleWrappedDetailFiles(basePath);
  const filter = input.tokens?.length ? new Set(input.tokens) : null;
  const targets = filter ? hits.filter((h) => filter.has(h.token)) : hits;
  const items: DetailShapeRepairItem[] = [];
  const diagnostics: string[] = [];
  for (const hit of targets) {
    const item = repairOneFile(basePath, hit, dryRun);
    items.push(item);
    if (item.error) diagnostics.push(`DEBUG: repair_skip ${hit.token}: ${item.error}`);
  }
  const repaired = items.filter((i) => i.action === "repaired" || i.action === "would_repair").length;
  diagnostics.push(
    `TRACE: detail_shape_repair dry_run=${dryRun} scanned=${hits.length} targeted=${targets.length} repairable=${repaired}`,
  );
  const failed = items.some((i) => i.action === "skipped" && i.error && i.error !== "not_double_wrapped");
  return {
    ok: !failed,
    dry_run: dryRun,
    base_path: basePath,
    scanned: hits.length,
    items,
    diagnostics,
  };
}