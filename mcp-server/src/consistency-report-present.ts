/**
 * [IMPL-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] [ARCH-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] [REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT]
 * Presentation layer for tied_validate_consistency — profiles, v2 ordering, optional spill.
 */

import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { resolveDetailFileUnderBase } from "./detail-file-path.js";
import { prettyCanonicalJson } from "./storage-dump.js";
import type {
  ConsistencyReport,
  ConsistencyIndexTokenSummary,
  DetailFileResult,
  PseudocodeResult,
} from "./consistency-validator.js";

export const CONSISTENCY_REPORT_V2_SCHEMA = "consistency-validation-report.v2";

export type ConsistencyReportProfile = "agent_summary" | "full" | "agent_summary_spill";

export interface ConsistencyPresentationInput {
  report_profile?: ConsistencyReportProfile;
  report_format?: "full" | "agent";
  report_out_path?: string;
}

export interface IssueCounts {
  token_references: number;
  traceability: number;
  detail_files: number;
  pseudocode: number;
  ontology_issues: number;
}

function detailFileHasIssue(result: DetailFileResult): boolean {
  return result.ref_issues.length > 0 || !!result.error || !result.has_file;
}

function pseudocodeHasIssue(result: PseudocodeResult): boolean {
  return result.ref_issues.length > 0 || !!result.missing_token_comments;
}

function summarizeIndexTokens(
  indexTokens: ConsistencyReport["index_tokens"],
): Record<string, ConsistencyIndexTokenSummary> {
  const summary: Record<string, ConsistencyIndexTokenSummary> = {};
  for (const [name, row] of Object.entries(indexTokens)) {
    summary[name] = {
      token_count: row.tokens.length,
      with_detail_file_count: row.with_detail_file.length,
      detail_file_exists_count: row.detail_file_exists.length,
    };
  }
  return summary;
}

/** Shrink a full report for agent-oriented transport (issue-focused, bounded size). */
export function buildAgentSummarySections(report: ConsistencyReport): {
  index_token_summary: Record<string, ConsistencyIndexTokenSummary>;
  detail_files: Record<string, DetailFileResult>;
  pseudocode: Record<string, PseudocodeResult>;
} {
  const detail_files: Record<string, DetailFileResult> = {};
  for (const [token, result] of Object.entries(report.detail_files)) {
    if (detailFileHasIssue(result)) detail_files[token] = result;
  }

  const pseudocode: Record<string, PseudocodeResult> = {};
  for (const [token, result] of Object.entries(report.pseudocode)) {
    if (!pseudocodeHasIssue(result)) continue;
    pseudocode[token] = {
      ...result,
      tokens_in_text:
        result.ref_issues.length > 0 ? result.tokens_in_text : { req: [], arch: [], impl: [] },
    };
  }

  return {
    index_token_summary: summarizeIndexTokens(report.index_tokens),
    detail_files,
    pseudocode,
  };
}

export function computeIssueCounts(report: ConsistencyReport): IssueCounts {
  const issueDetail = Object.values(report.detail_files).filter(detailFileHasIssue).length;
  const issuePseudo = Object.values(report.pseudocode).filter(pseudocodeHasIssue).length;
  return {
    token_references: report.token_references.length,
    traceability: report.traceability.length,
    detail_files: issueDetail,
    pseudocode: issuePseudo,
    ontology_issues: report.ontology_issues?.length ?? 0,
  };
}

export function normalizeConsistencyReportProfile(
  input: ConsistencyPresentationInput,
):
  | { profile: ConsistencyReportProfile }
  | { error: string } {
  if (input.report_profile) {
    const allowed: ConsistencyReportProfile[] = ["agent_summary", "full", "agent_summary_spill"];
    if (!allowed.includes(input.report_profile)) {
      return { error: `Invalid report_profile: ${input.report_profile}` };
    }
    return { profile: input.report_profile };
  }
  if (input.report_format === "agent") return { profile: "agent_summary" };
  if (input.report_format === "full") return { profile: "full" };
  return { profile: "agent_summary" };
}

export function resolveReportOutPathUnderBase(basePath: string, reportOutPath: string): string | null {
  return resolveDetailFileUnderBase(basePath, reportOutPath);
}

export function writeFullReportSpill(resolvedPath: string, report: ConsistencyReport): string {
  const content = `${prettyCanonicalJson(report)}\n`;
  const dir = path.dirname(resolvedPath);
  fs.mkdirSync(dir, { recursive: true });
  const tmp = `${resolvedPath}.${process.pid}.tmp`;
  fs.writeFileSync(tmp, content, "utf8");
  fs.renameSync(tmp, resolvedPath);
  return crypto.createHash("sha256").update(content).digest("hex");
}

function buildRerunHint(): string {
  return `tied_validate_consistency '{"report_profile":"full"}'`;
}

export interface AgentSummaryTailFields {
  full_report_path?: string;
  full_report_sha256?: string;
  generated_at: string;
  rerun: string;
}

