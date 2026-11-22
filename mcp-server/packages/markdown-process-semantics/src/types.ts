/**
 * [IMPL-TIED_MARKDOWN_INSTRUCTION_VALIDATE] [ARCH-TIED_MARKDOWN_PROCESS_LAYERS] [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS]
 * Shared types for instruction-contract validation and emitter registry.
 */

export type ValidatorMode = "emitter" | "corpus";

export type DiagnosticSeverity = "fatal" | "warning" | "info";

export type InstructionDiagnostic = {
  severity: DiagnosticSeverity;
  code: string;
  message: string;
  line?: number;
  taskId?: string;
};

export type ValidateInstructionMarkdownResult = {
  ok: boolean;
  diagnostics: InstructionDiagnostic[];
};

export type ValidateInstructionMarkdownOptions = {
  mode?: ValidatorMode;
};

export type EmitterRegistryEntry = {
  id: string;
  modulePath: string;
  symbol: string;
  contract_version: string;
  validator_mode: ValidatorMode;
  slice: number;
};