/**
 * [IMPL-TIED_MARKDOWN_CHECKLIST_EMIT] [ARCH-TIED_MARKDOWN_PROCESS_LAYERS] [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS]
 * Build instruction-contract.v1 fenced blocks from checklist tasks.
 */
import yaml from "js-yaml";

import {
  defaultSuccessCriteria,
  deriveRepeatability,
  extractCommandFromTask,
  inferExecutor,
  isShellLikeTask,
} from "./shell-task-heuristic.js";

export type EmitContractFields = {
  id: string;
  command: string;
  executor: "human" | "agent";
  success_criteria: string[];
  repeatability: "idempotent" | "once" | "unknown";
  role?: "authority" | "draft" | "evidence";
};

export function formatInstructionContractFence(fields: EmitContractFields): string {
  const body = {
    schema: "instruction-contract.v1",
    id: fields.id,
    role: fields.role ?? "authority",
    executor: fields.executor,
    command: fields.command,
    success_criteria: fields.success_criteria,
    repeatability: fields.repeatability,
  };
  const yamlBody = yaml.dump(body, { lineWidth: -1, noRefs: true }).trimEnd();
  return ["```instruction-contract", yamlBody, "```"].join("\n");
}

export function shellLikeTaskIndex(slug: string, tasks: string[], task: string): number {
  let n = 0;
  for (const t of tasks) {
    if (!isShellLikeTask(t)) {
      continue;
    }
    n += 1;
    if (t === task) {
      return n;
    }
  }
  return n;
}

export function taskContractId(stepSlug: string, shellIndex: number): string {
  return `TASK-${stepSlug}-${shellIndex}`;
}

export function emitContractBlockForTask(
  stepSlug: string,
  tasks: string[],
  task: string,
  outcomes?: string,
): string {
  const idx = shellLikeTaskIndex(stepSlug, tasks, task);
  const command = extractCommandFromTask(task);
  const executor = inferExecutor(task);
  return formatInstructionContractFence({
    id: taskContractId(stepSlug, idx),
    command,
    executor,
    success_criteria: defaultSuccessCriteria(outcomes),
    repeatability: deriveRepeatability(command),
  });
}