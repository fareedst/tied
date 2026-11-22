# Semantic brief: SingleLeaf_TraceTree_VerificationLanes

**Pattern ID:** `SingleLeaf_TraceTree_VerificationLanes`  
**Audience:** Sponsors, harness authors, agents preparing sponsor-facing figures  
**Exemplar leaf:** `DOC-DIAGRAM-DESIGN-COMPARISON`  
**Plan:** [PLAN.md](./PLAN.md)  
**Status:** Operator brief — **reference only**; does not mint REQ/ARCH/IMPL tokens

---

## 1. Proof boundary

Figures produced with this brief are **illustrations** for communication. They are **not** evidence of implement-complete for any TIED obligation.

- A finished schematic does **not** substitute for **`tied_validate_consistency`**, **`tied_verify`** (when enrolled), or **`tied_checklist_gate_validate`** (**TIED-existing**).
- YAML indexes, detail files, tests, and gate receipts remain **platform-adjacent proof**; the figure is **harness-adjacent** comms only.
- External editorial tools may cite star counts or gallery quality — **`not_measured`** as TIED effectiveness unless a sponsor-run evaluation charter says otherwise.
- Rendered HTML/SVG stored in a working folder is **optional** and **not** committed methodology truth unless a scoped change explicitly allows it.

---

## 2. When to use this pattern

Use **`SingleLeaf_TraceTree_VerificationLanes`** when you need **one** legible figure for a **single leaf** of traceable work:

| Situation | Fit |
| --- | --- |
| Sponsor deck or onboarding for one outreach bundle or one REQ | **Yes** |
| CITDP blast-radius comms (“what artifacts move with this leaf”) | **Yes** |
| IMPLEMENT or close-out gate receipts | **No** — use checklist evidence and tests |
| Whole methodology stack (all PROC tokens) | **No** — use [methodology-diagrams.md](../../../tied-bundle/docs/methodology-diagrams.md) |
| Quick chat explanation | **Defer** — in-transcript `/visualize` may suffice |

---

## 3. Pattern ID

**`SingleLeaf_TraceTree_VerificationLanes`** — one root token (`DOC-*` or `[REQ-*]`), a **trace tree** of named child artifacts or pseudo-code **block titles only**, and **verification swimlanes** that classify proof work without pasting test bodies or YAML.

Vocabulary glossary row for this pattern: **Defer** (lives in this brief until sponsor RECORDs).

---

## 4. Inputs (operator checklist)

Before asking an agent or external tool to draw:

1. **Leaf root** — exact token string (exemplar: `DOC-DIAGRAM-DESIGN-COMPARISON`).
2. **Read-only sources** — list repository paths or MCP **read** tools (`yaml_detail_read`, `get_decisions_for_requirement`); **no** index/detail writes on this workflow.
3. **Tree content** — child node IDs, linked tokens, one-line role each; **exclude** IMPL pseudo-code bodies and vendor layout recipes.
4. **Lane content** — map checklist slugs or test layers to swimlanes (see §6).
5. **Footnote** — absolute or repo-relative paths to truth artifacts (comparison stubs, `tied-project/requirements/`, test file paths from `traceability.tests` when applicable).
6. **Node budget (Recommendation-only)** — aim for ≤ **7** tree nodes and ≤ **4** lane rows on one figure; split into two figures if the leaf is larger.
7. **Diagram surface** — confirm sponsor intent: bundle Mermaid vs external editorial HTML vs in-chat visualize (see §8).

---

## 5. Tree inventory (DOC exemplar)

Worked example for [DOC-DIAGRAM-DESIGN-COMPARISON](../../working/DOC-DIAGRAM-DESIGN-COMPARISON/):

| Node ID | Artifact / step | One-line role |
| --- | --- | --- |
| `DOC-DIAGRAM-DESIGN-COMPARISON` | Working token | Outreach bundle root; **not** implement-complete REQ |
| `child_wave1` | [cathrynlavery-diagram-design.md](../../../docs/comparisons/cathrynlavery-diagram-design.md) | External stub index; no vendor body |
| `child_wave2` | [cathrynlavery-diagram-design-vs-tied-agent-management.md](../../../docs/comparisons/cathrynlavery-diagram-design-vs-tied-agent-management.md) | 14-section analysis; no REQ mint |
| `child_plan` | [PLAN-refine-pass1.md](../../working/DOC-DIAGRAM-DESIGN-COMPARISON/PLAN-refine-pass1.md) | Implement table + siblings |
| `child_tracker` | [checklist-tracker-refine.yaml](../../working/DOC-DIAGRAM-DESIGN-COMPARISON/checklist-tracker-refine.yaml) | Gate policy `outreach_doc_only` |
| `child_evidence` | [url-fetch-receipt.md](../../working/DOC-DIAGRAM-DESIGN-COMPARISON/evidence/url-fetch-receipt.md) | Themes-only fetch |
| `child_git` | Root `.gitignore` allowlist lines | Publish comparisons |

Each node on the figure should carry the **token or path footnote**, not quoted README or skill instructions.

---

## 6. Verification lanes (DOC exemplar)

Map parallel **lanes** (swimlanes) from the outreach checklist tracker:

