/**
 * [REQ-TIED_VISUALIZATION_REPORT_BACKLOG] [IMPL-TIED_VISUALIZATION_REPORT_BACKLOG]
 * Parse IMPLEMENTATION-BACKLOG.md tables and validate row ids and evidence paths.
 */
import fs from "node:fs";
import path from "node:path";

export const BACKLOG_REL =
  "tied-project/non-tied-plans/code-understanding-presentation-catalog/IMPLEMENTATION-BACKLOG.md";

export const TABLE_HEADER =
  "| id | title | class | status | priority | generator | evidence_path | owner | proof_note |";

const COLS = ["id", "title", "class", "status", "priority", "generator", "evidence_path", "owner", "proof_note"];

const VALID_CLASS = new Set([
  "machine_json",
  "mcp_live",
  "sponsor_markdown",
  "harness_catalog",
  "comparison_viz",
]);

const VALID_STATUS = new Set(["shipped", "partial", "suggested", "gap"]);

const PATH_CHECK_STATUS = new Set(["shipped", "partial", "gap"]);

/**
 * @param {string} markdown
 * @returns {Array<Record<string, string>>}
 */
export function parseBacklogTables(markdown) {
  const rows = [];
  const lines = markdown.split(/\r?\n/);
  let inTable = false;
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed === TABLE_HEADER) {
      inTable = true;
      continue;
    }
    if (inTable) {
      if (!trimmed.startsWith("|")) {
        inTable = false;
        continue;
      }
      if (/^\|\s*---/.test(trimmed)) continue;
      const cells = trimmed
        .slice(1, trimmed.endsWith("|") ? -1 : undefined)
        .split("|")
        .map((c) => c.trim());
      if (cells.length !== COLS.length) continue;
      /** @type {Record<string, string>} */
      const row = {};
      for (let i = 0; i < COLS.length; i++) row[COLS[i]] = cells[i];
      if (!row.id || row.id === "id") continue;
      rows.push(row);
    }
  }
  return rows;
}

/** Machine and MCP section row ids (VRB-M-*). */
const MACHINE_MCP_ID = /^VRB-M-\d+$/;

/**
 * Rows from the Machine and MCP backlog section with priority P0.
 *
 * @param {string} markdown
 * @returns {Array<Record<string, string>>}
 */
export function parseMachineMcpP0Rows(markdown) {
  const lines = markdown.split(/\r?\n/);
  let inMachineSection = false;
  /** @type {string[]} */
  const sectionLines = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed === "## Machine and MCP") {
      inMachineSection = true;
      continue;
    }
    if (inMachineSection && trimmed.startsWith("## ") && trimmed !== "## Machine and MCP") {
      break;
    }
    if (inMachineSection) sectionLines.push(line);
  }
  return parseBacklogTables(sectionLines.join("\n")).filter(
    (row) => row.priority === "P0" && MACHINE_MCP_ID.test(row.id),
  );
}

/** P1 workflow perspective ids expected in docs/stdd-workflows.md (Sponsor/skills backlog). */
export const P1_PERSPECTIVE_HEADING_IDS = [
  "A1",
  "A2",
  "A3",
  "A4",
  "B1",
  "B3",
  "B4",
  "D1",
  "F1",
  "G1",
  "I1",
  "I2",
  "I3",
  "I4",
];

/**
 * Markdown lines for ## Sponsor and skills section (exclusive).
 *
 * @param {string} markdown
 * @returns {string}
 */
export function extractSponsorSkillsSection(markdown) {
  const lines = markdown.split(/\r?\n/);
  let inSection = false;
  /** @type {string[]} */
  const sectionLines = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed === "## Sponsor and skills") {
      inSection = true;
      continue;
    }
    if (inSection && trimmed.startsWith("## ") && trimmed !== "## Sponsor and skills") {
      break;
    }
    if (inSection) sectionLines.push(line);
  }
  return sectionLines.join("\n");
}

/**
 * Rows from Sponsor and skills with priority P1.
 *
 * @param {string} markdown
 * @returns {Array<Record<string, string>>}
 */
export function parseSponsorSkillsP1Rows(markdown) {
  const section = extractSponsorSkillsSection(markdown);
  return parseBacklogTables(section).filter((row) => row.priority === "P1");
}

/**
 * Sponsor gate: all Sponsor and skills P1 rows must be shipped.
 *
 * @param {string} repoRoot
 * @param {{ backlogPath?: string }} [opts]
 * @returns {{ ok: boolean, partialIds: string[], rowCount: number }}
 */
export function assertSponsorSkillsP1Shipped(repoRoot, opts = {}) {
  const backlogPath = path.join(repoRoot, opts.backlogPath ?? BACKLOG_REL);
  if (!fs.existsSync(backlogPath)) {
    return { ok: false, partialIds: [], rowCount: 0 };
  }
  const markdown = fs.readFileSync(backlogPath, "utf8");
  const rows = parseSponsorSkillsP1Rows(markdown);
  const partialIds = rows.filter((r) => r.status !== "shipped").map((r) => r.id);
  return {
    ok: rows.length > 0 && partialIds.length === 0,
    partialIds,
    rowCount: rows.length,
  };
}

