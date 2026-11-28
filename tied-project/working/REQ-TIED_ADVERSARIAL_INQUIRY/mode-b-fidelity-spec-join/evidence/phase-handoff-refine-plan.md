---
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
sub_scope: mode-b-fidelity-spec-join
prompt_type: refine-plan
plan_phase: pre-implementation
handoff_from: handoff
date: "2026-11-28"
feedback_id: fb-mx0jr2s0-7jzzoy
session_handoff: evidence/session-handoff.md
---

# Phase handoff — refine-plan (Mode B fidelity spec join)

## Invoke

```
@refine-plan
```

Attach:

- `@tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-fidelity-spec-join/evidence/session-handoff.md`
- Store feedback body: `tied-project/feedback.yaml` → `fb-mx0jr2s0-7jzzoy`

## Entry criteria

- Adapter statement-tag binding shipped under [csharp-evidence-binding](../csharp-evidence-binding/).
- Client negative experiment recorded (S-05 inlining does not fix inquiry).

## Expected refine outputs

- `PLAN.md`, `test-strategy.md`, `CITDP-*.yaml`, `checklist-tracker.yaml`
- Sponsor decision: spec extraction vs structured IMPL `specification` vs value normalization