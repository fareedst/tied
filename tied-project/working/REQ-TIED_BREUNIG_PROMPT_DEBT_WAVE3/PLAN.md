# Implementation plan — Breunig prompt debt Wave 3 (phases 1–3 compose)

| Field | Value |
| --- | --- |
| **request_token** | `REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3` |
| **working_slug** | `REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3` |
| **Primary source** | [dbreunig-prompt-debt-vs-tied-agent-management.md](../../../docs/comparisons/dbreunig-prompt-debt-vs-tied-agent-management.md) |
| **Stub capture** | [dbreunig-prompt-debt.md](../../../docs/comparisons/dbreunig-prompt-debt.md) (off-repo essay) |
| **DOC outreach** | [DOC-DBREUNIG-PROMPT-DEBT-COMPARISON](../DOC-DBREUNIG-PROMPT-DEBT-COMPARISON/PLAN-refine-pass1.md) |
| **CITDP** | [CITDP-REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3.yaml](CITDP-REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3.yaml) |
| **Tracker** | [checklist-tracker.yaml](checklist-tracker.yaml) |
| **Test strategy** | [test-strategy.md](test-strategy.md) |
| **IMPL draft (working)** | [IMPL-TIED_BREUNIG_PROMPT_DEBT_WAVE3-pseudocode.md](IMPL-TIED_BREUNIG_PROMPT_DEBT_WAVE3-pseudocode.md) |
| **depth_tier** | `minimal` |
| **gate_policy** | `advisory` |
| **methodology_surface_change_class** | `none` |
| **Operator interruption budget** | Additive docs + client eval playbook + matrix §2 row **22** + MCM LEAP **21→22** + Slice H Farley test narrow; no DSPy/GEPA MCP |
| **plan_phase** | `pre-implementation` |
| **program_phase** | `refine-plan-complete` (2026-11-22) |

---

## 1. Refine (Touchpoint 1 — RESOLVE)

### Intent authority

- **Sponsor intent:** Wave 3 **Phases 1–3** from Breunig × TIED; encode **all seven** bounded operator recommendations; Phase **4** (DSPy/GEPA) remains **OutOfScope**.
- **refine-plan resolution:** Vocab RECORD `prompt debt` in `quality-assurance.md` **Defer** v1; vendor prompt dumps **Rejected**; eval pass as `tied_verify` **Rejected**.
- **Distinct from §2 row 21:** Row **21** = Farley **executable acceptance** on product plane; row **22** = **NL harness prompt debt** (AGENTS/skills procedure vs measured specification).
- **Distinct from rows 14–15:** Rows **14–15** = vendor harness **trace/eval loop** compose; row **22** = **prose accretion** + dual-contract literacy (pair in sponsor_notes).

### RESOLVE table

| Breunig / informal | TIED preferred term / surface | Notes |
| --- | --- | --- |
| **Prompt debt** | NL harness drift without verify loop | Compose + row **22** |
| **Dual contract** | Skills/AGENTS = **procedure**; REQ/tests = **specification** | CITDP pointer |
| **Fight the weights** | Repeated skill rules without tests | Anti-pattern catalog |
| **Model agnostic** | Client re-verify tests on model swap | Phase 2 playbook |
| **Measurements** | Tests, gates, IMP PRE/POST | Pair row **21** |
| **Prompt search / DSPy** | Client harness | **OutOfScope** |
| **Eval harness** | Harness-adjacent client tooling | Phase 2; not gate substitute |

**PRELOAD:** [quality-assurance.md](../../vocab/quality-assurance.md), [pseudocode-and-citdp.md](../../vocab/pseudocode-and-citdp.md), [sponsor-agent-relationship.md](../../vocab/sponsor-agent-relationship.md), [feedback-to-tied.md](../../vocab/feedback-to-tied.md), [harness-platform-taxonomy.md](../../vocab/harness-platform-taxonomy.md).

**Compose authority:** [REQ-TIED_EXTERNAL_SERVICE_COMPARISON](../../requirements/REQ-TIED_EXTERNAL_SERVICE_COMPARISON.yaml), [REQ-TIED_METHODOLOGY_COMPOSITION_MATRIX](../../requirements/REQ-TIED_METHODOLOGY_COMPOSITION_MATRIX.yaml), [REQ-TIED_FARLEY_EXECUTABLE_SPEC_WAVE3](../../requirements/REQ-TIED_FARLEY_EXECUTABLE_SPEC_WAVE3.yaml), [REQ-TIED_HARNESS_PLATFORM_SEAM](../../requirements/REQ-TIED_HARNESS_PLATFORM_SEAM.yaml).

### Consequence ladder (plan phase)

| Decision | Classification |
| --- | --- |
| Slices A–I doc compose | **Reversible** |
| Matrix **21→22** + MCM REQ LEAP | **Costly** — sponsor confirmed |
| Slice H: Farley test narrows; Breunig test owns **22** inventory | **Reversible** — same build-plan commit |
| Phase 2 client eval playbook | **In scope** (Breunig phase 2; unlike Farley deferral) |
| DSPy/GEPA as TIED MCP | **Rejected** |
| Vocab RECORD `prompt debt` | **Defer** v1 |
| Matrix row without MCM LEAP | **Rejected** |

