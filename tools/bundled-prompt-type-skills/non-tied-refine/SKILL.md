---
name: non-tied-refine
description: "Plan-mode improvement of a linked non-TIED plan that produces an updated PLAN.md under non-tied-plans/. Use when the caller names non-tied-refine. Do not use for refine-plan (full TIED) or non-tied-build."
disable-model-invocation: true
---

# non-tied-refine

Explicit invocation only (`@non-tied-refine` or `prompt-type: non-tied-refine`).

[REQ-PROMPT_TYPE_SKILL_EXECUTION_MODE] [REQ-PROMPT_TYPE_GLOBAL_SKILLS]

## Execution mode

**skill execution mode:** plan

See [prompt-execution-mode.md](../prompt-shared/prompt-execution-mode.md).

## Inputs

- **Linked plan:** required (path under `tied-project/non-tied-plans/` or in-message).
- **Invocation remainder:** optional refine notes.

## Procedure

1. **Refine (simple)** — [non-tied-refine.md](../prompt-shared/non-tied-refine.md)
   Verify: each open question from the plan is answered or kept open with a reason.
2. **Plan** — [non-tied-plan-prepare.md](../prompt-shared/non-tied-plan-prepare.md)
   Verify: the updated `PLAN.md` is saved and its test strategy still matches the scope.

If no linked plan, stop.

## Outputs

Updated `PLAN.md`; update `evidence/session-handoff.md` § **Plan execution steps** when PLAN steps change ([prompt-skill-disk-handoff.md](../prompt-shared/prompt-skill-disk-handoff.md)). Hand off to `@non-tied-build` (chat lists paths only).

## Forbidden

- Product mutations; TIED V+R+A+I writes; `pbpaste`/`pbcopy`; automatic git

## Error recovery

| Failure | Fix |
| --- | --- |
| No linked plan | Stop and ask the caller for the plan path. |
| Refine would change the test strategy | Record the change in the plan and mark the affected steps `pending`. |
| Refine asks for a TIED V+R+A+I write | Stop and route to `@refine-plan`. |
