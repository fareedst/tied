# Test strategy — REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3

**depth_tier:** `minimal`  
**gate_policy:** `advisory`  
**plan_phase:** `pre-implementation`  
**Primary proof:** Doc contract tests + `tied_validate_consistency` after R+A+I registration.

## refine-plan (planning artifacts)

| Check | Method | Expected |
| --- | --- | --- |
| PLAN slices A–G disposition | Manual | G OutOfScope |
| CITDP wrapper key | YAML lint | `CITDP-REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3` top-level |
| IMPL draft token comments | Manual | Every block names REQ/ARCH/IMPL |
| `pseudocode_validate` gate_mode | MCP | Pass on working sidecar — see [refine-pass1-gate-note.md](evidence/refine-pass1-gate-note.md) |
| `pre_implementation` gate | `tied_checklist_gate_validate` | **allowed:false** until build-plan slices + unit GREEN — expected |

## build-plan — Slice A contract test

**File:** `tools/bootstrap/lib/provable-attributed-proof-boundary-compose-doc.test.mjs`

**Required markers (minimum):**

- `REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3`
- `## Proof boundary`
- `## Partition table`
- `## TIED delivery mapping`
- `## Silent gap catalog`
- `## Axiom typing`
- `## Pair-read`
- `## CITDP prompt`
- `## Anti-patterns`
- `hide-this-content-addressed-trust-graph-vs-tied-agent-management.md`
- `governance-sensing-proof-boundary-compose.md`
- `Hide-This-reported`
- `not_measured`
- `tied_checklist_gate_validate`
- `tied_config_get_base_path`

**Run:** `node --test tools/bootstrap/lib/provable-attributed-proof-boundary-compose-doc.test.mjs`

## build-plan — Slice B

- Assert client-development-index Quick reads links compose guide + Hide This comparisons.

## build-plan — Slice C

- Checklist exists; links HPS authority checklist and Hide This comparison.

## build-plan — Slice D

- `citdp-policy.md` contains provable/attributed or partition guidance near change_definition.

## build-plan — Slice E

- Hide This comparison phased table Phase 1 **Implemented**; metadata links REQ token.
- OGS compose Pair-read includes Hide This + provable-attributed guide paths.

## build-plan — Slice F

| Check | Expected |
| --- | --- |
| `pseudocode_validate` IMPL gate_mode | Pass |
| `tied_validate_consistency` | Pass (graph for this REQ) |
| Doc contract test | Green |

## Explicit non-tests

- No SBOM validator, no Sigstore integration tests, no supply-chain walker score fixtures.