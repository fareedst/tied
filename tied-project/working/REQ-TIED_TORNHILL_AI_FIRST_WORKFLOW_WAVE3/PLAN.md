# Implementation plan — Tornhill AI-first workflow Wave 3 (compose slice on Farley guide)

| Field | Value |
| --- | --- |
| **request_token** | `REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3` |
| **working_slug** | `REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3` |
| **Primary source** | [adamtornhill-ai-first-workflows-strategic-weapon-vs-tied-agent-management.md](../../../docs/comparisons/adamtornhill-ai-first-workflows-strategic-weapon-vs-tied-agent-management.md) |
| **Stub capture** | [adamtornhill-ai-first-workflows-strategic-weapon.md](../../../docs/comparisons/adamtornhill-ai-first-workflows-strategic-weapon.md) |
| **DOC outreach** | [DOC-TORNHILL-AI-FIRST-WORKFLOWS-COMPARISON](../DOC-TORNHILL-AI-FIRST-WORKFLOWS-COMPARISON/PLAN-refine-pass1.md) |
| **Compose sibling** | [REQ-TIED_FARLEY_EXECUTABLE_SPEC_WAVE3](../REQ-TIED_FARLEY_EXECUTABLE_SPEC_WAVE3/PLAN.md) · [farley-executable-spec-compose.md](../../../tied-bundle/docs/farley-executable-spec-compose.md) |
| **CITDP** | [CITDP-REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3.yaml](CITDP-REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3.yaml) |
| **Tracker** | [checklist-tracker.yaml](checklist-tracker.yaml) |
| **Test strategy** | [test-strategy.md](test-strategy.md) |
| **IMPL draft (working)** | [IMPL-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3-pseudocode.md](IMPL-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3-pseudocode.md) |
| **depth_tier** | `minimal` |
| **gate_policy** | `advisory` |
| **methodology_surface_change_class** | `none` |
| **Operator interruption budget** | Additive sections on shared compose guide + checklist + comparison backlinks + contract tests; **no** MCM row; **no** new checklist gates |
| **plan_phase** | `implemented` |
| **program_phase** | `build-plan-complete` (2026-11-18) |

---

## 1. Refine (Touchpoint 1 — RESOLVE)

### Intent authority

- **Sponsor intent:** Wave 3 from Tornhill × TIED — **pair with Farley sibling**, **protect tests in client repos**, **factory pattern** (AI-SDLC cross-link); doc-compose literacy only.
- **refine-plan resolution (2026-11-18):**

| Item | Resolution |
| --- | --- |
| Dual REQ traceability header on `farley-executable-spec-compose.md` | **Approved** — costly; keep document **title** unchanged; add **REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3** beside Farley token in header |
| Subtitle rename (“Farley + Tornhill…”) | **Rejected** — avoid churn on Farley SC-FES-GUIDE markers |
| MCM §2 row 22 | **Rejected** (this engagement) |
| Enforceable protected-test commit gate in methodology | **Rejected** — client git policy literacy only |
| Client dev index Quick reads row | **In scope** (Slice D) |
| Separate `tornhill-*-compose.md` guide | **Rejected** — extend Farley compose per DOC plan |

- **Distinct from Farley Wave 3:** Farley owns markdown SDD, four-layer ATDD pedagogy, red-first acceptance, CITDP **executable behavioral contract** pointer, MCM row 21. Tornhill owns **inspectable boundary tests**, **E2E-as-design vs unit-first tension**, **commit-before-agent** client guard, **AI-SDLC factory** pair-read for protected `spec/`.
- **Distinct from AI-SDLC factory comparison:** Factory owns protected filesystem + run records; this REQ **cross-links** only.

### RESOLVE table

| Tornhill / informal | TIED preferred term / surface | Notes |
| --- | --- | --- |
| **Inspectable test** | Domain-readable boundary check + REQ token comments | **Composable** |
| **Commit tests before agent** | Client git policy + sponsor **agency boundary** | Not TIED core gate |
| **E2E-as-design** | Product harness loop | **Tension** with [PROC-TIED_DEV_CYCLE](../../../tied-bundle/docs/processes.md) |
| **Protected verification** | AI-SDLC GUARD analog + sponsor costly choice | **Composable** |
| **Inspectable boundary literacy** | Preferred outreach label | **RECORD Defer** v1 |

**PRELOAD:** [quality-assurance.md](../../vocab/quality-assurance.md), [pseudocode-and-citdp.md](../../vocab/pseudocode-and-citdp.md), [sponsor-agent-relationship.md](../../vocab/sponsor-agent-relationship.md).

**Compose authority:** [REQ-TIED_EXTERNAL_SERVICE_COMPARISON](../../requirements/REQ-TIED_EXTERNAL_SERVICE_COMPARISON.yaml), [REQ-TIED_FARLEY_EXECUTABLE_SPEC_WAVE3](../../requirements/REQ-TIED_FARLEY_EXECUTABLE_SPEC_WAVE3.yaml), [REQ-TIED_PRE_HANDOFF_VERIFICATION_CHARTER](../../requirements/REQ-TIED_PRE_HANDOFF_VERIFICATION_CHARTER.yaml).

### Consequence ladder (plan phase)

