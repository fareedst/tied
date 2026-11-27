# PLAN — Agent–Web Application Semantic Coordination (read-only slice)

**Request token:** REQ-AGENT_WEB_SEMANTIC_COORDINATION
**Source spec:** Conceptual baseline 1.0 (attributes A01–A14, features F01–F16, behaviors B01–B16, results R01–R12, distinctions D01–D10, open questions Q01–Q10). Status in source: proposed, not implemented.
**plan_phase:** pre-implementation
**Depth / gate:** `depth_tier: minimal` · `gate_policy: advisory`
**Prompt type:** refine-plan (plan mode; no RED tests, no product code)

---

## 1. Context

The spec defines a machine-readable coordination interface through which a web application publishes its semantic state (facts, history, pending work, transitions, outcomes) so an agent does not have to infer them from rendered HTML.

This repository is the TIED methodology repo. It has no web application and no existing REQ covers this area. Sponsor answers (recorded during Refine):

| Question | Answer |
|---|---|
| Deliverable | TIED requirements + design (REQ/ARCH/IMPL records, design doc, test strategy). No product code. |
| First slice | Read-only observation. Controlled execution (F15, B08–B12) is deferred. |
| Target app | None. The contract is specified independent of any application. |

## 2. Refine outcome (RESOLVE)

- **Ambiguity:** cleared by the sponsor answers above. No open terms remain that block planning.
- **Vocabulary:** new concepts (snapshot, history window, pending register, consistency boundary, continuation, gap) are to be RECORDED in the owning layer under `tied-project/vocab/` during build-plan, not during this leaf.
- **Adversarial depth:** `minimal`. Rationale: a specification artifact, not behavior-changing code. `integrated` activation is not required.
- **Gate policy:** `advisory`. A RED `pre_implementation` result is expected in plan mode and is not a plan failure.

## 3. Scope

**In scope (read-only slice):**

| Surface | Spec items | Proposed REQ token |
|---|---|---|
| Snapshot and application identity | F01, F02, F03, A07, A08, B01 | `REQ-ACW-SNAPSHOT` |
| Present-truth explanation and provenance | B02, F13, D01, D02, R05 | `REQ-ACW-PRESENT_TRUTH` |
| Recent causal history | F07, B03, R02, D09 | `REQ-ACW-HISTORY` |
| Pending-work register | F09, B04, D05–D08 | `REQ-ACW-PENDING_WORK` |
| Error and exception register | F10, A09 | `REQ-ACW-ERRORS` |
| Versioned change feed and gap signalling | F08, A05, B06, B15 | `REQ-ACW-CHANGES` |
| Bounded detail queries | F14, B07, A04 | `REQ-ACW-DETAILS` |
| Capability index (descriptions only) | A10, F05, B05, D03, D04 | `REQ-ACW-CAPABILITY_INDEX` |
| UI-state correspondence and continuity | F11, B14, F16 | `REQ-ACW-CONTEXT_CONTINUITY` |
| Observation-only security boundary | A11, B08, Q09 | `REQ-ACW-SECURITY` |

**Deferred (token reserved, not built):**

| Surface | Spec items | Token |
|---|---|---|
| Controlled execution and lifecycle | F15, B08–B12, D05–D06, Q06 | `REQ-ACW-EXECUTION` |
| Subscription mechanism | Q04 | (ARCH open item) |
| Transport and browser integration | Q05, A14 | (ARCH open item) |

**Out of scope:** product code, RED tests, a target application binding, any change to `tied-bundle/` (read-only per [PROC-TIED_METHODOLOGY_READONLY]).

**Coverage rule:** cross-cutting attributes (A01–A14), behaviors B16, and results R01–R12 are not standalone REQs. Each becomes an acceptance criterion on the REQ it most closely governs, or an ARCH property. Each R-result must trace to at least one REQ.

## 4. Approach

1. **Requirements.** Author the REQ set above in `tied-project/requirements/` via the tied-yaml MCP tools (never by hand-editing index or detail YAML). Confirm the base path first with `tied_config_get_base_path`.
2. **Architecture.** Record ARCH decisions that resolve the read-only open questions:
   - Q01 minimum snapshot = identity + context + facts + workflow + pending + errors + version (spec §5).
   - Q03 identity and consistency = stable entity IDs, monotonic snapshot version, declared consistency boundary, disclosed cross-source partiality.
   - Q07 compact causal events = each event carries cause, prior/new state, and operation ID.
   - Q02 standard vs extension = name a standardized core; mark app-specific extensions explicitly.
   - Q10 ordering = read-only observation first (this slice).
   - Deferred and recorded as open: Q04, Q05, Q06.
3. **Implementation decisions.** Contract-level IMPL only: the shape of each surface, with `essence_pseudocode` per [PROC-IMPL_PSEUDOCODE_TOKENS]. No application code.
4. **CITDP.** Persist the CITDP only after implementation, per the template's `persist-citdp-record` step. A draft is not required in this leaf.
5. **Test strategy.** Designed in `test-strategy.md` (see that file). No RED tests in this leaf.

## 5. Plan execution steps

Mirrored in `evidence/session-handoff.md` § Plan execution steps.

**Required (blocking; build-plan executes):**
- `author-req-set` — create `REQ-ACW-*` records (§3 table), validated with `lint_yaml` and `tied_validate_consistency`.
- `author-arch-decisions` — record the ARCH decisions in §4.2.
- `author-impl-decisions` — record contract-level IMPL with pseudo-code sidecars.
- `vocab-record` — add the new terms to `tied-project/vocab/` and register tokens in `semantic-tokens.yaml`.
- `test-strategy-review` — confirm `test-strategy.md` covers every distinction and open question listed in §6.

**Optional (non-blocking):**
- `reserve-execution-req` — create `REQ-ACW-EXECUTION` as a deferred record so the token is reserved.

**Recommendations (advice, not obligations):**
- Pick one reference application later to bind the contract (Q08 evidence). Recorded as a costly choice for the sponsor; not decided here.

## 6. Traceability check (verification of this plan)

- Every F01–F16, B01–B16, and D01–D10 item is mapped in §3 to a REQ, or is explicitly deferred.
- Every R01–R12 result is covered by at least one REQ acceptance criterion.
- Every Q01–Q10 question is either resolved in an ARCH/IMPL record or listed as open (§4.2).

## 7. Verification (for build-plan)

1. `tied_config_get_base_path` resolves to this repository's `tied-project/`.
2. `lint_yaml` passes on each changed YAML file.
3. `tied_validate_consistency` passes, with REQ → ARCH → IMPL links resolving.
4. Advisory `tied_checklist_gate_validate` (`phase: pre_implementation`) is run and its diagnostics are recorded in the handoff.
5. The traceability check in §6 is re-run against the authored records.

## 8. Risks and open items

- **Scope risk (medium):** the spec is broad (≈40 items). Mitigation: §3 restricts the first increment to read-only; execution is deferred.
- **Drift risk (medium):** the spec is conceptual, so requirements could drift from behavior once an app exists. Mitigation: R12 contract tests and Q08 criteria are in `test-strategy.md`.
- **Binding open:** no target application. Contract remains app-independent until the sponsor names one.

## 9. Prior-draft corrections

The earlier draft (linked plan) proposed writing REQ/ARCH/IMPL records during the planning step. This leaf is plan-only, so those writes are moved to the required `author-*` steps in §5 for build-plan. No records were written in this leaf.
