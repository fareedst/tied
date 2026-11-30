---
name: Mode B fidelity spec id join
overview: "Amend REQ-TIED_ADVERSARIAL_INQUIRY spec-from-pseudo parser: S-nn id join (v1 shipped) plus ring P1 tagged-sidecar completeness—no statement-N obligations when sidecar contains S-nn tokens."
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-fidelity-spec-join
refine: "refine-plan pass 2 (ring P1)"
plan_phase: pre-implementation
depth_tier: integrated
gate_policy: advisory
feedback_id: fb-mx0jr2s0-7jzzoy
ring_feedback_id: fb-mx2h1asq-p4d5kx
leap_proposal_id: lp-2026-11-29T23-41-50-394Z-fc5ab09f8814
upstream_ring: PLAN-CLIPBOARD-MB-LEAP-RING
depends_on_slice: minitest-statement-tag-binding
---

# PLAN — Mode B fidelity / specification id join (amendment)

**Primary REQ:** `[REQ-TIED_ADVERSARIAL_INQUIRY]` (amend-only)  
**Ring P1 feedback:** `fb-mx2h1asq-p4d5kx` · client `fb-mx2h1asm-kngvsn` · LEAP `lp-2026-11-29T23-41-50-394Z-fc5ab09f8814` · [`inbox witness`](../../../client-feedback/inbox/clipboard-file-deployment/fb-mx2h1asq-p4d5kx.md)  
**Prior feedback (v1):** `fb-mx0jr2s0-7jzzoy` — id join shipped 2026-11-28 ([`build-plan-evidence.md`](evidence/build-plan-evidence.md))  
**Predecessor:** adapter tag binding (C# / PowerShell / Minitest `statement_tag`)  
**Client witness:** pointer validation r3 · `RELIABLE_INCOMPLETE` with `S-01`..`S-12` satisfied and orphan `statement-1`..`statement-6` completeness  
**Depth:** `integrated` · **gate_policy:** `advisory`  
**Build authority:** none until `@build-plan` (pass 2)

**Jev plan-skills adjunct:** skipped.  
**Plan process tools adjunct:** skipped.

---

## Refine pass 2 — ring P1 (Touchpoint 1 — RESOLVE)

### Sponsor decisions (recorded)

| Decision | Choice | Ladder |
| --- | --- | --- |
| Problem class | **Double obligation** — tagged `S-nn` covered + legacy `statement-N` from untagged pseudo lines | Reversible |
| Tagged sidecar mode | When pseudo body contains **≥1** `S-nn`, **do not emit** `statement-{n}` for untagged lines (prose/structure only) | **Costly** — amends J2/J4 v1 tests |
| Untagged-only sidecar | Unchanged **J6** — no `S-nn` anywhere → `statement-1`..`n` | Reversible |
| Structured IMPL `specification[]` | **Keep precedence** in `extractSpecification` | Reversible |
| `compareDirection` | **No value relaxation** | Reversible |
| Ring scope | Extend existing slice; **no new REQ** | **Costly** (methodology) |
| Auto-map `statement-N` → `S-N` | **Reject** | Reversible |

### Canonical vocabulary (RECORD)

| Preferred term | Meaning |
| --- | --- |
| **Tagged sidecar completeness** | When essence pseudo-code contains any `S-nn`, completeness obligations are **only** those ids—not parallel `statement-{n}` rows |
| **Hybrid spec emission (superseded v1)** | Per-line mix of `statement-N` + `S-nn` in one sidecar — **not** sponsor expectation after P1 |

See [`tied-project/vocab/fidelity-research.md`](../../../vocab/fidelity-research.md) (Mode B fidelity spec join row).

### Problem (current — post v1 join)

- `parseSpecificationFromPseudocode` emits **both** `S-nn` (tagged lines) and `statement-{n}` (untagged lines) in the same sidecar.
- Client pointer validation: all tagged evidence satisfied, verdict still **incomplete** for `statement-1`..`statement-6`.
- Operators read this as two parallel spec namespaces.

### Desired (pass 2 summary)

| Slice | Deliverable |
| --- | --- |
| 0 | RED **J7** + amend **J2/J4** expectations per [test-strategy.md](test-strategy.md) |
| 1 | GREEN two-phase parse: detect any `S-nn` in body → **tagged sidecar mode** → skip untagged `statement-{n}` emission |
| 2 | **K4** mixed sidecar fixture (6 untagged + 12 tagged prose) → zero completeness on `statement-*` |
| 3 | Adoption doc: tagged sidecar completeness policy + operator diagnostic |
| 4 | Client smoke pointer validation r3 — record in `client-smoke-evidence.md` |

v1 slices (parser module, orchestrator, core string path) **remain**; pass 2 is a **behavior amendment** in `specification-from-pseudocode.ts` only (+ tests/docs).

### Dependencies

- P0 minitest `statement_tag` shipped (`7c373eb9`) — adapter id join stable across languages.
- v1 spec join (`specification-from-pseudocode.ts`) on disk.

### Risks

| Risk | Mitigation |
| --- | --- |
| Untagged-only regressions | J6 unchanged |
| Operators relied on hybrid J2 | Document breaking change in adoption + CHANGELOG |
| Pointer IMPL without tags | Still `statement-N` mode |

---

## Refine pass 1 (archive — v1 id join)

<details>
<summary>Pass 1 decisions and slices (shipped 2026-11-28)</summary>

See git history and [build-plan-evidence.md](evidence/build-plan-evidence.md). Core: shared `parseSpecificationFromPseudocode`, orchestrator `extractSpecification`, `core.ts` string path, K1 single-line tagged case.

</details>

---

## Architecture (pass 2 delta)

```mermaid
flowchart LR
  pseudo[Pseudo sidecar text]
  scan[Any S-nn in body?]
  tagged[Tagged sidecar mode: S-nn rows only]
  legacy[Legacy mode: statement-N per untagged line]
  pseudo --> scan
  scan -->|yes| tagged
  scan -->|no| legacy
```

---

## Handoff

- **`plan_phase`:** `pre-implementation` (pass 2)
- **Do next:** `@build-plan` on this folder
- **Paths:** `PLAN.md` · `checklist-tracker.yaml` · `test-strategy.md` · `evidence/session-handoff.md`