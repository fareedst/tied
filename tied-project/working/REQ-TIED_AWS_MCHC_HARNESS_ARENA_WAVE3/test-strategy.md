# Test strategy — REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3

**depth_tier:** `minimal`  
**gate_policy:** `advisory`

## build-plan — contract test

**File:** `tools/bootstrap/lib/aws-mchc-harness-arena-compose-doc.test.mjs`

**Guide markers:** per PLAN §3 Slice G (10 H2 sections + sibling links + `tied_verify`).

**Forbidden:** Strands replaces `tied_verify`; mandatory MCHC in stdd.

## Close

- `pseudocode_validate` on promoted IMPL sidecar
- `tied_validate_consistency` after YAML mint