/**
 * [IMPL-TIED_MARKDOWN_CHECKLIST_EMIT] [ARCH-TIED_MARKDOWN_PROCESS_LAYERS] [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS]
 * Shell-like task detection for checklist YAML tasks[] (slice 1 heuristic).
 */

const SHELL_PREFIX =
  /^(run|execute|echo|node|npm|npx|ruby|python|cargo|go|make|git|curl|lint_yaml|tied_validate)/i;

const AGENT_PHRASE =
  /\b(call MCP|tied-cli|yaml_detail|agentstream)\b/i;

export function isShellLikeTask(task: string): boolean {
  const t = task.trim();
  if (t === "") {
    return false;
  }
  if (t.startsWith("`") && t.includes("`", 1)) {
    return true;
  }
  if (SHELL_PREFIX.test(t)) {
    return true;
  }
  if (t.includes("```bash")) {
    return true;
  }
  return false;
}

export function inferExecutor(task: string): "human" | "agent" {
  const t = task.trim();
  if (
    AGENT_PHRASE.test(t) &&
    !t.startsWith("`") &&
    !SHELL_PREFIX.test(t)
  ) {
    return "agent";
  }
  return "human";
}

export function extractCommandFromTask(task: string): string {
  let t = task.trim();
  if (t.startsWith("- ")) {
    t = t.slice(2).trim();
  }
  const tick = /^`([^`]+)`/.exec(t);
  if (tick) {
    return tick[1]!.trim();
  }
  if (t.includes("```bash")) {
    const inner = /```bash\s*([\s\S]*?)```/i.exec(t);
    if (inner) {
      return inner[1]!.trim();
    }
  }
  return t;
}

export function deriveRepeatability(command: string): "idempotent" | "once" | "unknown" {
  if (/lint_yaml|validate|verify|check|--check/i.test(command)) {
    return "idempotent";
  }
  return "unknown";
}

export function defaultSuccessCriteria(outcomes?: string): string[] {
  const o = (outcomes ?? "").trim();
  if (o !== "") {
    const first = o.split(/[.!\n]/)[0]?.trim();
    if (first) {
      return [first];
    }
  }
  return ["Operator confirms exit 0 and expected output"];
}