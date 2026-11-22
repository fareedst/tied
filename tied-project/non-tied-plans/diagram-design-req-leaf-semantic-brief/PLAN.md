# Plan: Diagram Design semantic brief (single leaf)

**Slug:** `diagram-design-req-leaf-semantic-brief`  
**plan_phase:** `post-build`  
**Track:** `@refine-plan` (this revision) → `@non-tied-build` → optional `@non-tied-close`  
**Linked Cursor plan:** [req_leaf_diagram_brief_939fa1c8.plan.md](file:///Users/fareed/.cursor/plans/req_leaf_diagram_brief_939fa1c8.plan.md)  
**Vendor source (read-only):** [github.com/cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) — **cite URL only**; no SKILL/README in-repo  
**Parent outreach:** [cathrynlavery-diagram-design-vs-tied-agent-management.md](../../../docs/comparisons/cathrynlavery-diagram-design-vs-tied-agent-management.md) Wave 3 Phase 1 **Defer**  
**Working exemplar:** [DOC-DIAGRAM-DESIGN-COMPARISON](../../working/DOC-DIAGRAM-DESIGN-COMPARISON/)

---

## Scope

Doc-only **one semantic-pattern operator brief**: TIED-owned pattern **`SingleLeaf_TraceTree_VerificationLanes`** — decomposition **tree** + **verification swimlanes** — with worked nodes from **DOC-DIAGRAM-DESIGN-COMPARISON** and a transfer section for real **`[REQ-*]`** leaves. **Not** installing Diagram Design, **not** generating HTML in-repo, **not** minting REQ/ARCH/IMPL, **not** pasting vendor skill text.

| Boundary | Choice |
| --- | --- |
| Primary artifact | `semantic-brief-single-leaf-trace-tree-test-lanes.md` |
| Plan root | `tied-project/non-tied-plans/diagram-design-req-leaf-semantic-brief/` |
| Exemplar leaf | **DOC-DIAGRAM-DESIGN-COMPARISON** (sponsor-confirmed) |
| Vendor prose in repo | **Forbidden** — neutral layout labels only; grep gates in [test-strategy.md](./test-strategy.md) |
| Comparison cross-link | **Defer** in same build unless sponsor scopes (Phase 1 row update) |
| Vocab RECORD | **Defer** — pattern ID lives in brief only |
| TIED YAML | **Forbidden** on this track |

---

## Refine outcomes (Touchpoint 1 — RESOLVE)

**PRELOAD (read-only):** [sponsor-agent-relationship.md](../../vocab/sponsor-agent-relationship.md), [quality-assurance.md](../../vocab/quality-assurance.md), [vocabulary-layer-tied-leap-citdp.md](../../../tied-bundle/docs/vocabulary-layer-tied-leap-citdp.md). **No vocab RECORD** on this non-tied refine pass.

| Term | Resolved meaning |
| --- | --- |
| **SingleLeaf_TraceTree_VerificationLanes** | TIED operator pattern: one leaf token → tree of named blocks → swimlanes for proof classes; **illustration only** |
| **Leaf** | One `DOC-*` outreach bundle or one `[REQ-*]` with linked ARCH/IMPL detail — not whole methodology |
| **Trace tree** | Parent/child blocks with **token refs and one-line role**; no pseudo-code body on the figure |
| **Verification lanes** | Parallel proof classes (doc checks, blocked gates, unit/composition/E2E, verify when enrolled) |
| **Proof boundary** | Figure ≠ `tied_validate_consistency`; stars/renders **`not_measured`** |
| **External editorial skill** | Optional off-repo diagram host (e.g. Diagram Design) — **Diagram-Design-reported** when named |
| **Harness-adjacent** | Sponsor comms, onboarding, CITDP blast-radius sketches |
| **Platform-adjacent proof** | YAML indexes, tests, checklist gates, MCP trace reads |

**Recorded depth:** `depth_tier: minimal`, `gate_policy: advisory`, `profile_depth: not_measured`, `change_class: doc_only`.

**Gate:** Exemplar DOC, vendor no-paste, handoff to `@non-tied-build` — **clear**.

### Costly choices (accepted)

| Choice | Ladder | Decision |
| --- | --- | --- |
| DOC exemplar vs live REQ token | Reversible | DOC only in v1 build; REQ section is template + MCP read instructions |
| Cross-link comparison Phase 1 | Reversible | **Defer** separate from brief PR unless sponsor wants one commit |
| Promote brief to `tied-bundle/docs/` | Costly | **Defer** — stay under `non-tied-plans/` until sponsor review |
| Vocab row for pattern ID | Reversible | **Defer** |

---

## Pattern composition

```mermaid
flowchart TB
  subgraph pattern [SingleLeaf_TraceTree_VerificationLanes]
    root[LeafRoot_DOC_or_REQ]
    tree[TraceTree_named_blocks]
    lanes[VerificationLanes_swimlanes]
    foot[Footnote_paths_and_proof_boundary]
  end
  root --> tree
  tree --> lanes
  lanes --> foot
```

| Facet | DOC exemplar (concrete) | REQ leaf (transfer) |
| --- | --- | --- |
| **Root** | `DOC-DIAGRAM-DESIGN-COMPARISON` | `{REQ-TOKEN}` |
| **Tree children** | See § Tree inventory | ARCH tokens → IMPL **block titles** (headers only) |
| **Lanes** | See § Lane mapping | unit → composition → E2E → `tied_verify` (if enrolled) |
| **Footnote** | Paths under `working/DOC-*`, `docs/comparisons/*` | `tied-project/requirements/…`, detail YAML, test paths from `traceability.tests` |

### Tree inventory (DOC exemplar — build into brief)

| Node ID | Artifact / step | One-line role |
| --- | --- | --- |
| `DOC-DIAGRAM-DESIGN-COMPARISON` | Working token | Outreach bundle root; **not** implement-complete REQ |
| `child_wave1` | [cathrynlavery-diagram-design.md](../../../docs/comparisons/cathrynlavery-diagram-design.md) | External stub index; no vendor body |
| `child_wave2` | [cathrynlavery-diagram-design-vs-tied-agent-management.md](../../../docs/comparisons/cathrynlavery-diagram-design-vs-tied-agent-management.md) | 14-section analysis; no REQ mint |
| `child_plan` | [PLAN-refine-pass1.md](../../working/DOC-DIAGRAM-DESIGN-COMPARISON/PLAN-refine-pass1.md) | Implement table + siblings |
| `child_tracker` | [checklist-tracker-refine.yaml](../../working/DOC-DIAGRAM-DESIGN-COMPARISON/checklist-tracker-refine.yaml) | Gate policy `outreach_doc_only` |
| `child_evidence` | [url-fetch-receipt.md](../../working/DOC-DIAGRAM-DESIGN-COMPARISON/evidence/url-fetch-receipt.md) | Themes-only fetch |
| `child_git` | `.gitignore` allowlist lines | Publish comparisons |

**Node budget (Recommendation-only):** ≤ **7** tree nodes + ≤ **4** lane rows on one figure (~ editorial density); split into two files if exceeded.

### Lane mapping (DOC exemplar — build into brief)

| Lane | Maps from tracker slug | Meaning for DOC |
| --- | --- | --- |
| **DocVerification** | `test-strategy`, `change-definition`, `implement-doc-deliverables` | 14-section parity, labels, no paste — **done** |
| **OutreachBootstrap** | `session-bootstrap`, `translate-sponsor-intent`, `impact-discovery` | Scope + template compliance — **done** |
| **RiskHonesty** | `risk-assessment` | Stars/renders **`not_measured`** |
| **GatesBlocked** | `pre_implementation` | **`tied_checklist_gate_validate` not claimed** — status `blocked` |

For REQ leaves, remap lanes to **Unit**, **Composition**, **E2E**, **Verify/Consistency** per [agent-req-implementation-checklist.md](../../../tied-bundle/docs/agent-req-implementation-checklist.md).

### Diagram surface choice (Recommendation-only table in brief)

| Need | Preferred surface |
| --- | --- |
| Maintainer methodology stack | [methodology-diagrams.md](../../../tied-bundle/docs/methodology-diagrams.md) (Mermaid in bundle) |
| Sponsor deck / print-quality one leaf | External editorial skill (off-repo install) using this brief |
| Quick in-chat explanation | Cursor `/visualize` (in-transcript; not durable HTML) |

### Neutral external layout mapping (no vendor type filenames)

| TIED facet | Suggested layout family |
| --- | --- |
| REQ ↔ ARCH ↔ IMPL ↔ tests links | Trace matrix |
| IMPL block hierarchy | Block tree |
| Unit / composition / E2E / verify | Swimlane |
| Before/after LEAP episode | Architecture delta (second figure; optional) |

---

## Deliverables (`@non-tied-build`)

| Artifact | Path | Required |
| --- | --- | --- |
| Plan (this file) | `PLAN.md` | Yes |
| Semantic brief | `semantic-brief-single-leaf-trace-tree-test-lanes.md` | Yes |
| Test strategy | `test-strategy.md` | Yes |
| CITDP draft | `CITDP-diagram-design-req-leaf-semantic-brief.yaml` | Yes |
| Session handoff | `evidence/session-handoff.md` | Yes |

### Brief section checklist (for build)

| § | Section | Notes |
| --- | --- | --- |
| 1 | Proof boundary | illustration ≠ YAML; **`not_measured`** for renders |
| 2 | When to use | Sponsor deck, one-leaf onboarding, CITDP comms |
| 3 | Pattern ID | `SingleLeaf_TraceTree_VerificationLanes` |
| 4 | Inputs | Token id, MCP read-only paths, node budget |
| 5 | Tree inventory | Table § Tree inventory above (verbatim in brief) |
| 6 | Verification lanes | Table § Lane mapping above |
| 7 | Map to REQ leaf | MCP: `yaml_detail_read`, block titles only |
| 8 | Neutral layout mapping | Table § Neutral external layout mapping |
| 9 | Agent invoke stub | 6–10 sentences; methodology repo default style OK |
| 10 | Anti-patterns | Link comparison anti-patterns |
| 11 | Related | methodology-diagrams, vocab layer doc, comparison siblings |

---

## Distinct from

| Sibling | Owns | This plan owns |
| --- | --- | --- |
| [DOC-DIAGRAM-DESIGN-COMPARISON](../../working/DOC-DIAGRAM-DESIGN-COMPARISON/) | Wave 1–2 comparison complete | **How to draw** one leaf; pattern brief |
| [stdd-vocab-visual-encoding](../stdd-vocab-visual-encoding/PLAN.md) | `dom.*` / `layer.*` color map | Semantic **structure** only; color **Defer** |
| [methodology-diagrams.md](../../../tied-bundle/docs/methodology-diagrams.md) | Canonical Mermaid stack | Operator choice table; not replacement |
| Wave 2 comparison Phase 1 | Deferred operator note | This brief **implements** Phase 1 content without editing comparison until sponsor scopes |

---

## Forbidden

- Pasting vendor skill reference trees or README from cathrynlavery/diagram-design
- Project REQ/ARCH/IMPL YAML or IMPL sidecar writes
- Claiming diagram output as `tied_checklist_gate_validate` or `tied_validate_consistency` proof
- `npx skills add` or committed `.html` diagram artifacts in this repo (unless sponsor scopes separate change)
- Automatic git stage, commit, or push
- **`tied_checklist_gate_validate`** for doc-complete on this track (advisory outreach only)

---

## Plan execution steps

1. [x] Refine PLAN + CITDP + test-strategy (`@refine-plan` on linked Cursor plan)
2. [x] Author `semantic-brief-single-leaf-trace-tree-test-lanes.md` (`@non-tied-build`)
3. [x] Run verification checks in [test-strategy.md](./test-strategy.md)
4. [x] Update [evidence/session-handoff.md](./evidence/session-handoff.md) after build
5. [ ] Optional: link from comparison Phase 1 table (**Defer** unless sponsor)

**Do next:** Optional **`@non-tied-close`** when sponsor wants a scoped commit. Comparison Phase 1 cross-link remains **Defer**.