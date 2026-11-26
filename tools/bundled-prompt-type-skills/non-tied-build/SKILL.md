---
name: non-tied-build
description: "Agent-mode execution of a linked non-TIED plan that produces product changes and passing RED-then-GREEN tests without TIED sync. Use when the caller names non-tied-build. Do not use for build-plan or non-tied-plan."
disable-model-invocation: true
---

# non-tied-build

Explicit invocation only (`@non-tied-build` or `prompt-type: non-tied-build`).

[REQ-PROMPT_TYPE_SKILL_EXECUTION_MODE] [REQ-PROMPT_TYPE_GLOBAL_SKILLS]

## Execution mode

**skill execution mode:** agent

See [prompt-execution-mode.md](../prompt-shared/prompt-execution-mode.md).

## Inputs

- **Linked plan:** required.
- **Invocation remainder:** optional constraints.

## Procedure

1. **Implement** — [non-tied-build.md](../prompt-shared/non-tied-build.md)
   Verify: the test strategy from the linked plan is followed; RED tests fail first, then pass after the change, and the full test suite is run.

## Gates

Test strategy from plan before code.

## Outputs

Product changes per plan; hand off to `@non-tied-close`.

## Forbidden

- TIED index/detail writes; `tied_verify` with update; automatic git push

## Error recovery

| Failure | Fix |
| --- | --- |
| No linked plan attached | Stop and ask the caller for the plan. Do not invent one from the remainder. |
| RED test passes before the change | The test does not cover the planned behavior. Tighten it before implementing. |
| Unrelated test fails after the change | Revert or fix the change, then re-run the full suite before handing off. |
| Plan calls for a TIED index or detail write | Stop. Route to `@build-plan` or `@add-feature`. |
