# Implementation plan — Bend proof-laws Wave 3 (compose slice on tests-checker guide)

| Field | Value |
| --- | --- |
| **request_token** | `REQ-TIED_BEND_PROOF_LAWS_WAVE3` |
| **working_slug** | `REQ-TIED_BEND_PROOF_LAWS_WAVE3` |
| **Primary source** | [bend-lang-proof-laws-language-vs-tied-agent-management.md](../../../docs/comparisons/bend-lang-proof-laws-language-vs-tied-agent-management.md) |
| **Stub capture** | [bend-lang-proof-laws-language.md](../../../docs/comparisons/bend-lang-proof-laws-language.md) |
| **DOC outreach** | [DOC-BEND-LANG-PROOF-LAWS-COMPARISON](../DOC-BEND-LANG-PROOF-LAWS-COMPARISON/PLAN-refine-pass1.md) |
| **Compose sibling** | [REQ-TIED_TESTS_CHECKER_CLAIM_COMPOSE](../../requirements/REQ-TIED_TESTS_CHECKER_CLAIM_COMPOSE.yaml) · [tests-vs-checker-backed-claims.md](../../../tied-bundle/docs/tests-vs-checker-backed-claims.md) |
| **CITDP (working)** | [CITDP-REQ-TIED_BEND_PROOF_LAWS_WAVE3.yaml](CITDP-REQ-TIED_BEND_PROOF_LAWS_WAVE3.yaml) → persist `tied-project/citdp/` at build-plan |
| **Tracker** | [checklist-tracker.yaml](checklist-tracker.yaml) |
| **Test strategy** | [test-strategy.md](test-strategy.md) |
| **IMPL draft (working)** | [IMPL-TIED_BEND_PROOF_LAWS_WAVE3-pseudocode.md](IMPL-TIED_BEND_PROOF_LAWS_WAVE3-pseudocode.md) |
| **Linked refine plan** | [.cursor/plans/bend_wave_3_doc_b52170fc.plan.md](../../../../.cursor/plans/bend_wave_3_doc_b52170fc.plan.md) |
| **depth_tier** | `minimal` |
| **gate_policy** | `advisory` |
| **methodology_surface_change_class** | `none` |
| **Operator interruption budget** | Additive sections on shared tests-checker guide + checklist + comparison backlinks + one contract test; **no** MCM row; **no** Bend install; **no** new gates |
| **plan_phase** | `implemented` |
| **program_phase** | `build-plan-complete` (2026-11-18) |

---

## 1. Refine (Touchpoint 1 — RESOLVE)

### Intent authority

- **Sponsor intent:** Wave 3 **Phase 1** from Bend × TIED — **law files + productized proof checker** literacy on the existing **tests vs checker-backed claims** compose plane; doc-only.
- **refine-plan resolution (2026-11-18):**

| Item | Resolution |
| --- | --- |
| Compose surface | **Approved** — extend `tests-vs-checker-backed-claims.md` (not a separate `bend-proof-laws-compose.md`) |
| Dual REQ traceability header (TESTS_CHECKER + BEND) | **Approved** — **costly**; keep guide **H1/title** unchanged |
| MCM §2 row (Bend law/proof languages) | **Rejected** v1 (Wave 2 **Defer**) |
| Vocab RECORD (`LAW_FILE`, `PRODUCTIZED_PROOF_GATE`) | **Defer** v2 |
| `citdp-policy.md` one bullet (law-file proof-class literacy) | **Approved** — Slice F; reversible |
| Bend in `tied-install.sh` | **Rejected** |
| `bend PROOF.bend` as implement-complete substitute | **Rejected** |
| Client Bend toolchain REQ in stdd | **OutOfScope** — separate client engagement |
| Mint tokens at build-plan | **Approved** (unblocks `pseudocode_validate` + contract RED) |

- **Distinct from TESTS_CHECKER sibling:** Parent owns Anthropic research FV, claim-class baseline, envelope `independent_proofs`. Bend owns **LAWS.bend / PROOF.bend**, **fast checker loop** for agents, **AGENTS.md vendor stanza** compose.
- **Distinct from Farley sibling:** Farley owns executable **tests** as spec medium; Bend owns **theorem checker** merge block narrative (**Bend-reported**).
- **Distinct from provable-attributed sibling:** Supply-chain partition; Bend only **pair-read** in checklist/guide Related docs — no merge into provable-attributed compose.

