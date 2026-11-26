---
name: add-feature
description: "Plan-mode greenfield TIED feature: Refine and CITDP prepare only. Produces PLAN.md, a tracker, a draft CITDP, and a test-strategy design under tied-project/working/{REQ-TOKEN}/. Use when the caller names add-feature or starts a new requirement. Hand off to refine-plan or build-plan; do not implement in this leaf. Do not use for build-plan, non-tied-plan, or question."
disable-model-invocation: true
---

# add-feature

Explicit invocation only (`@add-feature` or caller names `prompt-type: add-feature`).

[REQ-PROMPT_TYPE_GLOBAL_SKILLS] [REQ-PROMPT_TYPE_SKILL_EXECUTION_MODE] [ARCH-PROMPT_TYPE_GLOBAL_SKILLS] [IMPL-PROMPT_TYPE_GLOBAL_SKILLS]

## Execution mode

**skill execution mode:** plan

See [prompt-execution-mode.md](../prompt-shared/prompt-execution-mode.md).

## Inputs

- **Optional prompt envelope:** `prompt-type: add-feature`, `git-condition:` (informational only)
- **Invocation remainder:** the requirement text after the skill name. Do not treat a linked plan as the request.
- **Git context:** [git-context-templates.md](../prompt-shared/git-context-templates.md) when relevant

## TIED applicability

Full TIED tracking — [tied-boundary.md](../prompt-shared/tied-boundary.md).

## Procedure

1. **Refine** — [tied-refine.md](../prompt-shared/tied-refine.md)
   Verify: ambiguity is cleared or explicitly accepted, and the adversarial depth and gate policy are recorded, before planning starts.
2. **Optional Jev plan-skills adjunct** — [jev-plan-skills-adjunct.md](../prompt-shared/jev-plan-skills-adjunct.md)
   Check: the adjunct is either applied or skipped with a one-line note in the PLAN.
3. **Optional plan process tools adjunct** — [plan-process-tools-adjunct.md](../prompt-shared/plan-process-tools-adjunct.md)
   Check: the adjunct is either applied or skipped with a one-line note in the PLAN.
4. **Plan** — [tied-plan-prepare.md](../prompt-shared/tied-plan-prepare.md) ([methodology-surface-enrollment-advisory.md](../prompt-shared/methodology-surface-enrollment-advisory.md))
   Verify: `PLAN.md`, the tracker, and the draft CITDP exist under `tied-project/working/{REQ-TOKEN}/`.

Select `profile_depth` and gate policy during impact discovery. Copy per-task Tracker under `tied-project/working/{REQ-TOKEN}/`.

## Gates

- Refine: do not start plan until ambiguity cleared
- Plan: optional advisory `tied_checklist_gate_validate` (`phase: pre_implementation`); blocking RED is expected in plan mode

## Outputs

- `tied-project/working/{REQ-TOKEN}/PLAN.md`, tracker, draft CITDP, test-strategy design
- `tied-project/working/{REQ-TOKEN}/evidence/session-handoff.md` § **Plan execution steps** when PLAN steps change ([prompt-skill-disk-handoff.md](../prompt-shared/prompt-skill-disk-handoff.md))
- **Plan-mode handoff:** next `@refine-plan` or `@build-plan` (chat lists paths only). Set **`plan_phase: pre-implementation`**; Do next rules: [plan-build-sequence-guard.md](../prompt-shared/plan-build-sequence-guard.md)

## Forbidden

- `tied-implement.md` procedure; product code/tests/fixtures/data; RED tests
- `pbpaste`/`pbcopy`, automatic git mutation, unapproved repo inspection
- Inferring TIED from repo layout

## Error recovery

| Failure | Fix |
| --- | --- |
| Requirement text is empty or names no behavior | Stop and ask the caller for the requirement. Do not infer it from repo layout. |
| `{REQ-TOKEN}` folder already exists with a different request | Pick a new token or ask the caller. Do not overwrite the existing folder. |
| `tied_checklist_gate_validate` returns `allowed: false` at `pre_implementation` | Expected in plan mode. Record the diagnostics in the tracker and hand off with `plan_phase: pre-implementation`. |
| Depth tier is not one of `minimal`, `integrated`, `strict_candidate` | Set `depth_tier` in the CITDP `adversarial_inquiry` section to a valid value and re-run the gate. |
| Tracker has no typed evidence for a completed step | Set the step to `pending` or add a typed `evidence_refs` entry that points to a real file. |
