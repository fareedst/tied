# Implementation plan — DeFragment provenance labels Wave 3 (harness claim literacy)

| Field | Value |
| --- | --- |
| **request_token** | `REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3` |
| **working_slug** | `REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3` |
| **Primary source** | [defragment-genai-safety-whole-endeavor-vs-tied-agent-management.md](../../../docs/comparisons/defragment-genai-safety-whole-endeavor-vs-tied-agent-management.md) |
| **Stub capture** | [defragment-genai-safety-whole-endeavor.md](../../../docs/comparisons/defragment-genai-safety-whole-endeavor.md) (off-repo pulse) |
| **DOC outreach** | [DOC-DEFRAGMENT-GENAI-SAFETY-COMPARISON](../DOC-DEFRAGMENT-GENAI-SAFETY-COMPARISON/PLAN-refine-pass1.md) |
| **CITDP** | [CITDP-REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3.yaml](CITDP-REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3.yaml) |
| **Tracker** | [checklist-tracker.yaml](checklist-tracker.yaml) |
| **Test strategy** | [test-strategy.md](test-strategy.md) |
| **IMPL draft (working)** | [IMPL-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3-pseudocode.md](IMPL-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3-pseudocode.md) |
| **Linked cursor plan** | [defragment_provenance_labels_wave3_c27a7984.plan.md](../../../../.cursor/plans/defragment_provenance_labels_wave3_c27a7984.plan.md) |
| **depth_tier** | `minimal` |
| **gate_policy** | `advisory` |
| **methodology_surface_change_class** | `none` |
| **Operator interruption budget** | Additive docs + checklist + minimal vocab terms; no matrix row; no RGEM toolchain |
| **plan_phase** | `post-build` |
| **program_phase** | `build-plan-complete` (2026-11-21) |

---

## 1. Refine (Touchpoint 1 — RESOLVE)

### Intent authority

- **Sponsor intent:** Wave 3 **doc-only** from DeFragment × TIED bounded recommendation **#3**: mirror **RGEM-reported** RIG **Tier A / Tier B** discipline by labeling **harness output**, **MCP reads**, and **comparison prose** (**DeFragment-reported** vs **TIED-existing** vs **MCP-read**).
- **refine-plan resolution (pass 1):**
  - **Slice D (OGS pair-read)** — **In scope** (reversible); one additive bullet in OGS compose `## Pair-read`.
  - **Slice G (minimal vocab RECORD)** — **In scope** (reversible); three terms in [quality-assurance.md](../../vocab/quality-assurance.md); **not** full comparison Phase 3 variance essay.
  - **Matrix §2 row** — **OutOfScope v1** (parent MCM costly).
  - **external-service-comparison SKILL procedure change** — **Defer** v1 (bundle doc sufficient).
  - **MCP auto-label injection** — **OutOfScope** (future behavior REQ).
  - **Mint tokens at refine-plan** — **Approved** (unblocks `pseudocode_validate` + `@build-plan`).

### RESOLVE table

| DeFragment / RGEM (outreach) | TIED preferred term / surface | Notes |
| --- | --- | --- |
| **RIG Tier A** | **TIED-existing**, gate/verify/consistency when tool ran; cited MCP JSON | Human-refined / reproducible |
| **RIG Tier B** | Agent/harness synthesis; comparison TL;DR | Probabilistic until promoted |
| **KRC human stages** | `pseudocode_validate` + sponsor before IMPL truth | No auto-LEAP from chat |
| **Reported vs observed** | LEAP drift; test vs chat calm | Lite table in compose guide |
| **DeFragment Workbook** | `tied-project/working/{REQ}/` | **Tension** — not REQ graph |
| **MCP-read** | Label when paraphrasing tool output in prose | Distinct from Tier B paraphrase error |

