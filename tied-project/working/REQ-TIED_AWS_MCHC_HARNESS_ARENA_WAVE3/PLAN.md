# Implementation plan — AWS MCHC harness arena Wave 3 (doc compose)

| Field | Value |
| --- | --- |
| **request_token** | `REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3` |
| **working_slug** | `REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3` |
| **Primary source** | [aws-multi-coding-harness-compare-vs-tied-agent-management.md](../../../docs/comparisons/aws-multi-coding-harness-compare-vs-tied-agent-management.md) |
| **Stub capture** | [aws-multi-coding-harness-compare.md](../../../docs/comparisons/aws-multi-coding-harness-compare.md) |
| **DOC outreach** | [DOC-AWS-MULTI-CODING-HARNESS-COMPARE-COMPARISON](../DOC-AWS-MULTI-CODING-HARNESS-COMPARE-COMPARISON/PLAN-refine-pass1.md) |
| **CITDP (working)** | [CITDP-REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3.yaml](CITDP-REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3.yaml) → persist `tied-project/citdp/` at build-plan |
| **Tracker** | [checklist-tracker.yaml](checklist-tracker.yaml) |
| **Test strategy** | [test-strategy.md](test-strategy.md) |
| **IMPL draft (working)** | [IMPL-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3-pseudocode.md](IMPL-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3-pseudocode.md) |
| **depth_tier** | `minimal` |
| **gate_policy** | `advisory` |
| **methodology_surface_change_class** | `none` |
| **Operator interruption budget** | Compose guide + taxonomy + HMEP slice + checklist + contract test; **no** MCM row; **no** MCHC in tied-install |
| **plan_phase** | `implemented` |
| **program_phase** | `build-plan-complete` (2026-11-18) |

---

## 1. Refine (Touchpoint 1 — RESOLVE)

### Intent authority

- **Sponsor intent:** Wave 3 **Phase 1** from MCHC × TIED — **external harness arena** literacy (three-harness bench, Strands evals, approval mailboxes) vs TIED **`tied_verify`** and checklist gates.

| Item | Resolution |
| --- | --- |
| `aws-mchc-harness-arena-compose.md` + taxonomy + HMEP slices | **Approved** |
| MCM §2 row | **OutOfScope v1** |
| MCHC in **`tied-install.sh`** | **Rejected** |
| Strands pass as **`tied_verify`** | **Rejected** |
| Client HMEP ingest REQ | **OutOfScope** (client repo) |
| AgentCore pilot (Wave 2 Phase 4) | **Defer** post-doc |
| Mint tokens at build-plan | **Approved** |

**PRELOAD:** [harness-platform-taxonomy.md](../../vocab/harness-platform-taxonomy.md), [harness-model-eval.md](../../vocab/harness-model-eval.md), [sponsor-agent-relationship.md](../../vocab/sponsor-agent-relationship.md).

**Compose authority:** `REQ-TIED_EXTERNAL_SERVICE_COMPARISON`, `REQ-TIED_HARNESS_PLATFORM_SEAM`, `REQ-TIED_PRE_HANDOFF_VERIFICATION_CHARTER`, `REQ-TIED_HARNESS_MODEL_EVAL_PLATFORM`.

---

## 2. Compose-don't-replace contract

| Harness-adjacent arena literacy | Platform-adjacent authority |
| --- | --- |
| Three-harness empirical compare | REQ/ARCH/IMPL + tests |
| Strands report for Kaizen | **`tied_checklist_gate_validate`** |
| **`AUTO_APPROVE`** client choice | Sponsor costly-choice ladder |
| **AWS-reported** arena metrics | **`not_measured`** |

---

## 3. Phased slices (`@build-plan`)

### Slice A — `aws-mchc-harness-arena-compose.md`

**Path:** `tied-bundle/docs/aws-mchc-harness-arena-compose.md`

Contract H2 sections per test-strategy.

### Slice B — Operator checklist

**Path:** `tied-project/working/REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3/harness-arena-operator-checklist.md`

### Slice C — Taxonomy extension

**Path:** `tied-project/vocab/harness-platform-taxonomy.md` — **External harness arena (MCHC compose)**

### Slice D — HMEP vocab extension

**Path:** `tied-project/vocab/harness-model-eval.md` — **External harness arena (MCHC compose)**

### Slice E — Client development index

Quick reads row.

### Slice F — Comparison reciprocals

Phase **1** **Implemented** + REQ; stub Notes → compose.

### Slice G — Contract test

`tools/bootstrap/lib/aws-mchc-harness-arena-compose-doc.test.mjs`

### Slice H — DOC handoff

`DOC-AWS-MULTI-CODING-HARNESS-COMPARE-COMPARISON/evidence/add-feature-handoff.md`

---

## 4. Draft satisfaction criteria

| ID | Criterion | Metric |
| --- | --- | --- |
| SC-MCHC-GUIDE | Compose H2 sections | `aws-mchc-harness-arena-compose-doc.test.mjs` |
| SC-MCHC-TAXONOMY | Taxonomy subsection + index | Same test |
| SC-MCHC-HMEP | HMEP subsection + REQ link | Same test |
| SC-MCHC-CHECKLIST | Harness arena checklist | Same test |
| SC-MCHC-INDEX | client-development-index row | Same test |
| SC-MCHC-COMPARE | Phase 1 Implemented + REQ link | Same test |
| SC-MCHC-TRACE | `tied_validate_consistency` | MCP |

---

## 5. refine-plan / build-plan boundary

**Completed (refine-plan 2026-11-18):** PLAN, CITDP draft, IMPL draft, test-strategy, tracker.

**Completed (build-plan 2026-11-18):** Slices A–H; R+A+I minted; contract test green; CITDP persisted.

**Do next:** `@close-out` when sponsor asks (commit deferred).

**Out of scope v1:** MCM row; tied-install MCHC; AgentCore pilot; HMEP ingest REQ in stdd.