---
name: close-out
description: "Staged LEAP close-out that produces a CHANGELOG entry, a git hygiene receipt, and a traceable commit when unified close_out allows. Use when the caller names close-out, closes out staged TIED work, or finishes a REQ with commit. Do not use for ammend-commit, leap-diff-promote, or planning new features."
disable-model-invocation: true
---

# close-out

Explicit invocation only (`@close-out` or `prompt-type: close-out`).

This skill is the workflow source of truth for client prompt-type invocation.
`tied-install.sh` installs it under `.cursor/skills/close-out/`. Task wrappers under
`.cursor/agents/` remain TIED-source development artifacts only.
[REQ-PROMPT_TYPE_GLOBAL_SKILLS] [ARCH-PROMPT_TYPE_GLOBAL_SKILLS]
[IMPL-PROMPT_TYPE_GLOBAL_SKILLS] [REQ-PROMPT_TYPE_SKILL_EXECUTION_MODE]

## Execution mode

**skill execution mode:** agent

See [prompt-execution-mode.md](../prompt-shared/prompt-execution-mode.md).

## Inputs

- **Optional prompt envelope:** `prompt-type: close-out`, `git-condition:`
- **Git context:** caller-pasted [git_preamble_plan_close_out](../prompt-shared/git-context-templates.md) (or close-out variant when describing prep-only state)
- **Invocation remainder:** optional issue text after the skill or agent name.

## TIED applicability

Git-context + TIED — [tied-boundary.md](../prompt-shared/tied-boundary.md).

## Procedure

1. Apply caller-supplied git preamble ([git_preamble_plan_close_out](../prompt-shared/git-context-templates.md) preferred).
   Verify: the preamble is the caller's pasted context, and no unprompted repository inspection was done.
2. **Process** — [tied-close-out-process.md](../prompt-shared/tied-close-out-process.md) (process steps 1–6 only; defer prologue). **WF trial four-phase batch:** also [wf-trial-four-phase-close-out-playbook.md](../prompt-shared/wf-trial-four-phase-close-out-playbook.md) ([REQ-WF_TRIAL_FOUR_PHASE_HARDENING]).
   Check: each process step is marked completed or not applicable in the handoff.
3. Apply optional invocation remainder.
   Check: the remainder is recorded as a note and does not widen the close-out scope.
4. **Optional Jev plan-skills adjunct** (after `sub-close-out-evidence-sync`, before close-out gate) — [jev-plan-skills-adjunct.md](../prompt-shared/jev-plan-skills-adjunct.md)
   Check: the adjunct is either applied or skipped with a one-line note in the handoff.
5. **Optional plan process tools adjunct** (DAE + BBCE) — [plan-process-tools-adjunct.md](../prompt-shared/plan-process-tools-adjunct.md)
   Check: the adjunct is either applied or skipped with a one-line note in the handoff.

Before writing CHANGELOG or making completion claims, select/confirm the
recorded `profile_depth` and gate policy, then call
`tied_checklist_gate_validate` with `phase: close_out`, the final Tracker and
CITDP, and identity-bound activation evidence when `depth_tier` is
`integrated` or `strict_candidate` (prefer `tied_checklist_activation_collect`
when phase artifact dirs exist). **Unified close-out:** also validate
`request-evidence-envelope.v1.json` with `fail_on_error_gaps: true` (or run
`tools/bootstrap/templates/run-close-out-gates.mjs --envelope-blocking --sync-dispositions --reconcile`).
Completion requires gate `allowed: true` **and** zero blocking envelope error
gaps (advisory/warn gaps remain visible). At integrated depth,
`fail_on_error_gaps: true` also blocks process-adherence warn gaps (Wave 6).
**Do not claim complete** without the three completion signals table in handoff.
If either check fails, label the work **incomplete** in the parent handoff — do
not claim completion. Missing, malformed, stale, or unjustified process evidence
is a hard stop. Return the three completion signals per
[completion-signals-handoff.md](../prompt-shared/completion-signals-handoff.md).

6. **When close_out allows** — MCP **`tied_git_hygiene`** with `context_mode: plan_close_out`, `apply: false` (default); write `evidence/git-hygiene-receipt-{YYYY-MM-DD}.md`. Guarded `apply: true` only with sponsor exact `allowed_paths` ([REQ-TIED_GIT_HYGIENE]).
   Verify: the receipt file exists under `evidence/` with today's date and `apply: false` unless the sponsor approved paths.
7. **Prologue (close-out)** — [tied-close-out-process.md](../prompt-shared/tied-close-out-process.md): CHANGELOG entry, then [traceable-commit-close-out.md](../prompt-shared/traceable-commit-close-out.md).
   Verify: the CHANGELOG entry exists and the commit SHA is recorded, or the handoff states "commit skipped" with a reason.
8. **When close_out blocked** — Skip steps 6–7 commit portions; handoff lists blockers and **commit skipped** rationale.
   Check: the handoff names each blocker and states that no commit was made.

## Gates

LEAP close-out complete only after the `close_out` gate allows progression.
**Traceable commit** runs only when step 7 preconditions pass; otherwise incomplete handoff with no commit.

## Documentation

Any close-out document follows [documentation-principles.md](../prompt-shared/documentation-principles.md) (self-check before handoff).

## Outputs

Updated IMPL/ARCH/REQ as needed; gitignore hygiene handoff bullet per
[gitignore-close-out-hygiene.md](../prompt-shared/gitignore-close-out-hygiene.md);
when `evidence/session-handoff.md` exists, finalize **Plan execution steps** ([prompt-skill-disk-handoff.md](../prompt-shared/prompt-skill-disk-handoff.md));
git hygiene receipt path; CHANGELOG entry; **commit SHA** (or explicit **commit skipped**);
`evidence/proposed-commit-message.txt` and `evidence/traceable-commit-evidence.md` when commit runs.
Chat lists paths only.

## Forbidden

`git push` unless explicitly asked, `pbpaste`/`pbcopy`, unprompted repo inspection before close-out scope is known.
Do not commit when unified close_out or envelope blocking checks fail.

## Error recovery

| Failure | Fix |
| --- | --- |
| `tied_checklist_gate_validate` (`close_out`) returns `allowed: false` | Label the work incomplete. Fix the diagnostics and re-run the gate. Do not commit. |
| Envelope reports blocking error gaps | Run `run-close-out-gates.mjs --envelope-blocking --sync-dispositions --reconcile`, fix the gaps, and re-validate. |
| `tied_git_hygiene` lists unexpected paths | Stop. Do not apply. Ask the sponsor for exact `allowed_paths` if needed. |
| Commit hook or precommit check fails | Report the hook output. Do not use `--no-verify`. Fix the cause and re-run. |
| Caller asks to push | Refuse unless the caller explicitly asks for push in this invocation. |