/** Insertion-ordered v2 envelope JSON text (not canonical key sort). */
export function serializeAgentSummaryV2(
  report: ConsistencyReport,
  reportProfile: "agent_summary" | "agent_summary_spill",
  tail: AgentSummaryTailFields,
): string {
  const sections = buildAgentSummarySections(report);
  const ordered: Record<string, unknown> = {
    schema_version: CONSISTENCY_REPORT_V2_SCHEMA,
    report_profile: reportProfile,
    ok: report.ok,
    index: report.index,
    index_token_summary: sections.index_token_summary,
    issue_counts: computeIssueCounts(report),
    token_references: report.token_references,
    traceability: report.traceability,
  };
  if (report.ontology_issues && report.ontology_issues.length > 0) {
    ordered.ontology_issues = report.ontology_issues;
  }
  ordered.detail_files = sections.detail_files;
  ordered.pseudocode = sections.pseudocode;
  if (tail.full_report_path) ordered.full_report_path = tail.full_report_path;
  if (tail.full_report_sha256) ordered.full_report_sha256 = tail.full_report_sha256;
  ordered.generated_at = tail.generated_at;
  ordered.rerun = tail.rerun;
  return JSON.stringify(ordered);
}

/** Sorted issue identity for parity checks between full and summary payloads. */
export function issueIdentitySnapshot(report: ConsistencyReport): {
  ok: boolean;
  token_references: string[];
  traceability: string[];
  detail_files: string[];
  pseudocode: string[];
  ontology_count: number;
} {
  const detailKeys = Object.entries(report.detail_files)
    .filter(([, row]) => detailFileHasIssue(row))
    .map(([token]) => token)
    .sort();
  const pseudoKeys = Object.entries(report.pseudocode)
    .filter(([, row]) => pseudocodeHasIssue(row))
    .map(([token]) => token)
    .sort();
  return {
    ok: report.ok,
    token_references: [...report.token_references].map((r) => JSON.stringify(r)).sort(),
    traceability: [...report.traceability].map((r) => JSON.stringify(r)).sort(),
    detail_files: detailKeys,
    pseudocode: pseudoKeys,
    ontology_count: report.ontology_issues?.length ?? 0,
  };
}

export function issueParityFromSummaryText(
  full: ConsistencyReport,
  summaryJsonText: string,
): boolean {
  const summary = JSON.parse(summaryJsonText) as Record<string, unknown>;
  const fullSnap = issueIdentitySnapshot(full);
  const sumDetail = Object.keys((summary.detail_files as Record<string, unknown>) ?? {}).sort();
  const sumPseudo = Object.keys((summary.pseudocode as Record<string, unknown>) ?? {}).sort();
  const sumRefs = [...((summary.token_references as unknown[]) ?? [])]
    .map((r) => JSON.stringify(r))
    .sort();
  const sumTrace = [...((summary.traceability as unknown[]) ?? [])]
    .map((r) => JSON.stringify(r))
    .sort();
  return (
    fullSnap.ok === summary.ok &&
    JSON.stringify(fullSnap.token_references) === JSON.stringify(sumRefs) &&
    JSON.stringify(fullSnap.traceability) === JSON.stringify(sumTrace) &&
    JSON.stringify(fullSnap.detail_files) === JSON.stringify(sumDetail) &&
    JSON.stringify(fullSnap.pseudocode) === JSON.stringify(sumPseudo) &&
    fullSnap.ontology_count ===
      ((summary.ontology_issues as unknown[] | undefined)?.length ?? 0)
  );
}

export function presentConsistencyReport(
  fullReport: ConsistencyReport,
  input: ConsistencyPresentationInput & { basePath: string },
): { text: string; payload: unknown } | { error: string } {
  const norm = normalizeConsistencyReportProfile(input);
  if ("error" in norm) return norm;

  if (norm.profile === "full") {
    const text = prettyCanonicalJson(fullReport);
    return { text, payload: fullReport };
  }

  const generated_at = new Date().toISOString();
  const tailBase: AgentSummaryTailFields = {
    generated_at,
    rerun: buildRerunHint(),
  };

  if (norm.profile === "agent_summary_spill") {
    if (!input.report_out_path?.trim()) {
      return { error: "report_out_path is required when report_profile is agent_summary_spill" };
    }
    const resolved = resolveReportOutPathUnderBase(input.basePath, input.report_out_path);
    if (!resolved) {
      return { error: "report_out_path must resolve under project root" };
    }
    const sha256 = writeFullReportSpill(resolved, fullReport);
    const text = serializeAgentSummaryV2(fullReport, "agent_summary_spill", {
      ...tailBase,
      full_report_path: resolved,
      full_report_sha256: sha256,
    });
    return { text, payload: JSON.parse(text) };
  }

  const text = serializeAgentSummaryV2(fullReport, "agent_summary", tailBase);
  return { text, payload: JSON.parse(text) };
}