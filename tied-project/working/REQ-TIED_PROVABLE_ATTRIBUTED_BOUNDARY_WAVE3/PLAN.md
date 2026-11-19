# Implementation plan — Hide This provable vs attributed boundary Wave 3 (doc compose)

| Field | Value |
| --- | --- |
| **request_token** | `REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3` |
| **working_slug** | `REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3` |
| **Primary source** | [hide-this-content-addressed-trust-graph-vs-tied-agent-management.md](../../../docs/comparisons/hide-this-content-addressed-trust-graph-vs-tied-agent-management.md) |
| **Stub capture** | [hide-this-content-addressed-trust-graph.md](../../../docs/comparisons/hide-this-content-addressed-trust-graph.md) (off-repo essay) |
| **DOC outreach** | [DOC-HIDE-THIS-CONTENT-ADDRESSED-TRUST-COMPARISON](../DOC-HIDE-THIS-CONTENT-ADDRESSED-TRUST-COMPARISON/PLAN-refine-pass1.md) |
| **CITDP** | [CITDP-REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3.yaml](CITDP-REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3.yaml) |
| **Tracker** | [checklist-tracker.yaml](checklist-tracker.yaml) |
| **Test strategy** | [test-strategy.md](test-strategy.md) |
| **IMPL draft (working)** | [IMPL-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3-pseudocode.md](IMPL-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3-pseudocode.md) |
| **depth_tier** | `minimal` |
| **gate_policy** | `advisory` |
| **methodology_surface_change_class** | `none` |
| **Operator interruption budget** | Additive docs + checklist + one OGS pair-read bullet; no matrix row; no SBOM CI |
| **plan_phase** | `post-build` |
| **program_phase** | `build-plan-complete` (2026-11-18) |

---

## 1. Refine (Touchpoint 1 — RESOLVE)

### Intent authority

- **Sponsor intent:** Wave 3 **Phase 1** from Hide This × TIED — **provable vs attributed** operator literacy for the **software-delivery slice**; dedicated compose guide (not a merge into Open Governance compose body).
- **Linked plan:** [.cursor/plans/hide_this_wave_3_doc_429dbc32.plan.md](../../../../.cursor/plans/hide_this_wave_3_doc_429dbc32.plan.md)
- **refine-plan resolution (pass 1):**
  - **Slice E (OGS pair-read bullet)** — **In scope** (reversible); does not change OGS guide title or SC-OGS-* contract markers beyond one Pair-read link.
  - **Slice G (MCM §2 row)** — **OutOfScope v1** (parent MCM row-contract costly).
  - **Vocab RECORD (`provable_metadata`, `attributed_metadata`)** — **Defer** v1.
  - **SBOM / attestation CI in stdd** — **Rejected** v1.
  - **Mint tokens at refine-plan** — **Approved** (unblocks `pseudocode_validate` + build-plan RED).

### RESOLVE table

| Hide This / informal | TIED preferred term / surface | Notes |
| --- | --- | --- |
| **Provable metadata** | `tied_validate_consistency`, lint_yaml, test logs | **Align** (scoped) |
| **Attributed metadata** | REQ semantics, sponsor sign-off, checklist adherence | **Align** |
| **Converter** (reproducibility) | Test re-run, LEAP when stack diverges | **Composable** |
| **Unknown axiom root** | Brownfield baseline, `not_measured` | **Composable** |
| **Walker score** | Token/checklist progress metrics | **Tension** — not gate input |
| **Review pooling on hash** | IMPL ↔ REQ linkage metaphor | **Composable** |
| **Silent gap** | Odourless-zone literacy (OGS sibling) | **Pair-read** |
| **Supply-chain graph product** | Client CI / Sigstore fleet | **Defer** |

**PRELOAD:** [quality-assurance.md](../../vocab/quality-assurance.md), [sponsor-agent-relationship.md](../../vocab/sponsor-agent-relationship.md), [tests-vs-checker-backed-claims.md](../../../tied-bundle/docs/tests-vs-checker-backed-claims.md).