### RESOLVE table

| Bend / informal | TIED preferred term / surface | Notes |
| --- | --- | --- |
| **LAWS.bend** | REQ criteria + IMPL PRE/POST | **Composable** when client adopts Bend |
| **PROOF.bend** | Checker-backed claim (client) | **Tension** vs empirical tests |
| **bend PROOF.bend** pre-commit | Client CI hook | Not **`tied_checklist_gate_validate`** |
| **AGENTS.md** vendor stanza | Compose beside TIED loader | **Composable** |
| **Law file invariant** | CHECKER_BACKED_CLAIM class (external) | **Align** with parent guide |
| **Fast proof check** | `pseudocode_validate` + tests cadence | **Composable** metaphor |
| **Parallelize (BendRT)** | Client perf | **Defer** methodology |
| **Impossible to merge bug** | **Bend-reported** demo | **`not_measured`** in stdd |

**PRELOAD:** [quality-assurance.md](../../vocab/quality-assurance.md) (CHECKER_BACKED_CLAIM), [sponsor-agent-relationship.md](../../vocab/sponsor-agent-relationship.md), [tests-vs-checker-backed-claims.md](../../../tied-bundle/docs/tests-vs-checker-backed-claims.md).

**Compose authority:** `REQ-TIED_EXTERNAL_SERVICE_COMPARISON`, `REQ-TIED_TESTS_CHECKER_CLAIM_COMPOSE`, `REQ-TIED_PRE_HANDOFF_VERIFICATION_CHARTER`; related `REQ-TIED_FARLEY_EXECUTABLE_SPEC_WAVE3`.

### Consequence ladder (plan phase)

| Decision | Classification |
| --- | --- |
| Slices A–F doc compose | **Reversible** |
| Dual REQ header on shared guide | **Costly** — **accepted** |
| citdp-policy pointer (F) | **Reversible** |
| MCM row | **OutOfScope v1** |
| Vocab RECORD | **Defer v2** |
| Mandatory Bend / waive gates | **Rejected** |

---

## 2. Compose-don't-replace contract

| Harness / client optional literacy | Platform-adjacent authority |
| --- | --- |
| Label Bend checker pass vs test pass | `tied_verify`, checklist gates |
| Map laws → tokens when client uses Bend | MCP **`tied-project/`** YAML |
| `bend PROOF.bend` + test suite pairing (client) | Sponsor **costly choice** |
| AGENTS.md vendor stanza | Root **AGENTS.md** methodology |
| **Bend-reported** benchmarks | **`not_measured`** |

---

## 3. Phased slices (`@build-plan`)

### Slice A — Extend `tests-vs-checker-backed-claims.md`

**Path:** `tied-bundle/docs/tests-vs-checker-backed-claims.md`

| Section | Content |
| --- | --- |
| Traceability header | Add **REQ-TIED_BEND_PROOF_LAWS_WAVE3** link (keep TESTS_CHECKER token; **do not** rename H1) |
| `## Law files and productized proof gates (Bend literacy)` | `LAWS.bend`, `PROOF.bend`; map to IMPL PRE/POST + REQ; **Bend-reported**; non-implication vs gates |
| `## Fast checker loop vs TIED edit loop` | Sub-second checker (**Bend-reported**) vs `pseudocode_validate` + TDD; no vendor charts as stdd proof |
| `## AGENTS.md compose` | Vendor stanza beside TIED loader; client scope only |
| Update `## Claim classes` | Row **Law file invariant (client Bend)** → checker-backed when enrolled; does not imply checklist complete |
| Update `## Proof boundary` out-of-scope | Add **mandatory Bend** in stdd |
| Update `## Related documents` | Bend comparison + stub; pair-read Anthropic + Farley siblings |
| Update `## TIED surfaces (reference)` | Optional row: client law checker vs in-repo tests |