| Lane | Tracker slugs | Meaning for DOC |
| --- | --- | --- |
| **DocVerification** | `test-strategy`, `change-definition`, `implement-doc-deliverables` | Template parity, claim labels, no vendor paste — **done** |
| **OutreachBootstrap** | `session-bootstrap`, `translate-sponsor-intent`, `impact-discovery` | Scope and comparison template — **done** |
| **RiskHonesty** | `risk-assessment` | Vendor stars/renders **`not_measured`** in stdd |
| **GatesBlocked** | `pre_implementation` | **`tied_checklist_gate_validate` not claimed** — tracker status `blocked` |

Show **GatesBlocked** explicitly so sponsors do not confuse outreach doc completion with implement-complete gates.

---

## 7. Map to REQ leaf

For a real **`[REQ-*]`** leaf, replace DOC nodes with:

| Facet | Source (read-only) |
| --- | --- |
| Root | One `REQ-TOKEN` from sponsor scope |
| Tree children | Linked `[ARCH-*]` / `[IMPL-*]` tokens; IMPL **essence_pseudocode** block **titles** (first header per block), not block bodies |
| Test hints | `traceability.tests` paths from index or detail YAML |
| Footnote | `tied-project/requirements/{REQ}.yaml`, architecture/implementation detail paths, test file paths |

**Verification lanes (REQ):**

| Lane | Typical content |
| --- | --- |
| **Unit** | IMPL-prescribed unit tests (TDD-first) |
| **Composition** | Binding/wiring tests before integration code |
| **E2E** | Only where UI invocation required; justify in IMPL if E2E-only |
| **VerifyConsistency** | `tied_validate_consistency` / `tied_verify` when project is verification-gated |

MCP: confirm **`tied_config_get_base_path`** before any read that might be confused with writes in a multi-root IDE.

---

## 8. Neutral external layout mapping

When using an **external editorial skill** off-repo (**Diagram-Design-reported** product category), ask for layout families in **neutral** terms — do not paste vendor reference files into this repository.

| TIED facet | Suggested layout family |
| --- | --- |
| REQ ↔ ARCH ↔ IMPL ↔ tests links | Trace matrix |
| IMPL block hierarchy | Block tree |
| Unit / composition / E2E / verify | Swimlane |
| LEAP before/after topology | Architecture delta (optional second figure) |

### Diagram surface choice (Recommendation-only)

| Need | Preferred surface |
| --- | --- |
| Maintainer methodology stack | [methodology-diagrams.md](../../../tied-bundle/docs/methodology-diagrams.md) |
| Sponsor deck / durable HTML for one leaf | External editorial skill using this brief |
| Quick explanation in chat | In-transcript visualize tools |

Vendor catalog URL (read off-repo): [github.com/cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design).

---

## 9. Agent invoke stub (paste into chat)

Copy and adapt the paragraph below when an external editorial diagram tool is installed **outside** this repo. Keep default styling for the methodology store unless the sponsor scopes brand onboarding.

> Draw one figure using pattern **SingleLeaf_TraceTree_VerificationLanes**. Root: **DOC-DIAGRAM-DESIGN-COMPARISON**. Tree: seven children — Wave 1 stub, Wave 2 analysis, working PLAN, checklist tracker, url-fetch receipt, git allowlist — each with a one-line role from the brief in `tied-project/non-tied-plans/diagram-design-req-leaf-semantic-brief/`. Swimlanes: DocVerification, OutreachBootstrap, RiskHonesty, GatesBlocked (pre_implementation blocked; no checklist gate claim). Use a block tree for decomposition and swimlanes for verification classes; keep total nodes near nine. Footnote: “Illustration only — not TIED YAML proof.” Output a single self-contained HTML file locally; do not commit vendor skill text into the stdd repo. Default tokens are fine for this methodology repository.

---

## 10. Anti-patterns

| Anti-pattern | Risk | Remedy |
| --- | --- | --- |
| Diagram as REQ proof | Sponsor signs off on pixels, not tests | Point footnote to YAML + tests |
| Pasting vendor skill or README into repo | License and comparison policy violation | This brief + comparison stub only |
| Waiving gates because the figure is polished | Outreach mistaken for implement-complete | Show **GatesBlocked** lane |
| Putting pseudo-code bodies on the figure | Unmaintainable and duplicates IMPL | Block **titles** and token refs only |
| Star count / gallery as verify | **`not_measured`** effectiveness | **`tied_verify`** when enrolled |

See also: [cathrynlavery-diagram-design-vs-tied-agent-management.md](../../../docs/comparisons/cathrynlavery-diagram-design-vs-tied-agent-management.md) § Anti-patterns.

---

## 11. Related documents

- Plan track: [PLAN.md](./PLAN.md), [test-strategy.md](./test-strategy.md)
- Methodology stack figures: [methodology-diagrams.md](../../../tied-bundle/docs/methodology-diagrams.md)
- Vocabulary + intent stack: [vocabulary-layer-tied-leap-citdp.md](../../../tied-bundle/docs/vocabulary-layer-tied-leap-citdp.md)
- Comparison stub: [cathrynlavery-diagram-design.md](../../../docs/comparisons/cathrynlavery-diagram-design.md)
- Comparison analysis: [cathrynlavery-diagram-design-vs-tied-agent-management.md](../../../docs/comparisons/cathrynlavery-diagram-design-vs-tied-agent-management.md)
- Exemplar working bundle: [DOC-DIAGRAM-DESIGN-COMPARISON](../../working/DOC-DIAGRAM-DESIGN-COMPARISON/)