/**
 * @param {string} repoRoot
 * @param {{ workflowsRel?: string, perspectiveIds?: string[] }} [opts]
 * @returns {{ ok: boolean, missing: string[] }}
 */
export function assertP1PerspectiveHeadings(repoRoot, opts = {}) {
  const workflowsRel = opts.workflowsRel ?? "docs/stdd-workflows.md";
  const ids = opts.perspectiveIds ?? P1_PERSPECTIVE_HEADING_IDS;
  const abs = path.join(repoRoot, workflowsRel);
  if (!fs.existsSync(abs)) {
    return { ok: false, missing: [...ids] };
  }
  const text = fs.readFileSync(abs, "utf8");
  /** @type {string[]} */
  const missing = [];
  for (const id of ids) {
  const re = new RegExp(`^## ${id}\\s+—`, "m");
    if (!re.test(text)) missing.push(id);
  }
  return { ok: missing.length === 0, missing };
}

export function assertMachineMcpP0Shipped(repoRoot, opts = {}) {
  const backlogPath = path.join(repoRoot, opts.backlogPath ?? BACKLOG_REL);
  if (!fs.existsSync(backlogPath)) {
    return { ok: false, partialIds: [], rowCount: 0 };
  }
  const markdown = fs.readFileSync(backlogPath, "utf8");
  const rows = parseMachineMcpP0Rows(markdown);
  const partialIds = rows.filter((r) => r.status !== "shipped").map((r) => r.id);
  return {
    ok: rows.length > 0 && partialIds.length === 0,
    partialIds,
    rowCount: rows.length,
  };
}

/**
 * @param {string} repoRoot
 * @param {string} evidencePath
 * @returns {{ ok: boolean, reason?: string }}
 */
export function resolveEvidencePath(repoRoot, evidencePath) {
  const raw = evidencePath.trim();
  if (!raw || raw === "—" || raw === "-") {
    return { ok: false, reason: "empty evidence_path" };
  }
  if (raw.startsWith("regenerable:")) {
    return { ok: true };
  }
  const rel = raw.replace(/^\.\//, "");
  const abs = path.join(repoRoot, rel);
  if (fs.existsSync(abs)) return { ok: true };
  return { ok: false, reason: `missing path: ${rel}` };
}

/**
 * @param {string} repoRoot
 * @param {{ backlogPath?: string }} [opts]
 */
export function validateVisualizationReportBacklog(repoRoot, opts = {}) {
  const backlogPath = path.join(repoRoot, opts.backlogPath ?? BACKLOG_REL);
  const errors = [];
  const warnings = [];

  if (!fs.existsSync(backlogPath)) {
    return { ok: false, errors: [`missing backlog file: ${BACKLOG_REL}`], warnings, rowCount: 0 };
  }

  const markdown = fs.readFileSync(backlogPath, "utf8");
  const rows = parseBacklogTables(markdown);
  if (rows.length < 20) {
    errors.push(`expected at least 20 backlog rows, got ${rows.length}`);
  }

  const seen = new Set();
  for (const row of rows) {
    const id = row.id;
    if (seen.has(id)) errors.push(`duplicate id: ${id}`);
    seen.add(id);

    if (!VALID_CLASS.has(row.class)) errors.push(`${id}: invalid class ${row.class}`);
    if (!VALID_STATUS.has(row.status)) errors.push(`${id}: invalid status ${row.status}`);

    if (PATH_CHECK_STATUS.has(row.status)) {
      const res = resolveEvidencePath(repoRoot, row.evidence_path);
      if (!res.ok) errors.push(`${id}: ${res.reason}`);
    }
  }

  const catalogPath = path.join(
    repoRoot,
    "tied-project/non-tied-plans/code-understanding-presentation-catalog/CATALOG.md",
  );
  if (fs.existsSync(catalogPath)) {
    const catalog = fs.readFileSync(catalogPath, "utf8");
    if (!catalog.includes("IMPLEMENTATION-BACKLOG.md")) {
      errors.push("CATALOG.md must link IMPLEMENTATION-BACKLOG.md");
    }
  } else {
    warnings.push("CATALOG.md not found");
  }

  const indexPath = path.join(repoRoot, "tied-bundle/docs/client-development-index.md");
  if (fs.existsSync(indexPath)) {
    const index = fs.readFileSync(indexPath, "utf8");
    if (!index.includes("Comprehension presentation backlog")) {
      errors.push("client-development-index missing Comprehension presentation backlog row");
    }
  }

  return { ok: errors.length === 0, errors, warnings, rowCount: rows.length };
}