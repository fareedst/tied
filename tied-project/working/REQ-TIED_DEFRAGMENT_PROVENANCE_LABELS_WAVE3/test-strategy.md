# Test strategy — REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3

**depth_tier:** `minimal`  
**gate_policy:** `advisory`  
**Primary proof:** Doc contract tests + `tied_validate_consistency` after R+A+I registration.

## refine-plan (planning artifacts)

| Check | Method | Expected |
| --- | --- | --- |
| PLAN slices A–G disposition | Manual | H OutOfScope; external-service skill Defer |
| CITDP wrapper key | YAML lint | `CITDP-REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3` top-level |
| IMPL draft token comments | Manual | Every block names REQ/ARCH/IMPL |
| pre_implementation gate | `tied_checklist_gate_validate` | **allowed:false** until build-plan — see [refine-pass1-gate-note.md](evidence/refine-pass1-gate-note.md) |

## build-plan — Slice F contract test

**File:** `tools/bootstrap/lib/defragment-provenance-labels-compose-doc.test.mjs`

**Required markers (minimum):**

- `REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3`
- `## Proof boundary`
- `## Tier partition table`
- `## Label catalog`
- `## Reported vs observed`
- `## Anti-patterns`
- `## Pair-read`
- `## CITDP prompt`
- `defragment-genai-safety-whole-endeavor-vs-tied-agent-management.md`
- `governance-sensing-proof-boundary-compose.md`
- `provable-attributed-proof-boundary-compose.md`
- `RIG Tier B = Tier A`
- `MCP-read`
- `not_measured`
- `tied_checklist_gate_validate`
- `tied_config_get_base_path`

**Run:** `node --test tools/bootstrap/lib/defragment-provenance-labels-compose-doc.test.mjs`

## build-plan — Slice B

- Assert client-development-index Quick reads links compose guide + DeFragment comparison.

## build-plan — Slice C

- Checklist exists; links HPS authority checklist and DeFragment comparison.

## build-plan — Slice E

- `citdp-policy.md` contains Tier A/B or provenance label marker near change-definition guidance.

## build-plan — Slice D / D2

- Comparison phased/follow-up names REQ; OGS Pair-read contains `defragment-provenance-labels-compose.md`.

## build-plan — Slice G

- quality-assurance.md contains `harness claim provenance` or `MCP-read claim` preferred term row.

## build-plan — close-out slice F

| Check | Expected |
| --- | --- |
| `pseudocode_validate` IMPL gate_mode | Pass |
| `tied_validate_consistency` | Pass |
| Doc contract test | Green |

## Regression boundaries

- No new MCP gate tools; no runtime label injection.
- Do not claim DeFragment trial or RGEM effectiveness as TIED scope.

## close-out

| Check | Expected |
| --- | --- |
| verification / close_out gates | Per minimal doc-only arc |
| Vocab VALIDATE | RECORD in Slice G; reconcile before commit |