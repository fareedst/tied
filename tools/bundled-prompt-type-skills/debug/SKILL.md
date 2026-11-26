---
name: debug
description: "TIED bug workflow that produces a reproducing failing test, a plan, and a verified bug fix. Steps: Refine (debug gate), Capture Failure, Plan, Implement. Use when the caller names debug, reports a TIED-tracked bug, or needs failure reproduction before planning. Do not use for non-tied-debug, question, or add-feature."
disable-model-invocation: true
---

# debug

Explicit invocation only (`@debug` or `prompt-type: debug`).

This skill is the workflow source of truth for client prompt-type invocation.
`tied-install.sh` installs it under `.cursor/skills/debug/`. Task wrappers under
`.cursor/agents/` remain TIED-source development artifacts only.
[REQ-PROMPT_TYPE_GLOBAL_SKILLS] [ARCH-PROMPT_TYPE_GLOBAL_SKILLS]
[IMPL-PROMPT_TYPE_GLOBAL_SKILLS]


## Inputs

- **Optional prompt envelope:** `prompt-type: debug`, `git-condition:`
- **Invocation remainder:** the bug report after the skill or agent name.

## TIED applicability

Full TIED debug — [tied-boundary.md](../prompt-shared/tied-boundary.md).

## Procedure

Process the invocation remainder in this order:

1. **Refine (debug)** — [tied-refine.md](../prompt-shared/tied-refine.md) debug variant
   Verify: ambiguity about the bug is cleared, and the gate policy is recorded, before any test or code change.
2. **Capture Failure** — [tied-capture-failure.md](../prompt-shared/tied-capture-failure.md)
   Verify: a test or command reproduces the failure, and its output is saved under the working folder.
3. **Plan** — [tied-plan-citdp.md](../prompt-shared/tied-plan-citdp.md)
   Verify: the pseudo-code and test strategy exist before any code is written.
4. **Implement** — [tied-implement.md](../prompt-shared/tied-implement.md)
   Verify: the reproducing test passes after the fix, and no other test that passed before now fails.

## Gates

- Refine: do not test or code until ambiguity cleared
- Capture Failure: do not start plan until test reproduces failure
- Plan: pseudo-code + test strategy before code

## Forbidden

`pbpaste`/`pbcopy`, automatic git, unapproved repo inspection.

## Error recovery

| Failure | Fix |
| --- | --- |
| Failure does not reproduce | Stop. Record the attempted steps and environment, and ask the caller for the exact reproduction. Do not plan a fix. |
| Reproducing test passes before the fix | The test does not capture the bug. Tighten the assertion and re-run Capture Failure. |
| Fix breaks an unrelated test | Revert to the Plan step, record the new failure as a LEAP proposal, and re-plan. |
| Bug report names no TIED-tracked behavior | Route to `@non-tied-debug` instead. |
