# Implementation plan — DeFragment deployment variance envelope Wave 3

| Field | Value |
| --- | --- |
| **request_token** | `REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3` |
| **working_slug** | `REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3` |
| **Primary source** | [defragment-simplifying-genai-technology-deployment-vs-tied-agent-management.md](../../../docs/comparisons/defragment-simplifying-genai-technology-deployment-vs-tied-agent-management.md) |
| **Stub capture** | [defragment-simplifying-genai-technology-deployment.md](../../../docs/comparisons/defragment-simplifying-genai-technology-deployment.md) |
| **DOC outreach** | [DOC-DEFRAGMENT-RGEM-GENAI-DEPLOYMENT-COMPARISON](../DOC-DEFRAGMENT-RGEM-GENAI-DEPLOYMENT-COMPARISON/PLAN-refine-pass1.md) |
| **Related Wave 3** | [REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3](../../requirements/REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3.yaml) (closed) |
| **CITDP** | [CITDP-REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3.yaml](CITDP-REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3.yaml) |
| **Tracker** | [checklist-tracker.yaml](checklist-tracker.yaml) |
| **Test strategy** | [test-strategy.md](test-strategy.md) |
| **IMPL draft (working)** | [IMPL-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3-pseudocode.md](IMPL-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3-pseudocode.md) |
| **Linked cursor plan** | [defragment_envelope_wave_3_9014f3bc.plan.md](../../../../.cursor/plans/defragment_envelope_wave_3_9014f3bc.plan.md) |
| **depth_tier** | `minimal` |
| **gate_policy** | `advisory` |
| **methodology_surface_change_class** | `none` |
| **Operator interruption budget** | Additive envelope field + one MCP patch tool + compose doc + contract test; no matrix row |
| **plan_phase** | `pre-implementation` |
| **program_phase** | `refine-plan-complete` (2026-11-22) |

---

## 1. Refine (Touchpoint 1 — RESOLVE)

### Intent authority

- **Sponsor intent:** Wave 3 **behavior REQ** from deployment comparison: optional `deployment_context_variances[]` on `request-evidence-envelope.v1` for **reported vs observed** and **embedded-engineer / FDE sustainment** handoff literacy — metadata + locators only.
- **refine-plan resolution (pass 1):**
  - **Slices A–G** — **In scope** (reversible).
  - **Slice H close-out** — **In scope** (consistency + TS lint).
  - **Matrix §2 row** — **OutOfScope v1** (costly).
  - **`fail_on_variance_gaps` default** — **Defer** v2 (costly).
  - **Inner artifact `deployment-handoff-receipt.v1`** — **Defer** (use locators in variance records).
  - **Mint tokens at build-plan** — **Approved** (after `pseudocode_validate` GREEN).

### RESOLVE table

| DeFragment / outreach | TIED preferred term / surface | Notes |
| --- | --- | --- |
| **FDE sustainment** | Committed `session-handoff.md` + working-folder evidence | Pair [pre-handoff-verification-charter](../../../tied-bundle/docs/pre-handoff-verification-charter.md) |
| **Reported vs observed** | `variance_status` + `observed_locator` on envelope | Pair [defragment-provenance-labels-compose](../../../tied-bundle/docs/defragment-provenance-labels-compose.md) |
| **DeFW knowledge package** | Not `tied-project/` REQ graph | **Rejected** adoption |
| **deployment_context_variances[]** | New optional envelope root field | Distinct from `independent_proofs[]` |
| **HolisticMeta pilot metrics** | **`not_measured`** in records | No effectiveness claims |

**PRELOAD:** [quality-assurance.md](../../vocab/quality-assurance.md), [sponsor-agent-relationship.md](../../vocab/sponsor-agent-relationship.md), [defragment-provenance-labels-compose.md](../../../tied-bundle/docs/defragment-provenance-labels-compose.md).

**Compose authority:** `REQ-REQUEST_EVIDENCE_ENVELOPE`, `REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3`, `REQ-TIED_SESSION_HANDOFF_SKILL`, `REQ-TIED_PRE_HANDOFF_VERIFICATION_CHARTER`.

### Consequence ladder (plan phase)

| Decision | Classification |
| --- | --- |
| Optional array + advisory warns | **Reversible** |
| MCP patch tool registration | **Reversible** |
| Compose doc + contract test | **Reversible** |
| `fail_on_variance_gaps` default on | **Costly** — **Defer** v2 |
| Matrix §2 row | **Costly** — **OutOfScope** v1 |
| DeFW / RGEM default install | **Rejected** |

