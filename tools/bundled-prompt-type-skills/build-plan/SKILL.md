---
name: build-plan
description: "Executes a refined TIED linked plan with guiding vocab, CITDP build Plan, and Implement gates—no Refine section. Produces implementation changes, a RED-then-GREEN test trail, and a verification gate receipt for the linked REQ. Use when the caller names build-plan, executes an approved linked plan, or implements from a completed plan document. Do not use for refine-plan (improve the linked plan first), add-feature (new feature from scratch), or non-tied-plan."
disable-model-invocation: true
---

# build-plan

Explicit invocation only (`@build-plan` or `prompt-type: build-plan`).

This skill is the workflow source of truth for client prompt-type invocation.
`tied-install.sh` installs it under `.cursor/skills/build-plan/`. Task wrappers under
`.cursor/agents/` remain TIED-source development artifacts only.
[REQ-PROMPT_TYPE_GLOBAL_SKILLS] [ARCH-PROMPT_TYPE_GLOBAL_SKILLS]
[IMPL-PROMPT_TYPE_GLOBAL_SKILLS] [REQ-PROMPT_TYPE_SKILL_EXECUTION_MODE]

## Execution mode

**skill execution mode:** agent

See [prompt-execution-mode.md](../prompt-shared/prompt-execution-mode.md).

## Inputs

- **Optional prompt envelope:** `prompt-type: build-plan`, `git-condition:` (informational)
- **Linked plan:** the attached or in-message approved plan to execute. Required.
- **Invocation remainder:** optional constraints; do not invent a plan from remainder alone.

## TIED applicability

Full TIED execute — [tied-boundary.md](../prompt-shared/tied-boundary.md). **Omits Refine.**

## Procedure

**Preflight:** Read linked `evidence/session-handoff.md`; apply [plan-build-sequence-guard.md](../prompt-shared/plan-build-sequence-guard.md) before **Implement**. On violation emit `DIAGNOSTIC: PLAN_BUILD_SEQUENCE_VIOLATION` and stop (no silent idempotent pass when `plan_phase: pre-implementation` disagrees with disk/product state).

Execute the linked plan in this order:

1. **Guiding vocab** — [guiding-vocab.md](../prompt-shared/guiding-vocab.md)
   Verify: the matched glossary was preloaded and any new terms were recorded.
2. **Optional Jev plan-skills adjunct** (after PRELOAD, before Plan) — [jev-plan-skills-adjunct.md](../prompt-shared/jev-plan-skills-adjunct.md)
   Check: the adjunct is either applied or skipped with a one-line note in the handoff.
3. **Optional plan process tools adjunct** (DAE + BBCE, after PRELOAD) — [plan-process-tools-adjunct.md](../prompt-shared/plan-process-tools-adjunct.md)
   Check: the adjunct is either applied or skipped with a one-line note in the handoff.
4. **Plan** — [tied-plan-citdp-build.md](../prompt-shared/tied-plan-citdp-build.md) (enrollment advisory: [methodology-surface-enrollment-advisory.md](../prompt-shared/methodology-surface-enrollment-advisory.md))
   Verify: `tied_checklist_gate_validate` with `phase: pre_implementation` returns `allowed: true` before any RED test is written.
5. **Implement** — [tied-implement.md](../prompt-shared/tied-implement.md)
   Verify: RED tests fail for the expected reason, GREEN tests pass, and `tied_verify` is run with the validated verification gate result.

**Composition path naming:** When **`composition-integration`** is in tracker scope, read [tied-composition-test-naming-adjunct.md](../prompt-shared/tied-composition-test-naming-adjunct.md) before RED composition tests; list path-declared files in handoff **`composition_path_declared`**.

**WF trial four-phase batch:** at handoff, follow [wf-trial-build-plan-handoff.md](../prompt-shared/wf-trial-build-plan-handoff.md) ([REQ-WF_TRIAL_FOUR_PHASE_HARDENING]).

### W6d build-plan triage hook (optional)

After `tied_checklist_gate_validate` with `phase: pre_implementation` returns and **before** RED tests, the operator may call **`tied_jev_adversarial_triage_pilot`** with explicit labeled cases (inline JSON or `cases_path` under `working/{token}/…`), valid `request_token`, `pre_implementation_gate_passed: true`, and optional `record_evidence`. Observation only — never a substitute for `sub-adversarial-inquiry-pass` or integrated inquiry activation. Do not invoke triage before the pre_implementation gate.

Select `profile_depth` (`minimal`, `integrated`, or `strict_candidate`) and
gate policy before depth-dependent inquiry. The linked Tracker and CITDP are
inputs to every gate; do not substitute caller assertions for their evidence.

If neither a linked plan nor an in-message plan is present, stop.

## Gates

- Before any **completion** or close-out claim, **CALL `sub-close-out-evidence-sync`**
  (sync dispositions, collect manifest, reconcile with `include_process_grade`,
  rebuild/validate envelope). Gate-only handoffs are **incomplete** at integrated
  depth — see [completion-signals-handoff.md](../prompt-shared/completion-signals-handoff.md).
  **Required flags:** `--envelope-blocking --sync-dispositions --reconcile` on
  `tools/bootstrap/templates/run-close-out-gates.mjs` at verification-gate and close-out.
- Before implementation, call `tied_checklist_gate_validate` with
  `phase: pre_implementation`. Do not start code until it allows progression.
- At verification, call the same validator with `phase: verification` and pass
  its validated result to `tied_verify`. When `depth_tier` is `integrated` or
  `strict_candidate`, supply identity-bound activation evidence (prefer
  `tied_checklist_activation_collect` when phase artifact dirs exist).
- Before parent handoff, when `depth_tier` is `integrated` or
  `strict_candidate`, require verification gate `allowed: true` and document
  that close_out must call `tied_checklist_gate_validate` with activation (or
  a valid close-out inquiry waiver). If the gate returns `allowed: false`,
  label the work **incomplete** — do not claim success.
- Missing, malformed, stale, or unjustified process evidence blocks progression.

## Outputs

Implementation per Tracker; CITDP record after behavior changes; verification gate.
When `evidence/session-handoff.md` exists, revise **Plan execution steps** dispositions and changelog ([prompt-skill-disk-handoff.md](../prompt-shared/prompt-skill-disk-handoff.md)).
Parent handoff must include the three completion signals (machine / process /
ledger) per completion-signals-handoff.md. Label close-out **deferred** when
only the verification gate has run. Chat lists paths only.

## Forbidden

`pbpaste`/`pbcopy`, automatic git, unapproved repo inspection, Refine section.

## Error recovery

| Failure | Fix |
| --- | --- |
| `DIAGNOSTIC: PLAN_BUILD_SEQUENCE_VIOLATION` in preflight | Stop. Fix `plan_phase` in the handoff or re-run `@refine-plan`. Do not continue to Implement. |
| `tied_checklist_gate_validate` (`pre_implementation`) returns `allowed: false` | Fix the listed diagnostics in the tracker or CITDP. Do not write RED tests until the gate allows. |
| REQ, ARCH, or IMPL token missing from the TIED indexes | Author the record through TIED MCP (`tied_config_get_base_path` first). Do not hand-edit project YAML. |
| `tied_validate_consistency` reports a missing detail record | Recreate the detail file with `yaml_detail_create` using the inner record object, then re-validate. |
| Verification gate returns `allowed: false` | Label the work incomplete. Do not claim success or close out. |
