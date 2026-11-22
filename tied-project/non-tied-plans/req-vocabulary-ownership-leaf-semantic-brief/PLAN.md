# Plan: REQ-TIED_VOCABULARY_OWNERSHIP leaf semantic brief

**Slug:** `req-vocabulary-ownership-leaf-semantic-brief`  
**plan_phase:** `post-build`  
**Track:** `@non-tied-refine` (this revision) → `@non-tied-build` → optional `@non-tied-close`  
**Linked Cursor plan:** [vocab_ownership_diagram_brief_d75a6cfe.plan.md](file:///Users/fareed/.cursor/plans/vocab_ownership_diagram_brief_d75a6cfe.plan.md)  
**Pattern parent:** [semantic-brief-single-leaf-trace-tree-test-lanes.md](../diagram-design-req-leaf-semantic-brief/semantic-brief-single-leaf-trace-tree-test-lanes.md)  
**Leaf token:** **`REQ-TIED_VOCABULARY_OWNERSHIP`** (**Implemented** — **TIED-existing** index)

---

## Scope

Doc-only **second application** of operator pattern **`SingleLeaf_TraceTree_VerificationLanes`**: one **Implemented** REQ leaf with embedded **in-repo Mermaid** (no external diagram skill install). **Not** minting REQ/ARCH/IMPL, **not** YAML mutations, **not** vendor SKILL paste.

| In scope | Out of scope |
| --- | --- |
| `semantic-brief-REQ-TIED_VOCABULARY_OWNERSHIP.md` + plan artifacts | `npx skills add`, committed HTML/SVG hosts |
| Embedded Mermaid as committed “example diagram” | Project REQ/ARCH/IMPL YAML or pseudo-code body edits |
| Read-only traceability from existing indexes | `tied_verify` with update; new REQ mint |
| Cross-link note in parent brief §7 (optional) | Diagram Design comparison Phase 1 edit (**Defer**) |

---

## Source of truth (read-only)

| Layer | Path / token |
| --- | --- |
| REQ | [REQ-TIED_VOCABULARY_OWNERSHIP.yaml](../../requirements/REQ-TIED_VOCABULARY_OWNERSHIP.yaml) — four satisfaction criteria |
| ARCH | [ARCH-TIED_VOCABULARY_LAYERS.yaml](../../architecture-decisions/ARCH-TIED_VOCABULARY_LAYERS.yaml) — `tied-bundle/vocab/` vs `tied-project/vocab/` + handoffs |
| IMPL | [IMPL-TIED_VOCABULARY_REFRESH-pseudocode.md](../../implementation-decisions/IMPL-TIED_VOCABULARY_REFRESH-pseudocode.md) — procedure **titles only**: `REFRESH_METHODOLOGY_VOCABULARY`, `ENSURE_CLIENT_VOCABULARY_HANDOFFS`, `REFRESH_VOCABULARY`, `MIGRATE_LEGACY_VOCABULARY` |
| Tests | `mcp-server/src/e2e/bootstrap-and-load.test.ts`, `scripts/migrate_vocab_ownership_test.rb`, `scripts/validate_vocab_index_test.rb` |
| Close-out context | [tied-project/working/REQ-TIED_VOCABULARY_OWNERSHIP/](../../working/REQ-TIED_VOCABULARY_OWNERSHIP/) — footnote paths only |

---

## Refine outcomes (Touchpoint 1 — RESOLVE)

**PRELOAD (read-only):** [vocabulary-layer-tied-leap-citdp.md](../../../tied-bundle/docs/vocabulary-layer-tied-leap-citdp.md), [routing.md](../../vocab/routing.md), parent [semantic-brief-single-leaf-trace-tree-test-lanes.md](../diagram-design-req-leaf-semantic-brief/semantic-brief-single-leaf-trace-tree-test-lanes.md). **No vocab RECORD** on this non-tied refine pass.

| Term | Resolved meaning |
| --- | --- |
| **SingleLeaf_TraceTree_VerificationLanes** | Same operator pattern as parent brief; this slug applies it to **REQ-TIED_VOCABULARY_OWNERSHIP** |
| **Leaf** | One **Implemented** `[REQ-*]` with linked ARCH + IMPL refresh decision — not whole methodology |
| **Ownership surfaces** | Methodology snapshot `tied-bundle/vocab/`; client glossaries `tied-project/vocab/`; handoffs `routing.md` + `domain-references.md` |
| **Proof boundary** | Mermaid figure ≠ `tied_validate_consistency`; REQ status **Implemented** is not re-litigated in prose |
| **Diagram medium** | Committed **Mermaid** in brief only; external editorial skill **Forbidden** on this slug |

**Recorded depth:** `depth_tier: minimal`, `gate_policy: advisory`, `profile_depth: not_measured`, `change_class: doc_only`.

**Gate:** Tree/lane tables confirmed against REQ `traceability`; Mermaid node-ID rules locked; handoff to `@non-tied-build` — **clear**.

### Costly choices (accepted)

| Choice | Ladder | Decision |
| --- | --- | --- |
| Back-link parent brief §7 “Map to REQ leaf” | Reversible | **Defer** unless sponsor wants one PR |
| Promote brief to `tied-bundle/docs/` | Costly | **Defer** — stay under `non-tied-plans/` |
| Vocab RECORD for pattern reuse | Reversible | **Defer** — cite parent brief only |

---

## Satisfaction criteria → brief labels

| REQ criterion (summary) | Tree / lane anchor |
| --- | --- |
| Fresh bootstrap: methodology under `tied-bundle/vocab/`, handoffs under `tied-project/vocab/` | `child_paths`, `child_impl_handoffs`; **CompositionIntegration** lane |
| Migration: report-first; exact-only moves | `child_impl_migrate`; **Unit** lane (`migrate_vocab_ownership_test.rb`) |
| Refresh: replace methodology; preserve client + routing/catalog | `child_impl_methodology`, `child_impl_refresh`; **Unit** lane (`validate_vocab_index_test.rb`) |
| Routing/catalog identify ownership and resolve files | `child_arch`, `child_paths`; **VerifyConsistency** cites index authority |

---

## Tree inventory (≤7 nodes — build into brief)

| Node ID | Token / artifact | One-line role |
| --- | --- | --- |
| `req_root` | `REQ-TIED_VOCABULARY_OWNERSHIP` | Separate methodology vs client vocabulary ownership |
| `child_arch` | `ARCH-TIED_VOCABULARY_LAYERS` | Two trees + discovery handoff decision |
| `child_impl_refresh` | `REFRESH_VOCABULARY` | Orchestrator procedure (titles only on figure) |
| `child_impl_methodology` | `REFRESH_METHODOLOGY_VOCABULARY` | Snapshot replace + stale prune |
| `child_impl_handoffs` | `ENSURE_CLIENT_VOCABULARY_HANDOFFS` | `routing.md` / `domain-references.md` create-if-missing |
| `child_impl_migrate` | `MIGRATE_LEGACY_VOCABULARY` | Report-first; exact-only methodology moves |
| `child_paths` | `tied-bundle/vocab/` \| `tied-project/vocab/` | Ownership path surfaces |

---

## Verification lanes (Implemented REQ)

| Lane | Evidence |
| --- | --- |
| **Unit** | `scripts/migrate_vocab_ownership_test.rb`, `scripts/validate_vocab_index_test.rb` |
| **CompositionIntegration** | `mcp-server/src/e2e/bootstrap-and-load.test.ts` |
| **VerifyConsistency** | Brief cites **`tied_validate_consistency`** as authority; figure does **not** replace index proof |
| **CloseOutReceipts** | Optional footnote to `tied-project/working/REQ-TIED_VOCABULARY_OWNERSHIP/evidence/` — illustration only |

---

## Example figure (Mermaid — build into brief)

Add brief section **§ Example figure (Mermaid)** with:

1. **Layer stack:** `MethodologyBundle` → `tied-bundle/vocab/`; `ClientProject` → `tied-project/vocab/`; `Handoffs` → `routing.md` + `domain-references.md`.
2. **Orchestration flow (optional second chart or merged):** `REFRESH_VOCABULARY` → methodology refresh → handoffs ensure.

**Caption:** *Illustration only — see REQ/ARCH/IMPL YAML and tests for proof.*

**Mermaid rules:** no spaces in node IDs; do not use `end` as an ID; labels in brief tables are authoritative over draft plan fence.

Draft seed (finalize at build):

```mermaid
flowchart TB
  subgraph reqLeaf [REQ_TIED_VOCABULARY_OWNERSHIP]
    REQ[REQ separate ownership]
    ARCH[ARCH two vocab trees]
    IMPL[IMPL refresh and migrate]
  end
  subgraph paths [Ownership paths]
    Bundle["tied-bundle/vocab"]
    Project["tied-project/vocab"]
    Handoffs["routing and domain-references"]
  end
  REQ --> ARCH
  ARCH --> Bundle
  ARCH --> Project
  ARCH --> Handoffs
  IMPL --> Bundle
  IMPL --> Handoffs
```

Reference for **V** vs **R+A+I** literacy (compose, do not duplicate full stack): [vocabulary-layer-tied-leap-citdp.md](../../../tied-bundle/docs/vocabulary-layer-tied-leap-citdp.md).

---

## Refine locks

| Topic | Decision |
| --- | --- |
| Diagram medium | Committed **Mermaid** in brief; no HTML |
| External skill | **Forbidden** on this slug |
| REQ status | **Implemented** — no gate re-litigation in brief prose |
| Pseudo-code on figure | Procedure **names** only; no Contract blocks |
| `tied_checklist_gate_validate` | **Not** invoked for doc-complete on this track |

---

## Deliverables (`@non-tied-build`)

| Artifact | Path | Required |
| --- | --- | --- |
| Plan (this file) | `PLAN.md` | Yes |
| Semantic brief | `semantic-brief-REQ-TIED_VOCABULARY_OWNERSHIP.md` | Yes |
| Test strategy | `test-strategy.md` | Yes |
| CITDP draft | `CITDP-req-vocabulary-ownership-leaf-semantic-brief.yaml` | Yes |
| Session handoff | `evidence/session-handoff.md` | Yes |

### Brief section checklist (for build)

| § | Section | Notes |
| --- | --- | --- |
| 1 | Proof boundary | illustration ≠ YAML; REQ **Implemented** unchanged by figure |
| 2 | When to use + satisfaction criteria table | Four REQ criteria → tree/lane labels (§ Satisfaction criteria above) |
| 3 | Pattern ID | `SingleLeaf_TraceTree_VerificationLanes`; link parent brief |
| 4 | Inputs | MCP read-only paths; node budget ≤7 |
| 5 | Tree inventory | Table § Tree inventory above |
| 6 | Verification lanes | Table § Verification lanes above |
| 7 | Map from parent pattern | How DOC brief §7 transfers to this REQ (concrete paths) |
| 8 | Neutral layout mapping | Layer stack + swimlane for test classes |
| 9 | Agent invoke stub | 6–10 sentences; methodology style; no external skill install |
| 10 | Anti-patterns | Diagram-as-REQ-proof; mixed ownership paths on one figure without handoff footnote |
| 11 | Related | parent brief, `methodology-diagrams.md`, `vocabulary-layer-tied-leap-citdp.md`, working folder |
| 12 | Example figure (Mermaid) | § Example figure above — finalized node IDs |

---

## Distinct from

| Sibling | Owns | This plan owns |
| --- | --- | --- |
| [diagram-design-req-leaf-semantic-brief](../diagram-design-req-leaf-semantic-brief/PLAN.md) | DOC exemplar + pattern definition | **REQ** worked example with committed Mermaid |
| [REQ-TIED_VOCABULARY_OWNERSHIP working](../../working/REQ-TIED_VOCABULARY_OWNERSHIP/) | Implement close-out receipts | Illustration-only footnote |
| [methodology-diagrams.md](../../../tied-bundle/docs/methodology-diagrams.md) | Canonical methodology Mermaid | One-leaf operator brief |

---

## Forbidden

- External diagram skill install or vendor SKILL paste
- Project REQ/ARCH/IMPL YAML or IMPL sidecar writes
- Claiming Mermaid output as `tied_validate_consistency` or checklist gate proof
- Pasting IMPL pseudo-code Contract blocks on the figure
- Automatic git stage, commit, or push
- **`tied_checklist_gate_validate`** for doc-complete (advisory track only)

---

## Plan execution steps

1. [x] `@non-tied-refine` on linked Cursor plan — materialize PLAN, CITDP, test-strategy, session-handoff; `plan_phase: pre-implementation`
2. [x] `@non-tied-build` — author `semantic-brief-REQ-TIED_VOCABULARY_OWNERSHIP.md` (12 sections including Mermaid figure)
3. [x] Run verification in [test-strategy.md](./test-strategy.md); update handoff `plan_phase: post-build`
4. [x] `@non-tied-close` — scoped commit (not comparison waves)
5. [ ] Optional back-link in parent brief §7 (**Defer** unless sponsor)

**Do next:** None required. Parent brief §7 back-link **Defer** unless sponsor scopes.