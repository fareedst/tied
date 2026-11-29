---
handoff_kind: phase_snapshot
request_token: REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST
prompt_type: refine-plan
plan_phase: pre-implementation
date: "2026-11-28"
session_handoff: evidence/session-handoff.md
linked_plan: ../PLAN.md
---

# Phase handoff — @build-plan

## Invoke

```
@build-plan
```

Attach:

- [`tied-project/working/REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST/PLAN.md`](../PLAN.md)
- [`tied-project/working/REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST/evidence/session-handoff.md`](session-handoff.md)
- [`tied-project/working/REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST/checklist-tracker.yaml`](../checklist-tracker.yaml)
- [`tied-project/working/REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST/CITDP-REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST.yaml`](../CITDP-REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST.yaml)
- [`tied-project/working/REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST/test-strategy.md`](../test-strategy.md)

Invocation remainder (optional):

```text
Full PLAN waves 0–7. Clear pre_implementation gate (risk-assessment, pseudocode gate, adversarial sub) before RED. Skill-only upstream_to_store — do not auto-wire tied_feedback_add.
```

## Build map (from PLAN §2.5)

| Wave | Slug | Outcome |
| --- | --- | --- |
| 0 | mint-tied-stack | REQ/ARCH/IMPL + semantic tokens + Kaizen doc addendum |
| 1 | impl-pseudocode | `IMPL-TIED_CLIENT_FEEDBACK_STORE_INGEST-pseudocode.md` + `pseudocode_validate` |
| 2 | red-upstream-store | `feedback-upstream-store.test.ts` + capture/skill contract RED |
| 3 | green-upstream-store | `feedback-upstream-store.ts`, capture hook, MCP `upstream_to_store`, `/feedback` skill |
| 4 | client-feedback-readme | `tied-project/client-feedback/README.md` + inbox layout |
| 5 | compile-and-test | `npx tsc -b`; targeted npm tests |
| 6 | verify-gate | `tied_validate_consistency`; advisory `verification` gate |
| 7 | close-out | Persist CITDP to `tied-project/citdp/`; traceable commit |

## Sponsor decisions (do not re-litigate)

- **`upstream_to_store`:** `/feedback` only; MCP default **false**
- **Channel:** filesystem dual-write (inbox markdown + store `feedback.yaml`); no webhooks
- **Privacy:** `operator_local` only on upstream leg
- **Local-first:** store failure must not fail local capture
- **Same-repo:** skip store ingest when client project root equals store

## Prerequisites

- Refine complete: [`refine-plan-pass1.md`](refine-plan-pass1.md)
- `pre_implementation` receipt: [`../gates/pre_implementation-2026-11-29T00-35-16-007Z.json`](../gates/pre_implementation-2026-11-29T00-35-16-007Z.json) — **re-run after tracker subs** until allowed (advisory)

## Witness / motivation

| Id | Role |
| --- | --- |
| `fb-mvnyr5n2-aaeg1j` | GF-16 — narrative upstream with no store capture |
| `fb-mx0t6xh6-7hshg3` | Manual store mirror — replace with automated ingest |

## After build-plan

1. Update [`session-handoff.md`](session-handoff.md): `plan_phase: post-build`; mark Plan execution steps; changelog `build-plan`.
2. **Do next:** `@close-out` when verification + gates allow (or sponsor-scoped follow-up).

## Do not

- Auto upstream on raw `tied_feedback_add`
- Write under `tied-bundle/` for client feedback bodies
- Backfill historical manual mirrors in this REQ (optional follow-up)