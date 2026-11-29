# Test strategy — REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY

**Plan phase:** pre-implementation (design only until `@build-plan` b-shape-0)  
**Depth:** minimal · **Gate:** advisory

---

## Phase 0 — Witness confirmation (RED on current main)

| ID | Layer | Test | Pass |
| --- | --- | --- | --- |
| R0.1 | Unit | Temp fixture `REQ-TEST-DOUBLE.yaml` with nested token; `loadDetail` + `updateDetail` or MCP `yaml_detail_update` | Corrupt merge **or** (post-impl) hard error `DETAIL_DOUBLE_WRAP` |
| R0.2 | Unit | Same fixture; `validateConsistency({ include_detail_files: true })` | Documents ref issue delta pre/post unwrap; post-impl emits `shape_issues` |
| R0.3 | Unit | Scanner on store sample paths | Count ≥ 1 double-wrap includes `ARCH-TIED_AGENT_LOADER_REFRESH.yaml`; store total matches ~229 ± regression tolerance |
| R0.4 | Unit | Same file: `unwrapRecord` vs `loadDetail` | Divergence documented; post-impl share `detail-shape` module |

Fixtures: `mcp-server/test/fixtures/detail-shape/`

---

## Phase 1 — Product tests (`@build-plan`)

| ID | Layer | Target |
| --- | --- | --- |
| R1 | Unit | `detail-shape.ts` detect/peel positive/negative |
| R2 | Unit | `detail-loader.test.ts` fail-closed on double-wrap update |
| R3 | Unit | `consistency-validator` shape_issues |
| R4 | Composition | `tied_detail_shape_repair` MCP dry-run/apply on temp tree |
| R5 | Unit | `feedback-capture.test.ts` repo-relative refs; `user_report` default |
| R5b | Skill | `feedback-skill.test.ts` or doc lint if present — observation_kind guidance |

---

## Regression

- Existing `project-scope-loader.test.ts` double-wrap case stays green (peel path).
- `detail-loader-sentinel.test.ts` consistency behavior preserved for valid single-wrap files.
- Bootstrap e2e `validateConsistency` ok after store repair commit.

---

## Evidence

- [witness-ledger.md](evidence/witness-ledger.md) — map R0.* to four Kaizen store IDs
- Golden: copy minimal slice of `ARCH-TIED_AGENT_LOADER_REFRESH.yaml` into fixture