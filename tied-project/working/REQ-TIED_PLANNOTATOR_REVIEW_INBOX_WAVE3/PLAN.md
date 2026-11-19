# Implementation plan — Plannotator review & Inbox Wave 3 (sponsor review plane compose)

| Field | Value |
| --- | --- |
| **request_token** | `REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3` |
| **working_slug** | `REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3` |
| **Primary source** | [plannotator-review-inbox-vs-tied-agent-management.md](../../../docs/comparisons/plannotator-review-inbox-vs-tied-agent-management.md) |
| **Stub capture** | [plannotator-review-inbox.md](../../../docs/comparisons/plannotator-review-inbox.md) |
| **DOC outreach** | [DOC-PLANNOTATOR-REVIEW-INBOX-COMPARISON](../DOC-PLANNOTATOR-REVIEW-INBOX-COMPARISON/PLAN-refine-pass1.md) |
| **Compose pattern** | [REQ-TIED_META_ASTRYX_DESIGN_SYSTEM_WAVE3](../REQ-TIED_META_ASTRYX_DESIGN_SYSTEM_WAVE3/PLAN.md) (dual-plane doc) |
| **CITDP (working)** | [CITDP-REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3.yaml](CITDP-REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3.yaml) → persist `tied-project/citdp/` at build-plan |
| **Tracker** | [checklist-tracker.yaml](checklist-tracker.yaml) |
| **Test strategy** | [test-strategy.md](test-strategy.md) |
| **IMPL draft (working)** | [IMPL-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3-pseudocode.md](IMPL-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3-pseudocode.md) |
| **Linked refine plan** | [.cursor/plans/plannotator_wave_3_doc_11b4c6e9.plan.md](../../../../.cursor/plans/plannotator_wave_3_doc_11b4c6e9.plan.md) |
| **depth_tier** | `minimal` |
| **gate_policy** | `advisory` |
| **methodology_surface_change_class** | `none` |
| **Operator interruption budget** | New compose guide + taxonomy slice + checklist + contract test; **no** MCM row; **no** Plannotator install |
| **plan_phase** | `implemented` |
| **program_phase** | `build-plan-complete` (2026-11-18) |

---

## 1. Refine (Touchpoint 1 — RESOLVE)

### Intent authority

- **Sponsor intent:** Wave 3 **Phase 1** from Plannotator × TIED — **sponsor review plane** literacy (hooks, browser approve/deny, Inbox, dual MCP) vs TIED **platform-adjacent gates** and YAML authority.
- **refine-plan resolution (2026-11-18):**

| Item | Resolution |
| --- | --- |
| Dedicated `plannotator-sponsor-review-plane-compose.md` + taxonomy section | **Approved** |
| MCM §2 row | **OutOfScope v1** |
| Plannotator in **`tied-install.sh`** | **Rejected** |
| Browser approve / Inbox as **`tied_verify`** | **Rejected** |
| Client hook + Inbox bridge REQ | **OutOfScope** (client repo) |
| Pilot refine-plan-only (Wave 2 Phase 4) | **Defer** post-doc |
| `citdp-policy.md` bullet | **OutOfScope v1** (compose § CITDP prompt sufficient) |
| Mint tokens at build-plan | **Approved** |

- **Distinct from Meta Astryx W3:** Astryx owns product DS instruction + vibe-tests; Plannotator owns **human review UI** for plans/diffs/inbox across harnesses.
- **Distinct from Traefik:** Traefik owns three-layer **seam** vocabulary; Plannotator owns **sponsor review plane** between Layer 1 harness and Layer 3 governance.

### RESOLVE table

| Plannotator / informal | TIED preferred term / surface | Notes |
| --- | --- | --- |
| **Approve in browser** | Sponsor **reversible choice** | Not **`tied_checklist_gate_validate`** |
| **Plan hook** | **`refine-plan`** + linked `PLAN.md` | **Composable** |
| **Inbox queue** | **`tied_sponsor_questions`** when scope binds | **Composable** |
| **Plannotator MCP** | External MCP plane | **Tension** vs TIED YAML MCP |
| **LGTM** | Informal; gate JSON required | **Tension** |
| **Encrypted share link** | Sponsor **costly choice** egress | [working-artifact-placement](../../../tied-bundle/docs/working-artifact-placement.md) |
| **Installer** | Client harness policy | **Explicit non-adoption** in stdd |

