---
name: non-tied-close
description: "Agent-mode scoped git close for non-TIED sequence work that produces a scoped commit without unified TIED close_out gates. Use when the caller names non-tied-close. Do not use for close-out (full TIED)."
disable-model-invocation: true
---

# non-tied-close

Explicit invocation only (`@non-tied-close` or `prompt-type: non-tied-close`).

[REQ-PROMPT_TYPE_SKILL_EXECUTION_MODE] [REQ-PROMPT_TYPE_GLOBAL_SKILLS]

## Execution mode

**skill execution mode:** agent

See [prompt-execution-mode.md](../prompt-shared/prompt-execution-mode.md).

## Inputs

- **Invocation remainder:** optional close notes.
- **Git context:** [git-context-templates.md](../prompt-shared/git-context-templates.md) when relevant.

## Procedure

1. **Close** — [non-tied-close.md](../prompt-shared/non-tied-close.md)
   Verify: the commit scope matches the linked plan, and the commit SHA is recorded, or the handoff states "commit skipped" with a reason.

## Forbidden

- Unified TIED `close_out` gate stack unless sponsor switches to `@close-out`
- `pbpaste`/`pbcopy`; automatic push

## Error recovery

| Failure | Fix |
| --- | --- |
| Staged files fall outside the plan's scope | Unstage the extra files and report them. Do not commit them. |
| Commit hook fails | Report the hook output. Do not use `--no-verify`. Fix the cause and re-run. |
| No git context supplied | Stop and ask the caller to paste the context. Do not run git to fill it in. |
