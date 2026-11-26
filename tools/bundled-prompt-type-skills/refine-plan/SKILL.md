---
name: refine-plan
description: "Plan-mode improvement of a linked TIED plan: Refine and CITDP prepare only. Produces an improved PLAN.md, tracker, and test-strategy design under the linked working folder. Use when the caller names refine-plan or asks to improve a linked plan. Improve the plan below. Do not use for build-plan, add-feature, or non-tied-refine."
disable-model-invocation: true
---

# refine-plan

Explicit invocation only (`@refine-plan` or `prompt-type: refine-plan`).

[REQ-PROMPT_TYPE_GLOBAL_SKILLS] [REQ-PROMPT_TYPE_SKILL_EXECUTION_MODE] [IMPL-PROMPT_TYPE_GLOBAL_SKILLS]

## Execution mode

**skill execution mode:** plan

See [prompt-execution-mode.md](../prompt-shared/prompt-execution-mode.md).

## Inputs

- **Linked plan:** attached or in-message plan. Required.
- **Invocation remainder:** optional notes; not the plan body.
- **Optional envelope:** `prompt-type: refine-plan`, `git-condition:`

## TIED applicability

Full TIED — [tied-boundary.md](../prompt-shared/tied-boundary.md).

## Procedure

1. **Refine** — [tied-refine.md](../prompt-shared/tied-refine.md)
   Verify: ambiguity is cleared or explicitly accepted, and the adversarial depth and gate policy are recorded.
2. **Optional Jev plan-skills adjunct** — [jev-plan-skills-adjunct.md](../prompt-shared/jev-plan-skills-adjunct.md)
   Check: the adjunct is either applied or skipped with a one-line note in the PLAN.
3. **Optional plan process tools adjunct** — [plan-process-tools-adjunct.md](../prompt-shared/plan-process-tools-adjunct.md)
   Check: the adjunct is either applied or skipped with a one-line note in the PLAN.
4. **Plan** — [tied-plan-prepare.md](../prompt-shared/tied-plan-prepare.md)
   Verify: the improved `PLAN.md`, tracker, and test-strategy design are saved in the linked working folder. When scope or depth changes, invalidate dependent downstream tracker dispositions and re-run the advisory gate.

If no linked plan, stop.

## Gates

- Advisory `tied_checklist_gate_validate` (`phase: pre_implementation`) when tracker exists

## Outputs

Improved `PLAN.md`; tracker; test-strategy design. Update `evidence/session-handoff.md` § **Plan execution steps** when PLAN steps change ([prompt-skill-disk-handoff.md](../prompt-shared/prompt-skill-disk-handoff.md)). When **`plan_phase: pre-implementation`**, **Do next** MUST recommend **`@build-plan`** ([plan-build-sequence-guard.md](../prompt-shared/plan-build-sequence-guard.md)). When post-build, set `plan_phase` accordingly; Do next optional `@close-out` only.

## Forbidden

- `tied-implement.md` procedure; product mutations; RED tests
- `pbpaste`/`pbcopy`, automatic git, unapproved repo inspection

## Error recovery

| Failure | Fix |
| --- | --- |
| No linked plan is attached or in the message | Stop and ask the caller to attach the plan. |
| Tracker is missing under the linked working folder | Copy the template from `tied-bundle/docs/agent-req-implementation-checklist.yaml` and set `request` to the REQ token. |
| Downstream dispositions still show `completed` after scope changed | Set them to `pending` and add a changelog row in the session handoff. |
| Advisory gate returns `allowed: false` | Record the diagnostics in the handoff. Do not edit gate results by hand. |
| Plan already shows `plan_phase: post-build` | Do not recommend `@build-plan`. Recommend `@close-out` only, or reopen scope explicitly. |