**PRELOAD:** [quality-assurance.md](../../vocab/quality-assurance.md), [sponsor-agent-relationship.md](../../vocab/sponsor-agent-relationship.md), [harness-platform-taxonomy.md](../../vocab/harness-platform-taxonomy.md), [feedback-to-tied.md](../../vocab/feedback-to-tied.md).

**Compose authority:** `REQ-TIED_EXTERNAL_SERVICE_COMPARISON`, `REQ-TIED_HARNESS_TRACE_OBSERVATION_LOOP`, `REQ-TIED_HARNESS_PLATFORM_SEAM`; related `REQ-TIED_OPEN_GOVERNANCE_SENSING_WAVE3`, `REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3`.

### Consequence ladder (plan phase)

| Decision | Classification |
| --- | --- |
| Slices A–H doc compose (H = R+A+I close-out) | **Reversible** |
| OGS pair-read (Slice D2) | **Reversible** |
| Minimal vocab RECORD (Slice G) | **Reversible** |
| Matrix §2 row | **Costly** — **OutOfScope v1** |
| HolisticMeta / RGEM default install | **Rejected** |
| DeFragment trial as TIED effectiveness | **Rejected** (`not_measured`) |

---

## 2. Compose-don't-replace contract

| Harness / outreach literacy | Platform-adjacent authority |
| --- | --- |
| Tier B labels in handoffs, CITDP, comparisons | `tied_checklist_gate_validate`, `tied_verify` |
| MCP-read vs agent paraphrase discipline | MCP writes only via intended **`tied-project/`** |
| DeFragment variance / reported-vs-observed literacy | IMPL pseudo-code + LEAP for logic truth |
| OGS + provable/attributed pair-read | No workbook or evaluator access as gate pass |

---

## 3. Phased slices (build-plan)

### Slice A — `defragment-provenance-labels-compose.md`

**Path:** `tied-bundle/docs/defragment-provenance-labels-compose.md`

**Required H2 sections (contract test markers):**

| Section | Content |
| --- | --- |
| `## Proof boundary` | Software-delivery slice; DeFragment/RGEM **`not_measured`**; no workbook adoption |
| `## Tier partition table` | RIG A/B analog → harness output, MCP-read, comparison prose, TIED-existing, gates |
| `## Label catalog` | Vendor-reported, TIED-existing, MCP-read, target-repo-observed, Recommendation-only, not_measured |
| `## Reported vs observed` | Map to LEAP, test failure, gate JSON (lite variance literacy) |
| `## Anti-patterns` | RIG Tier B = Tier A; workbook = REQ graph; evaluator access = gate pass; paste vendor article |
| `## Pair-read` | DeFragment analysis, OGS compose, provable/attributed compose, harness-trace loop, external-service template |
| `## CITDP prompt` | Sponsor bullets: Tier B vs Tier A / MCP-read mix in `change_definition` |

**Cross-links:** [pre-handoff-verification-charter.md](../../../tied-bundle/docs/pre-handoff-verification-charter.md), [harness-trace-observation-loop.md](../../../tied-bundle/docs/harness-trace-observation-loop.md).

### Slice B — Client development index

- Add **Quick reads** row: *DeFragment provenance labels × TIED harness claims* → compose guide + DeFragment comparison + OGS/provable siblings.
- **Do not** reorder Core seven table.

### Slice C — `provenance-labels-operator-checklist.md`

**Path:** this working folder.

**Table columns:** `When` | `Signal (DeFragment-reported literacy)` | `TIED action` | `Proof artifact`

**Minimum rows:**

1. Session handoff / summary — label Tier B synthesis vs **MCP-read** vs **TIED-existing**
2. Before implement-complete — gate receipt; not chat calm (pair OGS)
3. External comparison cite — **DeFragment-reported** / vendor labels; not methodology proof
4. Before IMPL/YAML promotion — costly choice; not Tier B prose as truth
5. Before MCP write — `tied_config_get_base_path` (link HPS checklist)

### Slice D — Comparison reciprocals