---

## 2. Compose-don't-replace contract

| Harness / outreach | Platform-adjacent authority |
| --- | --- |
| AGENTS.md + skills procedure literacy | `tied_checklist_gate_validate`, `tied_verify` |
| Client eval suites beside gates (Phase 2) | MCP **`tied-project/`** YAML graph |
| CITDP **dual contract** prompt | Gate receipts for implement-complete |
| Row 22 mechanism columns (outreach) | No **Breunig-reported** stats as TIED effectiveness proof |
| Skill size audit (bundled skills) | No optimized prompt files as REQ substitute |

---

## 3. Phased slices (`@build-plan`)

### Slice A — `breunig-prompt-debt-compose.md`

**Path:** `tied-bundle/docs/breunig-prompt-debt-compose.md`

**Required H2 sections (contract test markers):**

| Section | Bounded rec |
| --- | --- |
| `## Proof boundary` | #4 |
| `## Scope slice` | #1 dual contract |
| `## Symptoms catalog` | literacy (iteration, illegibility, lock-in) |
| `## RED before prompt expansion` | #2 |
| `## Pseudo-code vs prose prompts` | #6 |
| `## Skill size audit` | #7 |
| `## Pair-read` | #5 + rows 13–15, Farley compose, HTOL |
| `## CITDP prompt` | dual contract + markdown-only tacit zones |
| `## Anti-patterns` | paste article; prompt-only LEAP; eval green = `tied_verify`; row 21 duplicate claims |

### Slice B — Client development index

Quick reads row: Breunig prompt debt × TIED → compose + client eval playbook + checklist + comparison. Do not reorder Core seven.

### Slice C — `prompt-debt-operator-checklist.md`

**Path:** this working folder (committed with REQ).

**Minimum rows:** one **When | Signal | TIED action | Proof artifact** row per bounded recommendation **1–7**, plus:

8. Before **YAML write** — `tied_config_get_base_path`
9. Implement-complete — gate receipt; not eval green alone

Draft: [prompt-debt-operator-checklist.md](prompt-debt-operator-checklist.md)

### Slice D — `prompt-debt-client-eval-playbook.md` (Phase 2)

**Path:** `tied-bundle/docs/prompt-debt-client-eval-playbook.md`

**Required H2 markers (playbook contract test):**