| Decision | Classification |
| --- | --- |
| Slices A–D doc compose | **Reversible** |
| Shared Farley guide + dual REQ header | **Costly** — **accepted** 2026-11-18 |
| MCM row 22 | **Rejected** |
| Protected-test enforceable gate | **Rejected** |
| Tornhill coverage/review bars in guide | **Rejected** |
| Farley checklist merge | **Rejected** — additive Tornhill checklist only |

---

## 2. Compose-don't-replace contract

| Harness / outreach / client policy literacy | Platform-adjacent authority |
| --- | --- |
| Inspectable E2E/product boundary tests | `tied_checklist_gate_validate`, `tied_verify` |
| Git commit before agent edits tests | Sponsor **costly choice**; not auto gate |
| AI-SDLC protected `spec/` (factory sibling) | MCP **`tied-project/`** YAML graph |
| Tornhill-reported personal metrics | Label **`not_measured`** |
| E2E-as-design product loop | Unit-first TIED methodology order |

---

## 3. Phased slices (`@build-plan`)

### Slice A — Extend Farley compose guide

**Path:** `tied-bundle/docs/farley-executable-spec-compose.md`

| Section | Content |
| --- | --- |
| Traceability header | Add **REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3** link (keep Farley token; **do not** rename H1) |
| `## Inspectable boundary tests (Tornhill literacy)` | Domain-readable tests; custom assertions; agent-generated test slop → refactor literacy (**Tornhill-reported**) |
| `## E2E-as-design vs TIED test order` | Tension table: Tornhill personal E2E loop vs **PROC-TIED_DEV_CYCLE** |
| `## Protect tests in client repos` | Commit/branch snapshot before agent; map scenarios to `[REQ-*]` tables; tampering anti-pattern |
| Update `## Pair-read` | Add Tornhill stub + analysis; emphasize [AI-SDLC factory × TIED](../../../docs/comparisons/ai-sdlc-atdd-software-factory-vs-tied.md) for filesystem guard |
| Update `## Anti-patterns` | Optional row: Substack metrics as TIED proof; E2E-only skipping unit layer |

**Contract markers:** See [test-strategy.md](test-strategy.md) Slice E.

### Slice B — Inspectable boundary operator checklist

**Path:** `tied-project/working/REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3/inspectable-boundary-operator-checklist.md`

**Minimum rows:**

1. Before agent implementation — commit or lock verification artifacts (client policy)
2. Expand product/E2E scenarios — pair Farley red-first + factory protected `spec/` when sponsor wants GUARD
3. Inspectability pass — domain language readable without impl
4. TIED methodology slice — unit-first unless REQ documents exception
5. Implement-complete — gate receipts; not **Tornhill-reported** coverage bars

Link from compose guide (Farley checklist remains separate).

### Slice C — Comparison reciprocals

- Tornhill analysis: **Executable follow-up** → `REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3`; Phase **1** **Implemented**; compose guide anchor.
- Tornhill stub: Notes → compose guide §Inspectable boundary.
- Optional one-line Farley analysis **Distinct from** / pair-read → Tornhill sibling (no body paste).

### Slice D — Client development index

One **Quick reads** row: Tornhill AI-first workflow × TIED → compose guide inspectable sections + comparison. Do not reorder Core seven.

### Slice E — Traceability + contract tests

1. Register **REQ/ARCH/IMPL** + `semantic-tokens.yaml` via TIED MCP (`tied_config_get_base_path` first).
2. **New** `tools/bootstrap/lib/tornhill-ai-first-workflow-compose-slice.test.mjs` — Tornhill markers on shared guide + checklist paths (do **not** narrow Farley test obligations).
3. Re-run `farley-executable-spec-compose-doc.test.mjs` after header edit — must stay green.
4. `pseudocode_validate` IMPL gate_mode.
5. `tied_validate_consistency`.

### Slice F — DOC handoff

- [DOC-TORNHILL-AI-FIRST-WORKFLOWS-COMPARISON](../DOC-TORNHILL-AI-FIRST-WORKFLOWS-COMPARISON/) `evidence/add-feature-handoff.md` + refine-plan pointer.

---

## 4. Draft satisfaction criteria (author-requirement)

| ID | Criterion | Metric |
| --- | --- | --- |
| SC-TAIW-GUIDE | Tornhill H2 sections + factory + dual REQ header | `tornhill-ai-first-workflow-compose-slice.test.mjs` |
| SC-TAIW-CHECKLIST | Inspectable-boundary operator checklist | File + link audit in compose test |
| SC-TAIW-COMPARE | Tornhill Wave 2 Phase 1 + REQ back-link | Link grep in compose test |
| SC-TAIW-INDEX | Client development index Quick reads | Contract test link |
| SC-TAIW-FARLEY-REGRESSION | Farley compose test still green | `farley-executable-spec-compose-doc.test.mjs` |
| SC-TAIW-TRACE | `tied_validate_consistency` | MCP validate |

---

## 5. refine-plan / build-plan boundary

**Completed (refine-plan 2026-11-18):**

- PLAN (slices A–F), CITDP wrapper, IMPL working pseudo-code, test-strategy, tracker, session-handoff, refine-plan-handoff, checklist draft outline in Slice B spec

**Do next:** **`@build-plan`** — MCP mint REQ/ARCH/IMPL; implement slices A–F; persist CITDP to `tied-project/citdp/`.

**Out of scope v1:** MCM row 22; citdp-policy new keys; enforceable commit-before-agent gate; CodeScene metrics; Substack body in-repo.