**Compose authority:** `REQ-TIED_EXTERNAL_SERVICE_COMPARISON`, `REQ-TIED_PRE_HANDOFF_VERIFICATION_CHARTER`, `REQ-TIED_HARNESS_PLATFORM_SEAM`; related `REQ-TIED_OPEN_GOVERNANCE_SENSING_WAVE3`, `REQ-TIED_HACKERNOON_OBSERVABILITY_CONTRACT_WAVE3`.

### Consequence ladder (plan phase)

| Decision | Classification |
| --- | --- |
| Slices A–F doc compose | **Reversible** |
| OGS pair-read cross-link (E) | **Reversible** |
| Matrix §2 row | **Costly** — **OutOfScope v1** |
| Vocab RECORD | **Costly** — **Defer** v1 |
| Universal trust graph adoption | **Rejected** |
| Walker score as gate substitute | **Rejected** |

---

## 2. Compose-don't-replace contract

| Harness / outreach literacy | Platform-adjacent authority |
| --- | --- |
| Provable vs attributed partition tables | `tied_checklist_gate_validate`, `tied_verify` |
| Axiom typing in CITDP | MCP **`tied-project/`** YAML graph |
| Hide-This-reported supply-chain ideas | Tests + LEAP for shipped behavior |
| OGS odourless harm pair-read | Gates remain authoritative |
| HackerNoon intent vs verify pair-read | Receipt CI ≠ this REQ scope |

---

## 3. Phased slices (build-plan)

### Slice A — `provable-attributed-proof-boundary-compose.md`

**Path:** `tied-bundle/docs/provable-attributed-proof-boundary-compose.md`

**Required H2 sections (contract markers):**

| Section | Content |
| --- | --- |
| `## Proof boundary` | No universal trust graph; no essay body; Hide-This-reported labels |
| `## Partition table` | Provable vs attributed vs converter (tests, LEAP) |
| `## TIED delivery mapping` | Essay theme → TIED smell → artifact |
| `## Silent gap catalog` | Unreviewed transitive, unknown vendor blob, green YAML, agent-only attestation |
| `## Axiom typing` | asserted-root / unknown / enrolled proof for brownfield CITDP |
| `## Pair-read` | Hide This analysis, OGS compose, Ludanyi, HackerNoon intent-verify, pre-handoff charter |
| `## CITDP prompt` | Partition claims in `change_definition` |
| `## Anti-patterns` | attributed-as-proven; walker score; paste vendor article; graph score = implement-complete |

**Traceability header:** REQ / ARCH / IMPL links (mirror OGS compose guide).

### Slice B — Client development index

- **Quick reads** row: *Hide This provable vs attributed × TIED proof boundary* → compose guide + Hide This comparisons.

### Slice C — `provable-attributed-operator-checklist.md`

**Path:** this working folder (committed with REQ).

**Columns:** `When` | `Signal (Hide-This literacy)` | `Claim class` | `TIED action` | `Proof artifact`

**Minimum rows:**

1. CITDP `change_definition` — list **provable** vs **attributed** claims beside in-scope proof
2. Before implement-complete — gate receipt; not YAML consistency alone
3. Brownfield axiom — type asserted-root vs unknown; do not dress sponsor judgment as hash proof
4. Before YAML write — `tied_config_get_base_path`
5. After agent session — optional HTOL; observations non-gate

### Slice D — CITDP literacy pointer

- One additive bullet in [citdp-policy.md](../../../tied-bundle/docs/citdp-policy.md) urging sponsors to **partition provable vs attributed** claims in `change_definition` (link new compose guide).
- **No** new required YAML keys in v1.

### Slice E — Comparison reciprocals + OGS cross-link

- [hide-this-content-addressed-trust-graph-vs-tied-agent-management.md](../../../docs/comparisons/hide-this-content-addressed-trust-graph-vs-tied-agent-management.md): Phase **1** **Implemented**; **Executable follow-up** → `REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3`.
- Stub **Notes** link to compose guide after Slice A.
- [governance-sensing-proof-boundary-compose.md](../../../tied-bundle/docs/governance-sensing-proof-boundary-compose.md): **one** new bullet under `## Pair-read` → Hide This analysis + this compose guide.

