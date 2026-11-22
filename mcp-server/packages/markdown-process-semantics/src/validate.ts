/**
 * [IMPL-TIED_MARKDOWN_INSTRUCTION_VALIDATE] [ARCH-TIED_MARKDOWN_PROCESS_LAYERS] [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS]
 * Deterministic parse-only validation for agent instruction Markdown.
 */
import yaml from "js-yaml";

import type {
  InstructionDiagnostic,
  ValidateInstructionMarkdownOptions,
  ValidateInstructionMarkdownResult,
  ValidatorMode,
} from "./types.js";

const VALID_ROLES = new Set(["authority", "draft", "evidence"]);
const VALID_EXECUTORS = new Set(["human", "agent"]);
const VALID_REPEATABILITY = new Set(["idempotent", "once", "unknown"]);

type ParsedContract = {
  line: number;
  fields: Record<string, unknown>;
};

function parseContracts(text: string): ParsedContract[] {
  const lines = text.split("\n");
  const out: ParsedContract[] = [];
  let i = 0;
  while (i < lines.length) {
    const open = /^```instruction-contract\s*$/.exec(lines[i] ?? "");
    if (!open) {
      i += 1;
      continue;
    }
    const startLine = i + 1;
    const bodyLines: string[] = [];
    i += 1;
    while (i < lines.length && !/^```\s*$/.test(lines[i] ?? "")) {
      bodyLines.push(lines[i]!);
      i += 1;
    }
    if (i >= lines.length) {
      out.push({
        line: startLine,
        fields: { __parse_error: "unclosed instruction-contract fence" },
      });
      break;
    }
    try {
      const fields = yaml.load(bodyLines.join("\n")) as Record<string, unknown>;
      if (fields && typeof fields === "object") {
        out.push({ line: startLine, fields });
      } else {
        out.push({ line: startLine, fields: { __parse_error: "empty YAML" } });
      }
    } catch (e) {
      out.push({
        line: startLine,
        fields: { __parse_error: String(e) },
      });
    }
    i += 1;
  }
  return out;
}

function findNakedBashFences(text: string): number[] {
  const lines = text.split("\n");
  const hits: number[] = [];
  for (let i = 0; i < lines.length; i++) {
    if (/^```bash\b/i.test(lines[i] ?? "")) {
      hits.push(i + 1);
    }
  }
  return hits;
}

function pushFatal(
  diagnostics: InstructionDiagnostic[],
  code: string,
  message: string,
  line?: number,
  taskId?: string,
): void {
  diagnostics.push({ severity: "fatal", code, message, line, taskId });
}

function validateContractFields(
  diagnostics: InstructionDiagnostic[],
  parsed: ParsedContract,
): void {
  const { line, fields } = parsed;
  if (fields.__parse_error) {
    pushFatal(
      diagnostics,
      "CONTRACT_YAML_PARSE",
      String(fields.__parse_error),
      line,
    );
    return;
  }
  const schema = fields.schema;
  if (schema !== "instruction-contract.v1") {
    pushFatal(
      diagnostics,
      "CONTRACT_SCHEMA",
      `schema must be instruction-contract.v1 (got ${String(schema)})`,
      line,
      typeof fields.id === "string" ? fields.id : undefined,
    );
  }
  const id = fields.id;
  if (typeof id !== "string" || id.trim() === "") {
    pushFatal(diagnostics, "CONTRACT_MISSING_ID", "missing required field: id", line);
  }
  const role = fields.role;
  if (typeof role !== "string" || !VALID_ROLES.has(role)) {
    pushFatal(
      diagnostics,
      "CONTRACT_INVALID_ROLE",
      `invalid or missing role (expected authority|draft|evidence)`,
      line,
      typeof id === "string" ? id : undefined,
    );
  }
  const executor = fields.executor;
  if (typeof executor !== "string" || !VALID_EXECUTORS.has(executor)) {
    pushFatal(
      diagnostics,
      "CONTRACT_INVALID_EXECUTOR",
      `invalid or missing executor (expected human|agent)`,
      line,
      typeof id === "string" ? id : undefined,
    );
  }
  const command = fields.command;
  if (typeof command !== "string" || command.trim() === "") {
    pushFatal(
      diagnostics,
      "CONTRACT_MISSING_COMMAND",
      "missing required field: command",
      line,
      typeof id === "string" ? id : undefined,
    );
  }
  const success = fields.success_criteria;
  if (!Array.isArray(success) || success.length < 1) {
    pushFatal(
      diagnostics,
      "CONTRACT_MISSING_SUCCESS_CRITERIA",
      "success_criteria must contain at least one entry",
      line,
      typeof id === "string" ? id : undefined,
    );
  }
  const rep = fields.repeatability;
  if (typeof rep !== "string" || !VALID_REPEATABILITY.has(rep)) {
    pushFatal(
      diagnostics,
      "CONTRACT_INVALID_REPEATABILITY",
      `invalid or missing repeatability (expected idempotent|once|unknown)`,
      line,
      typeof id === "string" ? id : undefined,
    );
  }
}

export function validateInstructionMarkdown(
  text: string,
  options: ValidateInstructionMarkdownOptions = {},
): ValidateInstructionMarkdownResult {
  const mode: ValidatorMode = options.mode ?? "emitter";
  const diagnostics: InstructionDiagnostic[] = [];

  for (const line of findNakedBashFences(text)) {
    const severity = mode === "emitter" ? "fatal" : "warning";
    diagnostics.push({
      severity,
      code: "NAKED_BASH_FENCE",
      message:
        "raw ```bash fence outside instruction-contract wrapper is not allowed for emitter output",
      line,
    });
  }

  const contracts = parseContracts(text);
  const seenIds = new Map<string, number>();
  for (const parsed of contracts) {
    validateContractFields(diagnostics, parsed);
    const id = parsed.fields.id;
    if (typeof id === "string" && id.trim() !== "") {
      if (seenIds.has(id)) {
        pushFatal(
          diagnostics,
          "CONTRACT_DUPLICATE_ID",
          `duplicate contract id: ${id}`,
          parsed.line,
          id,
        );
      } else {
        seenIds.set(id, parsed.line);
      }
    }
  }

  const ok = !diagnostics.some((d) => d.severity === "fatal");
  return { ok, diagnostics };
}