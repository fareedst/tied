# Test strategy — REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3

**depth_tier:** `minimal`  
**gate_policy:** `advisory`  
**Primary proof:** Unit tests in `mcp-server` + compose contract test + `tied_validate_consistency` after R+A+I registration.

## refine-plan (planning artifacts)

| Check | Method | Expected |
| --- | --- | --- |
| PLAN slices A–H disposition | Manual | Matrix OutOfScope; fail_on_variance_gaps Defer |
| CITDP wrapper key | YAML lint | `CITDP-REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3` top-level |
| IMPL draft token comments | Manual / MCP | Every block names REQ/ARCH/IMPL |
| pre_implementation gate | `tied_checklist_gate_validate` | **allowed:false** until build-plan RED/GREEN — [refine-pass1-gate-note.md](evidence/refine-pass1-gate-note.md) |

## build-plan — Slice B (RED first)

**File:** `mcp-server/src/request-evidence-envelope/deployment-variance-patch.test.ts`

| Case | Assert |
| --- | --- |
| Bootstrap envelope | Patch creates file when missing |
| Upsert | Same `record_id` replaces record |
| Revision | Monotonic `envelope_meta.revision` |
| Conflict | `expected_revision` mismatch returns error |

**Run:** `cd mcp-server && npx tsx --test src/request-evidence-envelope/deployment-variance-patch.test.ts`

## build-plan — Slice A/C (advisory validate)

**File:** extend `request-evidence-envelope.test.ts`

| Case | Assert |
| --- | --- |
| Outreach label empty locator | Warn gap `deployment_variance_missing_observed_locator` |
| drift without locator | Warn `deployment_variance_drift_without_locator` |
| Missing optional array | `ok:true` shape validate |
| Heuristic outreach | Labels containing `DeFragment-reported` trigger locator rule |

## build-plan — Slice G contract test

**File:** `tools/bootstrap/lib/defragment-deployment-variance-envelope-compose-doc.test.mjs`

**Required markers (minimum):**

- `REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3`
- `## Proof boundary`
- `## Record shape`
- `## When to patch`
- `## Label mapping`
- `## Anti-patterns`
- `## Pair-read`
- `## CITDP prompt`
- `defragment-simplifying-genai-technology-deployment-vs-tied-agent-management.md`
- `defragment-provenance-labels-compose.md`
- `pre-handoff-verification-charter.md`
- `tied_checklist_gate_validate`
- `not_measured`
- `deployment_context_variances`

**Run:** `node --test tools/bootstrap/lib/defragment-deployment-variance-envelope-compose-doc.test.mjs`

## build-plan — MCP surface

- Tool listed in `tool-profiles.ts`
- Optional: `request-evidence-envelope.mcp.test.ts` round-trip

## build-plan — close-out

| Check | Expected |
| --- | --- |
| `pseudocode_validate` IMPL gate_mode | Pass |
| `tied_validate_consistency` | Pass |
| TS project build / lint for touched files | Green |

## Regression boundaries

- Do not change default validate blocking for unrelated gaps
- Do not mint envelope v2 schema version
- No foreign verifier execution

## Security

- Patch tool refuses paths outside `project_root`
- No auto-ingest of external URLs into envelope records