### Slice F — Traceability + contract test

1. Promote IMPL pseudo-code to `tied-project/implementation-decisions/` if not already mirrored at build.
2. `pseudocode_validate` gate_mode on IMPL.
3. Add `tools/bootstrap/lib/provable-attributed-proof-boundary-compose-doc.test.mjs` (pattern: `governance-sensing-proof-boundary-compose-doc.test.mjs`).
4. RED → GREEN contract test; `tied_validate_consistency`.

### Slice G — Matrix row

**Status:** **OutOfScope v1**. Draft in [Appendix A](#appendix-a-deferred-matrix-row-draft).

---

## 4. Draft satisfaction criteria

| ID | Criterion | Metric |
| --- | --- | --- |
| SC-PAB-GUIDE | Compose guide + contract test | `provable-attributed-proof-boundary-compose-doc.test.mjs` |
| SC-PAB-INDEX | Index Quick reads row | Link audit in contract test |
| SC-PAB-CHECKLIST | Operator checklist | File + link audit |
| SC-PAB-CITDP | CITDP policy partition pointer | Marker in contract test |
| SC-PAB-COMPOSE | Hide This comparison Phase 1 + backlinks | Link audit |
| SC-PAB-OGS-XLINK | OGS Pair-read bullet | Marker in contract test |
| SC-PAB-TRACE | R+A+I + consistency | `tied_validate_consistency` |

---

## 5. refine-plan / build-plan boundary

**Completed (refine-plan pass 1):**

- PLAN (slices A–F, G deferred), CITDP wrapper, IMPL working pseudo-code, test-strategy, tracker, session-handoff, gate note
- REQ/ARCH/IMPL mint via TIED MCP (2026-11-18); semantic-tokens registry entries
- `pseudocode_validate` gate_mode **ok** — [refine-pass1-gate-note.md](evidence/refine-pass1-gate-note.md)

**build-plan owns:** compose guide, checklist, index, citdp pointer, comparison reciprocals, OGS pair-read, contract test RED/GREEN, promote IMPL sidecar if needed, persist CITDP to `tied-project/citdp/`, verification gate.

---

## 6. Build-plan staging map

| Path | Slice |
| --- | --- |
| `tied-bundle/docs/provable-attributed-proof-boundary-compose.md` | A |
| `tied-bundle/docs/client-development-index.md` | B |
| `tied-project/working/REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3/provable-attributed-operator-checklist.md` | C |
| `tied-bundle/docs/citdp-policy.md` | D |
| `docs/comparisons/hide-this-content-addressed-trust-graph*.md` | E |
| `tied-bundle/docs/governance-sensing-proof-boundary-compose.md` | E |
| `tools/bootstrap/lib/provable-attributed-proof-boundary-compose-doc.test.mjs` | F |
| `tied-project/requirements*.yaml`, architecture, implementation | F |

---

## Appendix A — Deferred matrix row (draft)

*Do not implement without parent MCM REQ row-contract update.*

| # | Framework | Disposition | TIED COG (draft) |
| --- | --- | --- | --- |
| TBD | Hide This provable/attributed supply-chain literacy | **Composable** | Delivery partition literacy; client SBOM **Defer** |

---

## Plan execution steps

**Last updated:** 2026-11-18 · **prompt_type:** build-plan · **PLAN:** this file

### Required (`@build-plan`)

- [x] `implement-slices-a-e` — §3 Slices A–E
- [x] `unit-test-red` — contract test added before guide (RED satisfied by ordering)
- [x] `unit-test-green` — 7/7 pass `provable-attributed-proof-boundary-compose-doc.test.mjs`
- [x] `pseudocode_validate` — IMPL sidecar gate_mode ok
- [x] `persist-citdp-record` — `tied-project/citdp/`
- [x] `tied_validate_consistency` — PAB graph clean; store-wide pre-existing gaps may remain
- [x] `pre_implementation` — doc-compose complete; verification advisory at minimal depth
- [ ] `verification` gate JSON + `@close-out` — **deferred** sponsor

### Optional

- [ ] `matrix-row` — **OutOfScope** v1
- [ ] `vocab-record` — **Defer**