**Forbidden patterns (contract test):** `mandatory Bend`, `bend PROOF.bend` **replaces** `tied_checklist_gate_validate`, pasted bend-lang.com body.

### Slice B — Operator checklist

**Path:** `tied-project/working/REQ-TIED_BEND_PROOF_LAWS_WAVE3/law-file-proof-class-operator-checklist.md`

**Minimum rows:**

1. Label proof class — theorem checker vs empirical test vs gate receipt
2. Map each law to REQ criteria / IMPL PRE/POST when client adopts Bend
3. Pre-commit — if `bend PROOF.bend`, still run project tests + TIED verify when enrolled
4. AGENTS.md — vendor stanza composes; does not replace TIED loader
5. Implement-complete — gate receipts; **Bend-reported** demos **`not_measured`**

Link from compose guide §Law files.

### Slice C — Comparison reciprocals

- Bend analysis: **Executable follow-up** → `REQ-TIED_BEND_PROOF_LAWS_WAVE3`; Phase **1** **Implemented**; guide anchor.
- Bend stub: Notes → tests-checker Bend sections.
- Phases 2 MCM **Defer**, 3 client toolchain **OutOfScope** unchanged.

### Slice D — Client development index

One **Quick reads** row: Bend proof-laws × TIED → tests-checker Bend sections + comparison. Do not reorder Core seven.

### Slice E — Traceability + contract tests

1. Register **REQ/ARCH/IMPL** + `semantic-tokens.yaml` via TIED MCP (`tied_config_get_base_path` first).
2. **New** `tools/bootstrap/lib/bend-proof-laws-compose-slice.test.mjs` — Bend markers on shared guide + checklist (do **not** narrow Anthropic parent test).
3. Re-run `tests-checker-claim-compose-doc.test.mjs` — must stay green.
4. `pseudocode_validate` IMPL `gate_mode`.
5. `tied_validate_consistency`.

### Slice F — CITDP policy pointer

**Path:** `tied-bundle/docs/citdp-policy.md`

One additive literacy bullet: when client uses law files / external proof checkers, name proof class in `change_definition` and cite [tests-vs-checker-backed-claims.md](../../../tied-bundle/docs/tests-vs-checker-backed-claims.md) § Law files — **no** new required YAML keys.

### Slice G — DOC handoff

- [DOC-BEND-LANG-PROOF-LAWS-COMPARISON](../DOC-BEND-LANG-PROOF-LAWS-COMPARISON/) add `evidence/add-feature-handoff.md` pointer to this PLAN (build-plan).

---

## 4. Draft satisfaction criteria (author-requirement)

| ID | Criterion | Metric |
| --- | --- | --- |
| SC-BPL-GUIDE | Bend H2 sections + dual REQ header + claim-class row | `bend-proof-laws-compose-slice.test.mjs` |
| SC-BPL-CHECKLIST | Law-file proof-class operator checklist | File + link in compose test |
| SC-BPL-COMPARE | Bend Wave 2 Phase 1 Implemented + REQ back-link | Link grep in compose test |
| SC-BPL-INDEX | Client development index Quick reads | Contract test link |
| SC-BPL-CITDP | citdp-policy law-file literacy pointer | Marker in compose test |
| SC-BPL-PARENT-REGRESSION | Parent tests-checker compose test green | `tests-checker-claim-compose-doc.test.mjs` |
| SC-BPL-TRACE | `tied_validate_consistency` | MCP validate |

---

## 5. refine-plan / build-plan boundary

**Completed (refine-plan 2026-11-18):**

- PLAN (slices A–G), CITDP working wrapper, IMPL working pseudo-code, test-strategy, tracker, session-handoff
- Slice F citdp-policy bullet **in scope**; vocab RECORD **deferred v2**

**Completed (build-plan 2026-11-18):** Slices A–G; R+A+I minted; contract tests green; CITDP persisted.

**Do next:** push when sponsor asks (commit landed in `@close-out`).

**Out of scope v1:** MCM row; Bend install; mandatory Bend; vocab LAW_FILE RECORD; client toolchain REQ; bend-lang.com body in-repo.