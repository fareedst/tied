---
name: ammend-commit
description: "Staged patches to amend the last commit: produces a TIED process note, a CHANGELOG entry, and a proposed amend message. Does not commit. Use when the caller names ammend-commit (preserve spelling), amends the most recent commit from staged patches, or prepares an amend message. Do not use for close-out or leap-diff-promote."
disable-model-invocation: true
---

# ammend-commit

Explicit invocation only (`@ammend-commit` or `prompt-type: ammend-commit`).

This skill is the workflow source of truth for client prompt-type invocation.
`tied-install.sh` installs it under `.cursor/skills/ammend-commit/`. Task wrappers under
`.cursor/agents/` remain TIED-source development artifacts only.
[REQ-PROMPT_TYPE_GLOBAL_SKILLS] [ARCH-PROMPT_TYPE_GLOBAL_SKILLS]
[IMPL-PROMPT_TYPE_GLOBAL_SKILLS]


**Spelling:** directory and `name:` use `ammend-commit` (not amend-commit).

## Inputs

- **Optional prompt envelope:** `prompt-type: ammend-commit`, `git-condition:`
- **Git context:** caller-pasted [git_preamble_ammend](../prompt-shared/git-context-templates.md)
- **Invocation remainder:** optional issue text after the skill or agent name.

## TIED applicability

Git-context + TIED — [tied-boundary.md](../prompt-shared/tied-boundary.md).

## Procedure

1. Apply caller-supplied git preamble (ammend variant).
   Verify: the preamble is the caller's pasted ammend context, and no repository inspection was done beyond it.
2. **Process** — [tied-close-out-process.md](../prompt-shared/tied-close-out-process.md)
   Check: the process steps that apply to an amend are recorded in the handoff.
3. **Prologue (ammend)** — same file, ammend-commit section
   Verify: the CHANGELOG entry and the proposed amend message are written to the working folder.
4. Apply optional invocation remainder.
   Check: the remainder is recorded as a note and does not change the amend scope.

## Gates

**Do not commit.**

## Forbidden

`git add`, `git commit`, `git commit --amend`, `pbpaste`/`pbcopy`, automatic git.

## Error recovery

| Failure | Fix |
| --- | --- |
| No caller-supplied git preamble | Stop and ask the caller to paste the ammend preamble. Do not inspect the repository to fill it in. |
| Staged patches do not match the last commit's scope | Stop and report the mismatch. Do not amend. |
| Proposed amend message is missing the TIED process note | Add the note from step 2, then re-check. |