**PRELOAD:** [sponsor-agent-relationship.md](../../vocab/sponsor-agent-relationship.md), [harness-platform-taxonomy.md](../../vocab/harness-platform-taxonomy.md), [external-investigation-mcp.md](../../vocab/external-investigation-mcp.md).

**Compose authority:** `REQ-TIED_EXTERNAL_SERVICE_COMPARISON`, `REQ-TIED_HARNESS_PLATFORM_SEAM`, `REQ-TIED_PRE_HANDOFF_VERIFICATION_CHARTER`; related `REQ-TIED_META_ASTRYX_DESIGN_SYSTEM_WAVE3`, `REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3`.

### Consequence ladder (plan phase)

| Decision | Classification |
| --- | --- |
| Slices A–G | **Reversible** |
| Sponsor review plane taxonomy subsection | **Reversible** |
| MCM row | **OutOfScope v1** |
| Mandatory Plannotator | **Rejected** |

---

## 2. Compose-don't-replace contract

| Harness-adjacent review literacy | Platform-adjacent authority |
| --- | --- |
| Readable plan/diff markup for sponsor | REQ/ARCH/IMPL + tests |
| Non-blocking Inbox threads | Checklist **pre_implementation** when enrolled |
| Vendor hooks on exit plan mode | **`refine-plan`** disk artifacts in git |
| **Plannotator-reported** UX metrics | **`not_measured`** |

---

## 3. Phased slices (`@build-plan`)

### Slice A — `plannotator-sponsor-review-plane-compose.md`

**Path:** `tied-bundle/docs/plannotator-sponsor-review-plane-compose.md`

Contract H2 sections: Proof boundary; Scope slice; Plan hooks vs refine-plan; Inbox and tied_sponsor_questions; Dual MCP seam; Sharing and working artifacts; Pair-read; CITDP prompt; Anti-patterns.

**Forbidden patterns (contract test):** approve **replaces** `tied_checklist_gate_validate`; mandatory Plannotator in stdd.

### Slice B — Operator checklist

**Path:** `tied-project/working/REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3/sponsor-review-plane-operator-checklist.md`

Five minimum rows per test-strategy.

### Slice C — Taxonomy extension

**Path:** `tied-project/vocab/harness-platform-taxonomy.md` — **## Sponsor review plane (Plannotator compose)** after DS agent plane; index entries.

### Slice D — Client development index

Quick reads row: Plannotator comparison + compose anchor.

### Slice E — Comparison reciprocals

Phase **1** **Implemented** + REQ; stub Notes → compose.

### Slice F — Contract test

`tools/bootstrap/lib/plannotator-sponsor-review-plane-compose-doc.test.mjs`

### Slice G — DOC handoff

`DOC-PLANNOTATOR-REVIEW-INBOX-COMPARISON/evidence/add-feature-handoff.md`

---

## 4. Draft satisfaction criteria

| ID | Criterion | Metric |
| --- | --- | --- |
| SC-PRI-GUIDE | Compose H2 sections | `plannotator-sponsor-review-plane-compose-doc.test.mjs` |
| SC-PRI-TAXONOMY | Taxonomy subsection + index | Same test |
| SC-PRI-CHECKLIST | Sponsor review plane checklist | Same test |
| SC-PRI-INDEX | client-development-index row | Same test |
| SC-PRI-COMPARE | Phase 1 Implemented + REQ link | Same test |
| SC-PRI-TRACE | `tied_validate_consistency` | MCP |

---

## 5. refine-plan / build-plan boundary

**Completed (refine-plan 2026-11-18):** PLAN, CITDP draft, IMPL draft, test-strategy, tracker, handoffs.

**Completed (build-plan 2026-11-18):** Slices A–G; R+A+I minted; contract test green; CITDP persisted.

**Do next:** push when sponsor asks (commit landed in `@close-out`).

**Out of scope v1:** MCM row; tied-install Plannotator; citdp-policy bullet; client hook REQ.