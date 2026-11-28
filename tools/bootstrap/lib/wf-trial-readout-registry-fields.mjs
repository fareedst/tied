/**
 * [REQ-WF_TRIAL_SUMMARIES_PUBLISH] [IMPL-WF_TRIAL_SUMMARIES_PUBLISH]
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { resolveAhePaths } from "./agent-harness-eval-docs-paths.mjs";
import { orchestratorWallTimeSeconds } from "./project-size-comparison-render.mjs";
import {
  meanCompactGrades,
  normalizeBand,
  parseSessionGradingTable,
} from "./read-trial-readout-session-grading.mjs";

const WF_FROM_NAME_RE = /trial-readout-PROMPT-WF-(\d{2})-/i;
const CLIENT_ID_FROM_NAME_RE = /-(\d{9,})[^/]*\.md$/;

/**
 * @param {string} basename e.g. trial-readout-PROMPT-WF-01-...-1794587975-....md
 */
export function parseReadoutFilename(basename) {
  const wf = basename.match(WF_FROM_NAME_RE)?.[1] ?? null;
  const clientId = basename.match(CLIENT_ID_FROM_NAME_RE)?.[1] ?? null;
  return { wf, clientId: clientId ? Number(clientId) : null };
}

/**
 * @param {string} markdown
 */
function parseMetadataField(markdown, fieldName) {
  const re = new RegExp(
    `^\\|\\s*\\*\\*${fieldName}\\*\\*\\s*\\|\\s*([^|]+)\\|`,
    "im",
  );
  const m = markdown.match(re);
  return m ? m[1].trim() : null;
}

/**
 * @param {string} harnessRaw
 */
export function normalizeHarnessKey(harnessRaw) {
  if (!harnessRaw) return "—";
  const s = harnessRaw.toLowerCase();
  if (s.includes("cursor")) return "cursor";
  if (s.includes("claude")) return "claude";
  if (s.includes("manual")) return "manual-IDE";
  if (s.includes("mixed")) return "mixed";
  return harnessRaw.trim();
}

/**
 * @param {string} markdown
 */
export function parseOrchestratorExit(markdown) {
  const patterns = [
    /orchestrator\s+[`']?exit_code:\s*(\d+)/i,
    /exit_code:\s*(\d+)/i,
    /\*\*exit_code:\s*(\d+)\*\*/i,
  ];
  for (const re of patterns) {
    const m = markdown.match(re);
    if (m) return m[1];
  }
  return "—";
}

/**
 * @param {string} markdown
 */
export function parseWallSeconds(markdown) {
  const patterns = [
    /wall\s+\*\*(\d+)s\*\*/i,
    /\*\*Run time\*\*\s*\|\s*\*\*(\d+)\*\*/i,
    /orchestrator wall[^0-9]*(\d+)\s*s/i,
    /Run time[^0-9]*(\d+)\s*(?:seconds|s\b)/i,
  ];
  for (const re of patterns) {
    const m = markdown.match(re);
    if (m) return m[1];
  }
  return "—";
}

/**
 * @param {string} markdown
 */
export function parseClientRootFromReadout(markdown) {
  const raw =
    parseMetadataField(markdown, "Client root") ??
    parseMetadataField(markdown, "Factory tag");
  if (!raw) return null;
  const backtick = raw.match(/`([^`]+)`/);
  if (backtick) return backtick[1].trim();
  const trimmed = raw.replace(/^`|`$/g, "").trim();
  if (trimmed.startsWith("/") || trimmed.includes(path.sep)) return trimmed;
  return null;
}

/**
 * Disposable WF trial client roots (sponsor-local).
 * @returns {string[]}
 */
export function listTrialClientRoots() {
  /** @type {string[]} */
  const roots = [];
  for (const key of [
    "TIED_WF_TRIAL_CLIENTS_ROOT",
    "TIED_GF_TRIAL_CLIENTS_ROOT",
    "TIED_TEST_ROOT",
  ]) {
    if (process.env[key]) roots.push(path.resolve(process.env[key]));
  }
  const home = os.homedir();
  if (home) roots.push(path.join(home, "Documents/dev/test"));
  return [...new Set(roots)];
}

/**
 * @param {number} clientId
 */
export function findClientRootByClientId(clientId) {
  const prefix = `${clientId}-`;
  for (const root of listTrialClientRoots()) {
    try {
      const names = fs.readdirSync(root);
      const hit = names.find((n) => n.startsWith(prefix));
      if (hit) return path.join(root, hit);
    } catch {
      /* missing root */
    }
  }
  return null;
}

/**
 * Wall clock from disposable client orchestrator manifest when readout prose omits it.
 * @param {string} markdown
 * @param {string} basename
 * @returns {number | null} rounded seconds
 */
export function resolveOrchestratorRunTimeSeconds(markdown, basename) {
  let clientRoot = parseClientRootFromReadout(markdown);
  if (!clientRoot) {
    const { clientId } = parseReadoutFilename(basename);
    if (clientId != null) clientRoot = findClientRootByClientId(clientId);
  }
  if (!clientRoot) return null;
  const seconds = orchestratorWallTimeSeconds({ repo_root: clientRoot });
  if (seconds == null || !Number.isFinite(seconds)) return null;
  return Math.round(seconds);
}

/**
 * @param {string} markdown readout body
 * @returns {{ wf: string | null, clientId: number | null, harness: string, modelSlug: string, exit: string, runTime: string, gradesDisplay: string, compactSlash: string }}
 */
export function scrapeReadoutForRegistryRow(markdown, basename) {
  const fromName = parseReadoutFilename(basename);
  const wf = fromName.wf;
  const clientId = fromName.clientId;

  const harnessRaw =
    parseMetadataField(markdown, "Harness") ??
    parseMetadataField(markdown, "Harness key");
  const harness = normalizeHarnessKey(harnessRaw ?? "");

  let modelSlug =
    parseMetadataField(markdown, "Model slug") ??
    parseMetadataField(markdown, "Model config") ??
    "—";
  modelSlug = modelSlug.replace(/^`|`$/g, "").trim();

  const { rows, errors } = parseSessionGradingTable(markdown);
  let gradesDisplay = "—";
  let compactSlash = "";
  if (errors.length === 0 && rows.length > 0) {
    compactSlash = rows.map((r) => normalizeBand(r.band)).join("/");
    const { display } = meanCompactGrades(compactSlash);
    gradesDisplay = display;
  }

  const gradeMeanLine = markdown.match(
    /Grade mean \(registry compact\):\*\*\s*([^\n]+)/i,
  );
  if (gradeMeanLine && gradesDisplay === "—") {
    gradesDisplay = gradeMeanLine[1].trim();
  }

  return {
    wf,
    clientId,
    harness,
    modelSlug,
    exit: parseOrchestratorExit(markdown),
    runTime: parseWallSeconds(markdown),
    gradesDisplay,
    compactSlash,
  };
}

/**
 * @param {string} storeRoot
 * @param {string} readoutHref readout basename or relative href
 */
export function loadReadoutRegistryFields(storeRoot, readoutHref) {
  const basename = path.basename(readoutHref);
  const full = path.join(
    resolveAhePaths(storeRoot).readoutsDir,
    basename,
  );
  const markdown = fs.readFileSync(full, "utf8");
  const fields = scrapeReadoutForRegistryRow(markdown, basename);
  if (fields.runTime === "—") {
    const fromManifest = resolveOrchestratorRunTimeSeconds(markdown, basename);
    if (fromManifest != null) {
      fields.runTime = String(fromManifest);
    }
  }
  return fields;
}