| Section | Content |
| --- | --- |
| `## Proof boundary` | Eval ≠ gates; client tools **Defer** as TIED core |
| `## Two-plane model` | Eval harness adjacent vs checklist/`tied_verify` |
| `## Model upgrade checklist` | Tests + `tied_validate_consistency` + working evidence (#3) |
| `## RED before harness edits` | Fail test or gate receipt before skill growth (#2) |
| `## Metric labeling` | Client-reported / Breunig-reported / `not_measured` (#4) |
| `## Pair-read` | Compose guide, pre-handoff charter, HTOL |
| `## Anti-patterns` | DSPy outcomes as proof; prompt diff as sole migration record |

### Slice E — CITDP literacy pointer

One additive paragraph in [citdp-policy.md](../../../tied-bundle/docs/citdp-policy.md) **or** comment in `citdp-record-template.yaml` `change_definition` for **dual contract** (procedure vs specification); no new required keys v1.

### Slice F — Comparison reciprocals

- [dbreunig-prompt-debt-vs-tied-agent-management.md](../../../docs/comparisons/dbreunig-prompt-debt-vs-tied-agent-management.md): Phases **1–3** **Implemented**; **Executable follow-up** → `REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3`; links compose + playbook.
- [dbreunig-prompt-debt.md](../../../docs/comparisons/dbreunig-prompt-debt.md): Notes → compose guide.

### Slice G — Traceability + tests (RED contract tests authored at build-plan)

1. Register **REQ/ARCH/IMPL** via TIED MCP (`tied_config_get_base_path` first).
2. `pseudocode_validate` on IMPL (gate_mode).
3. `node --test tools/bootstrap/lib/breunig-prompt-debt-compose-doc.test.mjs`
4. `node --test tools/bootstrap/lib/prompt-debt-client-eval-playbook-doc.test.mjs`
5. `tied_validate_consistency`

### Slice H — Matrix §2 row **22** + MCM LEAP

1. LEAP [REQ-TIED_METHODOLOGY_COMPOSITION_MATRIX](../../requirements/REQ-TIED_METHODOLOGY_COMPOSITION_MATRIX.yaml): `SC-MCM-DOC` inventory **21 → 22**; description cites this REQ.
2. Update [methodology-composition-matrix.md](../../../docs/comparisons/methodology-composition-matrix.md): header **22** rows; sibling docs line; append row per [Appendix A](#appendix-a--matrix-row-22-draft).
3. `tools/bootstrap/lib/methodology-composition-matrix-breunig-prompt-debt-row.test.mjs` — canonical **22** §2 inventory + row **22** identity.
4. **Co-requirement:** same commit satisfies **SC-MCM-DOC** on MCM parent REQ.

### Slice I — Matrix row-count test reconciliation

| Test file | Action |
| --- | --- |
| `methodology-composition-matrix-breunig-prompt-debt-row.test.mjs` | **New** — owns global §2 count **22** + row 22 content |
| `methodology-composition-matrix-farley-executable-spec-row.test.mjs` | **Narrow** — row **21** identity only; remove global `21` inventory assert |
| Other row identity tests | Unchanged unless they still assert global 21 |

---

## 4. Draft satisfaction criteria (author-requirement)

| ID | Criterion | Metric |
| --- | --- | --- |
| SC-PD-GUIDE | Compose guide + contract test | `breunig-prompt-debt-compose-doc.test.mjs` |
| SC-PD-PLAYBOOK | Client eval playbook + contract test | `prompt-debt-client-eval-playbook-doc.test.mjs` |
| SC-PD-INDEX | Client development index Quick reads | Contract test link |
| SC-PD-CHECKLIST | Operator checklist (7 recs + base path + gates) | File + link audit |
| SC-PD-CITDP | CITDP policy/template dual-contract pointer | Contract test marker |
| SC-PD-COMPOSE | Comparison Phases 1–3 + backlinks | Link audit |
| SC-PD-DUAL | Dual contract section + CITDP | compose + policy markers |
| SC-PD-RED | RED before prompt expansion | compose + checklist |
| SC-PD-MODEL | Model upgrade checklist | playbook markers |
| SC-PD-LABELS | Breunig-reported / not_measured labels | compose + playbook |
| SC-PD-PAIR | Pair-read Farley + matrix row 22 notes | link audit |
| SC-PD-PSEUDO | Pseudo-code vs prose | compose + checklist |
| SC-PD-AUDIT | Skill size audit | compose + checklist |
| SC-PD-MATRIX | §2 row 22 + MCM LEAP | `methodology-composition-matrix-breunig-prompt-debt-row.test.mjs` |
| SC-PD-MATRIX-TESTS | Slice I reconciliation green | Bootstrap doc test battery |
| SC-PD-TRACE | `tied_validate_consistency` | MCP validate |

---

## 5. refine-plan / build-plan boundary

**Completed (refine-plan 2026-11-22):**

- PLAN (slices A–I), CITDP wrapper, IMPL working pseudo-code, test-strategy, tracker, session-handoff, draft operator checklist, Appendix A row 22

**Do next:** **`@build-plan`** — MCP mint REQ/ARCH/IMPL; implement slices A–I; persist CITDP to `tied-project/citdp/`; author RED contract tests.

---

## Appendix A — Matrix row 22 draft

| # | Framework | Loop(s) | Disposition | TIED center of gravity | Evidence refs | vocabulary | intent_stack | change_analysis | implementation_proof | anti_drift | improvement_loop | sponsor_notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 22 | Prompt debt (measured contract vs NL harness spec) | 1–2 | **Composable** | **Procedure** (AGENTS/skills) vs **specification** (REQ/ARCH/IMPL, pseudo-code, tests, gates); model re-verify literacy vs prompt archaeology | [Breunig × TIED](../../../docs/comparisons/dbreunig-prompt-debt-vs-tied-agent-management.md), [compose guide](../../../tied-bundle/docs/breunig-prompt-debt-compose.md) (Slice A), [client eval playbook](../../../tied-bundle/docs/prompt-debt-client-eval-playbook.md) (Slice D), [Farley compose](../../../tied-bundle/docs/farley-executable-spec-compose.md), [HTOL](../../../tied-bundle/docs/harness-trace-observation-loop.md), [Traefik row 13 seam](traefik-harness-platform-vs-tied-agent-management.md), [REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3](../../requirements/REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3.yaml), [REQ-TIED_EXTERNAL_SERVICE_COMPARISON](../../requirements/REQ-TIED_EXTERNAL_SERVICE_COMPARISON.yaml) | [pseudocode-and-citdp.md](../../vocab/pseudocode-and-citdp.md); [quality-assurance.md](../../vocab/quality-assurance.md); [harness-platform-taxonomy.md](../../vocab/harness-platform-taxonomy.md) | CITDP **dual contract**; RED before skill expansion; skill size audit | `change_definition` markdown-only tacit zones; **Breunig-reported metric overclaim** failure class | `tied_config_get_base_path`; `pseudocode_validate`; client eval **beside** gates not replacing | Label **Breunig-reported**; eval green ≠ gate receipts; DSPy **`not_measured`** | Kaizen Loop 2; LEAP when IMPL/tests diverge from skills prose | **Composable:** pair **row 21** (executable acceptance product plane) and **rows 14–15** (harness trace/eval); **not** DSPy/GEPA in TIED core; cite essay URL only—no vendor prompt paste |