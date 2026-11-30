# Handoff — start `@build-plan` (mode-b-fidelity-spec-join pass 2)

**handoff_kind:** phase_snapshot  
**date:** 2026-11-29  
**request_token:** REQ-TIED_ADVERSARIAL_INQUIRY  
**sub_scope:** mode-b-fidelity-spec-join  
**prompt_type:** refine-plan → build-plan  
**plan_phase:** pre-implementation  
**ring:** PLAN-CLIPBOARD-MB-LEAP-RING **P1**

---

## Invocation (new session)

```text
@build-plan on tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-fidelity-spec-join/
```

**Attach:**

- [`../PLAN.md`](../PLAN.md)
- [`../checklist-tracker.yaml`](../checklist-tracker.yaml)
- [`../CITDP-Mode-B-Fidelity-Spec-Join.yaml`](../CITDP-Mode-B-Fidelity-Spec-Join.yaml)
- [`../test-strategy.md`](../test-strategy.md)
- [`../../../client-feedback/inbox/clipboard-file-deployment/fb-mx2h1asq-p4d5kx.md`](../../../client-feedback/inbox/clipboard-file-deployment/fb-mx2h1asq-p4d5kx.md)

**Rolling log:** [session-handoff.md](./session-handoff.md)

---

## Build slices (pass 2)

| Slice | Deliverable |
| --- | --- |
| 0 | RED **J7**; amend **J2**, **J4** expectations (tests fail on current parser) |
| 1 | GREEN `specification-from-pseudocode.ts` — **tagged sidecar mode**: pre-scan body for any `S-nn`; if present, skip `statement-{n}` on untagged lines |
| 2 | RED/GREEN **K4** in `core.test.ts` — mixed sidecar → no `statement-*` completeness |
| 3 | IMPL pseudo-code + `docs/adversarial-inquiry-adoption.md` tagged-sidecar subsection |
| 4 | `npm test` + `npx tsc -b`; optional client smoke note in `client-smoke-evidence.md` |

**v1 already on disk:** `specification-from-pseudocode.ts`, orchestrator/core wiring ([`build-plan-evidence.md`](./build-plan-evidence.md)).

---

## Witness & LEAP

| Layer | Id |
| --- | --- |
| Store feedback | `fb-mx2h1asq-p4d5kx` |
| Client receipt | `fb-mx2h1asm-kngvsn` |
| LEAP (approved) | `lp-2026-11-29T23-41-50-394Z-fc5ab09f8814` |
| Inbox | `tied-project/client-feedback/inbox/clipboard-file-deployment/fb-mx2h1asq-p4d5kx.md` |

**Do not** `mark_applied` until countermeasure ships.

---

## Implementation hint (one pass)

```typescript
// After line split, if extractStatementTagIds(entireBody) non-empty → taggedSidecarMode
// In loop: if taggedSidecarMode && tagIds.length === 0 → continue (no statement-N)
```

Reuse `extractStatementTagIds` from `statement-tag-binding.ts` (same as line tags).

---

## TIED base

`/Users/fareed/Documents/dev/chatgpt/stdd/tied-project`

**Depth:** `integrated` · **gate_policy:** `advisory`  
Pre-implementation gate may show `allowed: false` (activation pairing); record diagnostics; do not edit gate by hand.

---

## Dependencies

| Slice | Status |
| --- | --- |
| P0 minitest `statement_tag` | Shipped **`7c373eb9`** |
| v1 spec id join | Shipped 2026-11-28 |

---

## Constraints

- **No** `compareDirection` value relaxation.
- **No** new REQ token.
- **J6** untagged-only sidecars unchanged.
- Parent REQ unified envelope may block machine `@close-out`; scoped commit ok after build (like P0).

---

## Verification commands

```bash
cd mcp-server && npm test -- src/adversarial-inquiry/specification-from-pseudocode.test.ts src/adversarial-inquiry/core.test.ts
cd mcp-server && npx tsc -b
```