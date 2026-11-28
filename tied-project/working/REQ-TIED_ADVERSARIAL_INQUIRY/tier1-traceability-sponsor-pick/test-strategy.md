# Test strategy — Tier 1 traceability sponsor_pick

**Sub-scope:** `tier1-traceability-sponsor-pick`  
**Charter:** Clear Mode B orchestrator blockers documented in dogfood ledger `TS-AI-105`…`108`.

## Preconditions

| ID | Check |
| --- | --- |
| PRE-01 | `mcp-server` builds (`npm run build`) |
| PRE-02 | `TIED_BASE_PATH` → `tied-project/` |
| PRE-03 | Dogfood [wave1 Mode B inputs](../tied-ts-dogfood-study/evidence/wave1/) unchanged paths |

## Slices and verification

### Slice 1 — REQ-TIED_SETUP criterion ids

| Step | Action | Pass |
| --- | --- | --- |
| S1-01 | Enumerate 25 `satisfaction_criteria` rows in `requirements/REQ-TIED_SETUP.yaml` | Count = 25 |
| S1-02 | Each row has `criterion_id` (and criterion text) | `extractCriteria` preflight script or unit coverage |
| S1-03 | `lint_yaml` on REQ detail + index | valid |
| S1-04 | No criterion text/metric semantic drift | `git diff` review |

### Slice 2 — IMPL-REQUEST_EVIDENCE_ENVELOPE index link

| Step | Action | Pass |
| --- | --- | --- |
| S2-01 | Set `essence_pseudocode_path` on index row `IMPL-REQUEST_EVIDENCE_ENVELOPE` | path exists |
| S2-02 | Sidecar contains `##` procedure headings (e.g. `BUILD_REQUEST_EVIDENCE_ENVELOPE`) | scope loader resolves blocks |
| S2-03 | `lint_yaml` implementation-decisions index | valid |

### Slice 3 — Mode B re-run (Pass A)

| module_id | run_id (reuse) | Expected after fix |
| --- | --- | --- |
| mod-yaml-loader | `tts-w1-mod-yaml-loader` | `ok: true` (UNRESOLVED advisory OK) |
| mod-yaml-canonicalizer | `tts-w1-mod-yaml-canonicalizer` | `ok: true` |
| mod-consistency-validate | `tts-w1-mod-consistency-validate` | `ok: true` |
| mod-envelope | `tts-w1-mod-envelope` | `ok: true` |

Commands: `tied-cli.sh tied_adversarial_inquiry_run @…/mod-*-mode-b-input.json` per input file.

Record: `evidence/wave1-rerun-evidence.md`

### Slice 4 — Regression and TIED gates

| Command | Pass |
| --- | --- |
| `cd mcp-server && npm test` | green |
| `cd mcp-server && npx tsc -b` | green |
| `tied_validate_consistency` | `ok: true` |

## Success criteria

| ID | Statement |
| --- | --- |
| SC-T1-SP-01 | All four Wave 1 blocker modules dispatch without `INVALID_CANONICAL_RECORD` or `MISSING_BLOCK` |
| SC-T1-SP-02 | Ledger rows `TS-AI-105`…`108` show `sponsor_pick: Y` and disposition **addressed** |
| SC-T1-SP-03 | No Tier 2–3 ledger rows modified |
| SC-T1-SP-04 | `tied_validate_consistency` passes after YAML edits |

## Out of scope

- `REQ-AGENTSTREAM`, `REQ-WF_TRIAL_*`, Tier 3 pseudo-code mass edits
- JavaScript adapter v2
- Integrated checklist activation (`depth_tier` stays **minimal**)