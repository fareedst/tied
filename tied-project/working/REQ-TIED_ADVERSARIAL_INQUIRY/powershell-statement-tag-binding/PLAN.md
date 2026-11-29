---
name: PowerShell statement_tag binding
overview: "Amend PARSE_POWERSHELL_TEST_EVIDENCE pushObservation so tagged call sites emit evidenceBinding statement_tag and spec order (C# parity). Consumer REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH unchanged."
linked_cursor_plan: /Users/fareed/.cursor/plans/powershell_statement_tag_binding_19ebcbf6.plan.md
source_plan_id: powershell_statement_tag_binding_19ebcbf6
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/powershell-statement-tag-binding
refine: "refine-plan pass 1"
plan_phase: close-out-incomplete
depth_tier: minimal
gate_policy: advisory
---

# PLAN — PowerShell evidence adapter: statement_tag binding

**Primary REQ:** `[REQ-TIED_ADVERSARIAL_INQUIRY]` (amend-only — no new REQ token)  
**Consumer (unchanged):** `[REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH]` · `compareDirection` in [`core.ts`](../../../../mcp-server/src/adversarial-inquiry/core.ts)  
**Upstream feedback:** `fb-mx19715g-topukx` (store) · client receipt `fb-mx19715b-249k03` · [`tied-project/client-feedback/inbox/clipboard-file-deployment/fb-mx19715g-topukx.md`](../../../client-feedback/inbox/clipboard-file-deployment/fb-mx19715g-topukx.md)  
**Client unblock:** `REQ-LARGE_PAYLOAD_FETCH` · `IMPL-FETCH_POINTER_VALIDATION`, `IMPL-FETCH_INLINE_GATE`, `IMPL-FETCH_BOUNDED_DOWNLOAD`  
**Depends on:** [`powershell-mode-b`](../powershell-mode-b/PLAN.md) (adapter + `# S-nn` resolution shipped; **H2** proves `statementId`, not `evidenceBinding`)  
**Depth:** `minimal` · **gate_policy:** `advisory`  
**Build authority:** none until `@build-plan`

Canonical Cursor plan: [powershell_statement_tag_binding_19ebcbf6.plan.md](/Users/fareed/.cursor/plans/powershell_statement_tag_binding_19ebcbf6.plan.md)

**Jev plan-skills adjunct:** skipped (single adapter function).  
**Plan process tools adjunct:** skipped.

---

## Refine pass 1 (Touchpoint 1 — RESOLVE)

### Sponsor decisions (recorded)

| Decision | Choice | Ladder |
| --- | --- | --- |
| TIED tracking | Amend `REQ-TIED_ADVERSARIAL_INQUIRY` / ARCH / IMPL only | **Costly** — methodology LEAP |
| Scope boundary | `powershell-evidence-adapter.ts` `pushObservation` only | Reversible |
| Core compare | **No change** — tag-bound branch already gated on `evidenceBinding` | Reversible |
| Binding predicate | Same as C#: `tagBound := statementIds.some(id => id !== lineLocalId)` | Reversible |
| Order | `orderFromStatementId(statementId)` when tag-bound | Reversible |
| Pester + harness | Both paths use shared `pushObservation` | Reversible |
| Kind / polarity | **Keep** existing harness classifiers (refusal → `failure`/`reject`; outcome → `behavior` or `failure`) | Reversible |
| Kind mismatch at client | Expect **informational** `tag_bound_semantic` where spec kind is `behavior` and refusal obs is `failure` (Option C shipped) — not adapter scope | Reversible |
| Client integrated smoke | Out of store v1; witness after store ship | **Costly** (client) |

### Canonical vocabulary (RECORD)

| Preferred term | Meaning |
| --- | --- |
| **PowerShell tag-bound observation** | Harness/Pester observation whose `statementId` came from `# S-nn` on the call line and carries `evidenceBinding: statement_tag` |
| **Tag resolution without binding** | Pre-slice behavior: `resolveStatementIdsForObservation` sets `statementId` but strict compare still runs |

See [`tied-project/vocab/fidelity-research.md`](../../../vocab/fidelity-research.md) (PowerShell Mode B row; tag-bound rows).

### Problem (current)

- [`pushObservation`](../../../../mcp-server/src/adversarial-inquiry/powershell-evidence-adapter.ts) sets `statementId` from tags but omits `evidenceBinding` and uses emission-index `order`.
- Direction A hits strict branch: value prose mismatch + order mismatch reliability findings for every tagged case on client installer tests.

### Desired (summary)

| Slice | Deliverable |
| --- | --- |
| 0 | RED **PS-T1..PS-T5** per [test-strategy.md](test-strategy.md) |
| 1 | GREEN `pushObservation`: `orderFromStatementId` + `evidenceBinding: "statement_tag"` when `tagBound` |
| 2 | LEAP: `PARSE_POWERSHELL_TEST_EVIDENCE` pseudo-code POST; ARCH/IMPL amendment note; adoption.md one-liner |
| 3 | `lint_yaml` + `tied_validate_consistency` |
| 4 | Client Mode B re-run (clipboard-file-deployment) — sponsor / client repo |

### Build sequence (`@build-plan`)

1. Unit RED/GREEN on adapter (+ optional orchestrator PS-T5).
2. IMPL pseudo-code step 5–6 LEAP (reference `[REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH]`).
3. YAML/doc touch (minimal).
4. Validation gates.

Detail: [test-strategy.md](test-strategy.md) · CITDP: [CITDP-PowerShell-Statement-Tag-Binding.yaml](CITDP-PowerShell-Statement-Tag-Binding.yaml)

### Dependencies

- Store: `powershell-mode-b` slices 0–5 complete.
- Store: `mode-b-fidelity-tag-kind-class` + `mode-b-tag-bound-kind-informational` (core tag-bound semantics).

### Risks

| Risk | Mitigation |
| --- | --- |
| Untagged regression | PS-T2 strict path unchanged |
| Pester inherit tags without call-line tag | No `evidenceBinding` when `statementId === lineLocalId` |
| Client still UNRESOLVED for completeness | Separate client spec LEAP; not this slice |

---

## Handoff

- **`plan_phase`:** `pre-implementation`
- **Do next:** `@build-plan` on this folder
- **Paths:** `PLAN.md` · `checklist-tracker.yaml` · `test-strategy.md` · `evidence/session-handoff.md`