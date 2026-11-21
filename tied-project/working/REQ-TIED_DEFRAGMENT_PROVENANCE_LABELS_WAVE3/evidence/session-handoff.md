# Session handoff — REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3

**handoff_kind:** build-plan  
**request_token:** REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3  
**prompt_type:** build-plan  
**date:** 2026-11-21  
**plan_phase:** `post-build`

---

## Plan spine

| Field | Value |
| --- | --- |
| **PLAN** | [../PLAN.md](../PLAN.md) |
| **program_phase** | `build-plan-complete` |
| **Slices delivered** | A–G; H matrix **OutOfScope** v1 |
| **Linked cursor plan** | [defragment_provenance_labels_wave3_c27a7984.plan.md](../../../../.cursor/plans/defragment_provenance_labels_wave3_c27a7984.plan.md) |
| **Source comparison** | [defragment-genai-safety-whole-endeavor-vs-tied-agent-management.md](../../../../docs/comparisons/defragment-genai-safety-whole-endeavor-vs-tied-agent-management.md) |

---

## Authoritative refs

| Artifact | Path |
| --- | --- |
| Tracker | [../checklist-tracker.yaml](../checklist-tracker.yaml) |
| CITDP (draft) | [../CITDP-REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3.yaml](../CITDP-REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3.yaml) |
| Test strategy | [../test-strategy.md](../test-strategy.md) |
| IMPL sidecar (working + promoted) | [../IMPL-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3-pseudocode.md](../IMPL-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3-pseudocode.md) · `tied-project/implementation-decisions/IMPL-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3-pseudocode.md` |
| Gate note | [refine-pass1-gate-note.md](refine-pass1-gate-note.md) |
| Outreach DOC | [DOC-DEFRAGMENT-GENAI-SAFETY-COMPARISON](../../DOC-DEFRAGMENT-GENAI-SAFETY-COMPARISON/PLAN-refine-pass1.md) |

---

## Locked scope (refine pass 1)

| Slice | Disposition |
| --- | --- |
| A–G | In scope (doc compose + contract test + minimal vocab) |
| D2 (OGS pair-read) | In scope (reversible) |
| H — matrix §2 row | **OutOfScope** v1 |
| external-service-comparison SKILL | **Defer** v1 |
| MCP runtime label injection | **OutOfScope** |
| RGEM / HolisticMeta install | **Rejected** |

---

## Plan execution steps

1. `@build-plan` — RED `tools/bootstrap/lib/defragment-provenance-labels-compose-doc.test.mjs`.
2. Slice A — `tied-bundle/docs/defragment-provenance-labels-compose.md`.
3. Slice B — client-development-index Quick reads row.
4. Slice C — `provenance-labels-operator-checklist.md`.
5. Slices D, D2, E — comparison reciprocals, OGS pair-read, citdp-policy pointer.
6. Slice F — promote IMPL sidecar; GREEN contract test; `tied_validate_consistency`.
7. Slice G — quality-assurance vocab terms.
8. Persist CITDP to `tied-project/citdp/`; verification gate; optional `@close-out`.

---

## Verification

- `node --test tools/bootstrap/lib/defragment-provenance-labels-compose-doc.test.mjs` — **8/8 pass**
- [verification-evidence-manifest.v1.json](verification-evidence-manifest.v1.json)

## Do next

**`@close-out`** when sponsor wants a traceable commit.