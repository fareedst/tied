/**
 * [IMPL-TIED_PROJECT_LINT] [IMPL-TIED_GIT_HYGIENE] [IMPL-TIED_SPONSOR_QUESTIONS]
 * [ARCH-TIED_PROJECT_LINT_BOUNDARY] [ARCH-TIED_GIT_HYGIENE_SAFETY] [ARCH-TIED_SPONSOR_QUESTIONS_BOUNDARY]
 * [REQ-TIED_PROJECT_LINT] [REQ-TIED_GIT_HYGIENE] [REQ-TIED_SPONSOR_QUESTIONS]
 * How: MCP adapters for project operations modules.
 */

import { prettyCanonicalJson } from "../storage-dump.js";
import path from "node:path";
import { z } from "zod";
import { textContent } from "../types.js";
import { getBasePath } from "../yaml-loader.js";
import { runProjectLint } from "../project-operations/project-lint.js";
import { runGitHygiene } from "../project-operations/git-hygiene.js";
import { extractSponsorQuestions } from "../project-operations/sponsor-questions.js";
import { runDetailShapeRepair } from "../detail-shape-repair.js";

function resolveProjectRoot(projectRoot?: string): string {
  return projectRoot ? path.resolve(projectRoot) : path.resolve(getBasePath(), "..");
}

export const projectOperationsMcpTools = [
  {
    name: "tied_project_lint",
    config: {
      description:
        "[REQ-TIED_PROJECT_LINT] Read-only aggregation of TIED index validation, consistency, optional CITDP DAE sizing, and optional pseudocode gate checks. Does not replace tied_validate_consistency authority.",
      inputSchema: z.object({
        citdp: z.record(z.string(), z.unknown()).optional(),
        impl_tokens: z.array(z.string()).optional(),
        include_pseudocode: z.boolean().optional(),
        include_criteria_metric_lint: z.boolean().optional(),
      }),
    },
    handler: async (args: {
      citdp?: Record<string, unknown>;
      impl_tokens?: string[];
      include_pseudocode?: boolean;
      include_criteria_metric_lint?: boolean;
    }) => {
      const result = runProjectLint({
        citdp: args.citdp,
        impl_tokens: args.impl_tokens,
        include_pseudocode: args.include_pseudocode,
        include_criteria_metric_lint: args.include_criteria_metric_lint,
      });
      return textContent(prettyCanonicalJson(result));
    },
  },
  {
    name: "tied_git_hygiene",
    config: {
      description:
        "[REQ-TIED_GIT_HYGIENE] Preview untracked files and gitignore suggestions; apply deletes untracked paths only when allowed_paths exactly matches untracked set.",
      inputSchema: z.object({
        project_root: z.string().optional(),
        context_mode: z.enum(["checklist", "plan_close_out", "agent_preview"]).optional(),
        apply: z.boolean().optional(),
        allowed_paths: z.array(z.string()).optional(),
        write_gitignore: z.boolean().optional(),
        request_token: z
          .string()
          .optional()
          .describe(
            "When set, preview includes committed_working_stage_candidates (manifest/envelope on disk but not git-indexed).",
          ),
      }),
    },
    handler: async (args: {
      project_root?: string;
      context_mode?: "checklist" | "plan_close_out" | "agent_preview";
      apply?: boolean;
      allowed_paths?: string[];
      write_gitignore?: boolean;
      request_token?: string;
    }) => {
      const result = await runGitHygiene({
        project_root: resolveProjectRoot(args.project_root),
        context_mode: args.context_mode,
        apply: args.apply,
        allowed_paths: args.allowed_paths,
        write_gitignore: args.write_gitignore,
        request_token: args.request_token,
      });
      return textContent(prettyCanonicalJson(result));
    },
  },
  {
    name: "tied_sponsor_questions",
    config: {
      description:
        "[REQ-TIED_SPONSOR_QUESTIONS] Extract costly-choice sponsor questions from CITDP hinge fields, pending decisions, and LEAP queue (read-only).",
      inputSchema: z.object({
        project_root: z.string().optional(),
        citdp: z.unknown().optional(),
        phase: z.string().optional(),
        pending_decisions: z
          .array(
            z.object({
              description: z.string(),
              reversibility_evidence: z.string().optional(),
              affects_clients: z.boolean().optional(),
              affects_status: z.boolean().optional(),
              requires_product_evidence: z.boolean().optional(),
              reversible_default_documented: z.boolean().optional(),
            }),
          )
          .optional(),
      }),
    },
    handler: async (args: {
      project_root?: string;
      citdp?: unknown;
      phase?: string;
      pending_decisions?: Array<{
        description: string;
        reversibility_evidence?: string;
        affects_clients?: boolean;
        affects_status?: boolean;
        requires_product_evidence?: boolean;
        reversible_default_documented?: boolean;
      }>;
    }) => {
      const result = extractSponsorQuestions({
        project_root: resolveProjectRoot(args.project_root),
        citdp: args.citdp,
        phase: args.phase,
        pending_decisions: args.pending_decisions,
      });
      return textContent(prettyCanonicalJson(result));
    },
  },
  {
    name: "tied_detail_shape_repair",
    config: {
      description:
        "[REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY] Scan and repair double-wrapped REQ/ARCH/IMPL detail YAML under TIED_BASE_PATH. Defaults to dry_run true; set apply true to rewrite files atomically.",
      inputSchema: z.object({
        apply: z
          .boolean()
          .optional()
          .default(false)
          .describe("When true, rewrite double-wrapped files; when false, report only (dry run)."),
        tokens: z
          .array(z.string())
          .optional()
          .describe("Optional token allow-list; omit to scan all project detail YAML."),
        base_path: z
          .string()
          .optional()
          .describe("Override TIED project base; default is TIED_BASE_PATH."),
      }),
    },
    handler: async (args: { apply?: boolean; tokens?: string[]; base_path?: string }) => {
      const result = runDetailShapeRepair({
        dry_run: !(args.apply ?? false),
        tokens: args.tokens,
        base_path: args.base_path,
      });
      return textContent(prettyCanonicalJson(result));
    },
  },
];
