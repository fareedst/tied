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

/**
 * Sponsor gate: all Machine/MCP P0 rows must be shipped.
 *
 * @param {string} repoRoot
 * @param {{ backlogPath?: string }} [opts]
 * @returns {{ ok: boolean, partialIds: string[], rowCount: number }}
 */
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