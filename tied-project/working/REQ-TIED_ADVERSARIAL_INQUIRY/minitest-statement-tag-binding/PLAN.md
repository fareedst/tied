---
name: Minitest statement_tag binding
overview: "Amend PARSE_MINITEST_ASSERTIONS so tag-resolved Ruby assertions emit evidenceBinding statement_tag and spec order (C#/PowerShell parity). Consumer REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH unchanged."
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/minitest-statement-tag-binding
refine: "refine-plan pass 1"
plan_phase: close-out-incomplete
depth_tier: minimal
gate_policy: advisory
leap_proposal_id: lp-2026-11-29T23-41-48-889Z-0019f1b65e86
upstream_ring: PLAN-CLIPBOARD-MB-LEAP-RING
---

# PLAN — Minitest evidence adapter: statement_tag binding

**Primary REQ:** `[REQ-TIED_ADVERSARIAL_INQUIRY]` (amend-only — no new REQ token)  
**Consumer (unchanged):** `[REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH]` · `compareDirection` in [`core.ts`](../../../../mcp-server/src/adversarial-inquiry/core.ts)  
**Store feedback:** `fb-mx2h18yc-c911cx` · client receipt `fb-mx2h18y6-msqis6` · [`tied-project/client-feedback/inbox/clipboard-file-deployment/fb-mx2h18yc-c911cx.md`](../../../client-feedback/inbox/clipboard-file-deployment/fb-mx2h18yc-c911cx.md)  
**LEAP proposal:** `lp-2026-11-29T23-41-48-889Z-0019f1b65e86` (approved — ring P0)  
**Client unblock:** `REQ-LARGE_PAYLOAD_FETCH` Mode B on `tests/test-fetch-publisher.rb`, `tests/test-fetch-server.rb` (`IMPL-FETCH_SIGNED_SERVER` witness)  
**Parity reference:** [`csharp-evidence-adapter.ts`](../../../../mcp-server/src/adversarial-inquiry/csharp-evidence-adapter.ts) · [`powershell-statement-tag-binding`](../powershell-statement-tag-binding/PLAN.md) (shipped)  
**Depth:** `minimal` · **gate_policy:** `advisory`  
**Build authority:** build-plan complete (2026-11-29); commit deferred

**Jev plan-skills adjunct:** skipped (inline observation loop).  
**Plan process tools adjunct:** skipped.

---

## Refine pass 1 (Touchpoint 1 — RESOLVE)

### Sponsor decisions (recorded)

| Decision | Choice | Ladder |
| --- | --- | --- |
| TIED tracking | Amend `REQ-TIED_ADVERSARIAL_INQUIRY` / ARCH / IMPL only | **Costly** — methodology LEAP |
| Scope boundary | `minitest-adapter.ts` observation emission only | Reversible |
| Core compare | **No change** — tag-bound branch already gated on `evidenceBinding` | Reversible |
| Binding predicate | Same as C# / PowerShell: `tagBound := statementIds.some(id => id !== lineLocalId)` | Reversible |
| Order | `orderFromStatementId(statementId)` when tag-bound; else emission index | Reversible |
| Existing R1 test | Extends **H2/R1** (proves `statementId`, not `evidenceBinding`) | Reversible |
| Go adapter gap | Same omission in `go-evidence-adapter.ts` — **defer** separate slice (audit note only) | Reversible |
| Client integrated smoke | Out of store v1; sponsor / client repo after store ship | **Costly** (client) |

### Canonical vocabulary (RECORD)

| Preferred term | Meaning |
| --- | --- |
| **Minitest tag-bound observation** | Ruby assertion whose `statementId` came from trailing `# S-nn` and carries `evidenceBinding: statement_tag` |
| **Tag resolution without binding** | Current behavior: `resolveStatementIdsForObservation` sets `statementId` but strict compare still runs |

See [`tied-project/vocab/fidelity-research.md`](../../../vocab/fidelity-research.md) (Minitest Mode B row).

### Problem (current)

- [`parseMinitestAssertions`](../../../../mcp-server/src/adversarial-inquiry/minitest-adapter.ts) resolves `# S-nn` to `statementId` (test **R1**) but sets `order: observations.length + 1` and omits `evidenceBinding`.
- Direction A hits strict branch: reliability findings "Evidence does not match the specified statement" and "Evidence order differs from the specified order" on tagged `assert_equal` lines (witness `minitest-104-assert_equal@S-17`).

### Desired (summary)

| Slice | Deliverable |
| --- | --- |
| 0 | RED **MT-T1..MT-T5** per [test-strategy.md](test-strategy.md) |
| 1 | GREEN: import `orderFromStatementId`; `tagBound`; `evidenceBinding: "statement_tag"` + spec `order` when tag-bound |
| 2 | LEAP: `PARSE_MINITEST_ASSERTIONS` pseudo-code POST; ARCH/IMPL amendment note; `adoption.md` one-liner |
| 3 | `lint_yaml` + `tied_validate_consistency` |
| 4 | Client Mode B re-run (`clipboard-file-deployment`) — sponsor / client repo |

### Build sequence (`@build-plan`)

1. Unit RED/GREEN on `minitest-adapter.test.ts` (extend R1 → MT-T1..MT-T3).
2. Optional MT-T4 `classifyFidelity` excerpt; MT-T5 orchestrator if fixture exists.
3. IMPL pseudo-code LEAP (reference `[REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH]`).
4. YAML/doc touch (minimal).
5. Validation gates; **`tied_leap_proposal_mark_applied`** only after countermeasure ships.

Detail: [test-strategy.md](test-strategy.md) · CITDP: [CITDP-Minitest-Statement-Tag-Binding.yaml](CITDP-Minitest-Statement-Tag-Binding.yaml)

### Dependencies

- Store: `mode-b-fidelity-tag-kind-class` + tag-bound core semantics (consumer REQ).
- Store: Minitest tag resolution + location fixes (R1, T-MINITEST-LOC-*) already green.

### Risks

| Risk | Mitigation |
| --- | --- |
| Untagged regression | MT-T2 strict path unchanged |
| Double `.rb` location | T-MINITEST-LOC-* remain green |
| Client still UNRESOLVED for completeness | Separate client spec LEAP; not this slice |

---

## Handoff

- **`plan_phase`:** `close-out-incomplete`
- **Do next:** `@close-out` or sponsor traceable commit ([`evidence/proposed-commit-message.txt`](evidence/proposed-commit-message.txt))
- **Paths:** `PLAN.md` · `checklist-tracker.yaml` · `test-strategy.md` · `evidence/session-handoff.md`