---

## 2. Compose-don't-replace contract

| Harness / outreach literacy | Platform-adjacent authority |
| --- | --- |
| Variance records cite gate/test/handoff paths | `tied_checklist_gate_validate`, `tied_verify` |
| Label `reported_claim_label` per provenance compose | MCP writes only via intended **`tied-project/`** |
| FDE sustainment literacy | IMPL pseudo-code + LEAP for logic truth |
| DeFragment outreach in comparison prose | No workbook as REQ graph |

---

## 3. Phased slices (build-plan)

### Slice A — Types + advisory gap collector

**Paths:** `mcp-server/src/request-evidence-envelope/types.ts`, `deployment-variance.ts`

- Add `DeploymentContextVarianceRecord`, `DeploymentContextClass`, `VarianceStatus` enums.
- Add optional `deployment_context_variances?: DeploymentContextVarianceRecord[]` on `RequestEvidenceEnvelope`.
- Export gap codes: `deployment_variance_missing_observed_locator`, `deployment_variance_drift_without_locator`, `deployment_variance_missing_proof_boundary`.
- `collectDeploymentVarianceAdvisoryGaps(records)` — warn on outreach labels without locator; warn on `drift`/`unresolved` without locator; warn on empty `proof_boundary` when outreach label heuristics match.

### Slice B — Patch + MCP (TDD)

**Paths:** `deployment-variance-patch.ts`, `mcp-server/src/tools/index.ts`, `tool-profiles.ts`

- Mirror `patchIndependentProof` bootstrap/revision contract.
- Tool: `request_evidence_envelope_deployment_variance_patch`.
- **RED:** `deployment-variance-patch.test.ts` before implementation.

### Slice C — Validate integration

**Path:** `validate.ts`, extend `request-evidence-envelope.test.ts`

- Merge advisory gaps after `collectIndependentProofAdvisoryGaps`.
- Assert v1 envelopes without field still validate.

### Slice D — Bundle compose

**Path:** `tied-bundle/docs/defragment-deployment-variance-envelope-compose.md`

**Required H2 sections (contract test markers):**

| Section | Content |
| --- | --- |
| `## Proof boundary` | Metadata-only; no gate waiver; DeFragment **`not_measured`** |
| `## Record shape` | Field table aligned with types.ts |
| `## When to patch` | Close-out, sponsor handoff, FDE-style session end |
| `## Label mapping` | Tie to provenance compose labels |
| `## Anti-patterns` | Variance record = gate pass; paste vendor article |
| `## Pair-read` | Deployment comparison, provenance compose, pre-handoff charter, session-handoff skill |
| `## CITDP prompt` | Sponsor bullets for reported vs observed |

### Slice E — Operator checklist

**Path:** `deployment-variance-operator-checklist.md` (this working folder)

### Slice F — Outreach reciprocals

- Update deployment comparison phased table Phase 3 → REQ link.
- Add provenance compose pair-read bullet (FDE sustainment × variance envelope).

### Slice G — Client index + contract test

- Quick reads row.
- `tools/bootstrap/lib/defragment-deployment-variance-envelope-compose-doc.test.mjs`

### Slice H — R+A+I mint + close-out

- MCP mint REQ/ARCH/IMPL (build-plan start: `tied_config_get_base_path`).
- Promote IMPL sidecar; `pseudocode_validate`; `tied_validate_consistency`.
- MCP integration test row in `request-evidence-envelope.mcp.test.ts` (optional if tool surface test exists).

---

## 4. Satisfaction criteria (REQ draft — mint at build-plan)

| Id | Criterion | Metric |
| --- | --- | --- |
| SC-DDV-PATCH | Patch MCP upserts by `record_id` | `deployment-variance-patch.test.ts` |
| SC-DDV-VALIDATE | Advisory warn for outreach label without locator | `request-evidence-envelope.test.ts` |
| SC-DDV-GUIDE | Compose doc contract test | `defragment-deployment-variance-envelope-compose-doc.test.mjs` |
| SC-DDV-RECIPROCAL | Deployment comparison + provenance pair-read | Link audit in contract test |
| SC-DDV-TRACE | Consistency after YAML | `tied_validate_consistency` |

---

## 5. Explicit non-adoptions

- HolisticMeta DeFW / RGEM / EKR as envelope producers
- Default `fail_on_variance_gaps`
- DeFragment pilot hours as TIED effectiveness proof
- Replacing checklist gates

---

## Do next

**`@build-plan`** on this PLAN after sponsor confirms — mint R+A+I via TIED MCP, RED tests first, then slices A–H.