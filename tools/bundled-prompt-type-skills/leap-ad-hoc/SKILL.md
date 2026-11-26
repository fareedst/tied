---
name: leap-ad-hoc
description: "Fortifies staged ad-hoc code and produces a LEAP-synced plan and implementation without a Tracker copy. Steps: Read Ad-Hoc Changes, Refine, Plan, Implement. Use when the caller names leap-ad-hoc, fortifies git-staged work without prior CITDP, or LEAP-syncs ad-hoc changes. Do not use without caller-supplied staged context; do not auto-run git diff."
disable-model-invocation: true
---

# leap-ad-hoc

Explicit invocation only (`@leap-ad-hoc` or `prompt-type: leap-ad-hoc`).

This skill is the workflow source of truth for client prompt-type invocation.
`tied-install.sh` installs it under `.cursor/skills/leap-ad-hoc/`. Task wrappers under
`.cursor/agents/` remain TIED-source development artifacts only.
[REQ-PROMPT_TYPE_GLOBAL_SKILLS] [ARCH-PROMPT_TYPE_GLOBAL_SKILLS]
[IMPL-PROMPT_TYPE_GLOBAL_SKILLS]


## Inputs

- **Optional prompt envelope:** `prompt-type: leap-ad-hoc`, `git-condition:`
- **Staged changes context:** caller must supply (no automatic `git diff`)
- **Invocation remainder:** optional issue text after the skill or agent name.

## TIED applicability

Git-context + TIED — [tied-boundary.md](../prompt-shared/tied-boundary.md).

## Procedure

Process staged changes and the optional invocation remainder in this order:

1. **Read Ad-Hoc** — [tied-read-ad-hoc.md](../prompt-shared/tied-read-ad-hoc.md)
   Verify: the caller-supplied staged changes were read, and each changed file is listed in the working notes.
2. Apply caller git note from [git-context-templates.md](../prompt-shared/git-context-templates.md) (leap-ad-hoc section).
   Check: the note is recorded, and no `git diff` or `git status` was run automatically.
3. **Refine (ad-hoc)** — [tied-refine.md](../prompt-shared/tied-refine.md) ad-hoc variant
   Verify: the intent behind the staged changes is confirmed or recorded as an open question.
4. **Plan (ad-hoc)** — [tied-plan-ad-hoc.md](../prompt-shared/tied-plan-ad-hoc.md) (no Tracker copy step)
   Verify: the pseudo-code and test strategy exist before any code changes.
5. **Implement** — [tied-implement.md](../prompt-shared/tied-implement.md)
   Verify: tests pass for the staged changes, and no unrelated file was modified.

## Gates

Understand staged work first; pseudo-code + test strategy before code.

## Forbidden

Automatic `git diff`/`git status`; `pbpaste`/`pbcopy`; proceeding without staged context.

## Error recovery

| Failure | Fix |
| --- | --- |
| No staged changes context supplied | Stop and ask the caller to paste the staged diff summary. Do not run git to fetch it. |
| Staged changes cannot be mapped to any existing REQ or IMPL | Record the gap, and route to `add-feature` instead of fortifying. |
| Tests fail after fortifying | Fix the failing test or revert the change. Do not mark the work complete. |
| Staged file was modified after the plan was written | Re-run Read Ad-Hoc on that file before implementing. |