- [defragment-genai-safety-whole-endeavor-vs-tied-agent-management.md](../../../docs/comparisons/defragment-genai-safety-whole-endeavor-vs-tied-agent-management.md): add phased row or update **Executable follow-up** / phased table for provenance compose **Implemented**; name `REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3`.
- Stub **Notes** link compose guide after Slice A.

### Slice D2 — OGS pair-read cross-link

- One additive bullet in [governance-sensing-proof-boundary-compose.md](../../../tied-bundle/docs/governance-sensing-proof-boundary-compose.md) `## Pair-read` → DeFragment provenance compose (representational independence literacy).

### Slice E — citdp-policy pointer

- One additive paragraph in [citdp-policy.md](../../../tied-bundle/docs/citdp-policy.md): CITDP `change_definition` should name Tier B vs Tier A / MCP-read claims (marker for contract test).

### Slice F — Traceability + contract test

1. Promote IMPL pseudo-code to `tied-project/implementation-decisions/`; `pseudocode_validate` gate_mode.
2. RED/GREEN `tools/bootstrap/lib/defragment-provenance-labels-compose-doc.test.mjs` (pattern: `governance-sensing-proof-boundary-compose-doc.test.mjs`).
3. `tied_validate_consistency`.

### Slice G — Vocab RECORD (minimal)

- [quality-assurance.md](../../vocab/quality-assurance.md): **harness claim provenance**, **MCP-read claim**, **Tier B harness output** (cross-ref **proof boundary**).

### Slice H — Matrix row

**Status:** **OutOfScope v1** — enterprise workbook vs TIED working folders (comparison Phase 2 **Defer**).

---

## 4. Draft satisfaction criteria (author-requirement)

| ID | Criterion | Metric |
| --- | --- | --- |
| SC-DPL-GUIDE | Compose guide + contract test | `defragment-provenance-labels-compose-doc.test.mjs` |
| SC-DPL-INDEX | Index Quick reads row | Link / test marker |
| SC-DPL-CITDP | citdp-policy pointer | Contract test marker |
| SC-DPL-CHECKLIST | Provenance labels checklist | File + link audit |
| SC-DPL-COMPOSE | DeFragment comparison reciprocal + REQ back-link | Link audit |
| SC-DPL-OGS-XLINK | OGS pair-read mentions DeFragment provenance | Contract test marker |
| SC-DPL-VOCAB | quality-assurance preferred terms | Manual / test optional substring |
| SC-DPL-TRACE | REQ/ARCH/IMPL + consistency | `tied_validate_consistency` |

---

## 5. refine-plan / build-plan boundary

**Completed (refine-plan pass 1):**

- PLAN (slices A–G implement; H matrix deferred), CITDP wrapper, IMPL working pseudo-code, test-strategy, tracker, session-handoff, refine gate note
- REQ/ARCH/IMPL index + detail mint (refine-plan)

**build-plan owns:** compose guide, checklist, contract test RED/GREEN, index/citdp/comparison/OGS edits, vocab RECORD, persist CITDP to `tied-project/citdp/`, verification gate, close-out deferral.

---

## 6. Build-plan staging map (preview)

| Path | Slice |
| --- | --- |
| `tied-bundle/docs/defragment-provenance-labels-compose.md` | A |
| `tied-bundle/docs/client-development-index.md` | B |
| `tied-project/working/REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3/provenance-labels-operator-checklist.md` | C |
| `docs/comparisons/defragment-genai-safety-whole-endeavor*.md` | D |
| `tied-bundle/docs/governance-sensing-proof-boundary-compose.md` | D2 |
| `tied-bundle/docs/citdp-policy.md` | E |
| `tools/bootstrap/lib/defragment-provenance-labels-compose-doc.test.mjs` | F |
| `tied-project/vocab/quality-assurance.md` | G |

---

## Do next

**`@close-out`** when sponsor wants traceable commit; verification gate receipts optional for minimal doc-only arc.