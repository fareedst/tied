---
name: use-skill
description: "Imports skills and applies them to the project, producing Refine, Plan, and Implement outputs under full TIED gates. Use when the caller names use-skill, imports Cursor skills to a project, or applies skill instructions in the invocation remainder. Do not use for prompt-type-router, question, or non-tied-plan."
disable-model-invocation: true
---

# use-skill

Explicit invocation only (`@use-skill` or `prompt-type: use-skill`).

This skill is the workflow source of truth for client prompt-type invocation.
`tied-install.sh` installs it under `.cursor/skills/use-skill/`. Task wrappers under
`.cursor/agents/` remain TIED-source development artifacts only.
[REQ-PROMPT_TYPE_GLOBAL_SKILLS] [ARCH-PROMPT_TYPE_GLOBAL_SKILLS]
[IMPL-PROMPT_TYPE_GLOBAL_SKILLS] [REQ-PROMPT_TYPE_SKILL_EXECUTION_MODE]

## Inputs

- **Optional prompt envelope:** `prompt-type: use-skill`, `git-condition:`
- **Invocation remainder:** the skill instruction after the skill or agent name.

## TIED applicability

Full TIED — [tied-boundary.md](../prompt-shared/tied-boundary.md).

## Procedure

Import a set of skills and apply them to this project. Process the
invocation remainder in this order:

1. **Refine** — [tied-refine.md](../prompt-shared/tied-refine.md)
   Verify: ambiguity about which skills to import and apply is cleared before planning.
2. **Plan (prepare)** — [tied-plan-prepare.md](../prompt-shared/tied-plan-prepare.md) ([methodology-surface-enrollment-advisory.md](../prompt-shared/methodology-surface-enrollment-advisory.md))
   Verify: the PLAN and draft CITDP are saved under `tied-project/working/{REQ-TOKEN}/`.
3. **Plan (RED)** — [tied-plan-citdp-build.md](../prompt-shared/tied-plan-citdp-build.md)
   Verify: `tied_checklist_gate_validate` with `phase: pre_implementation` allows progression before RED tests are written.
4. **Implement** — [tied-implement.md](../prompt-shared/tied-implement.md)
   Verify: RED tests fail first, GREEN tests pass, and `tied_verify` is run with the validated gate result.

Monolithic leaf: steps 2–4 run in one invocation (unlike plan-mode `add-feature` / `refine-plan`, which stop after prepare).

## Gates

Same as add-feature through Implement (including `pre_implementation` before RED in step 3).

## Forbidden

`pbpaste`/`pbcopy`, automatic git, routing through prompt-type-router recursively.

## Error recovery

| Failure | Fix |
| --- | --- |
| Skill to import is not in the bundle | Stop and list the available bundle skills. Do not import from an unknown path. |
| `pre_implementation` gate returns `allowed: false` | Stop before step 3. Fix the diagnostics, then re-run from step 2. |
| Imported skill fails the skill-quality lint | Fix the skill's error-recovery table or verify lines before applying it. |
| Invocation asks for a recursive router call | Refuse, and run the listed skills one at a time. |
