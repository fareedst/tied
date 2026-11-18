# Test strategy — [REQ-TIED_MCP_INDEX_READ_INTROSPECTION]

**plan_phase:** verification  
**refine_pass:** 2026-11-18 · post-build 2026-11-18

## Unit — `resolveMethodologyRootWithMetadata`

| Case | Setup | Expected `source` | Evidence |
| --- | --- | --- | --- |
| M1 | Each branch in PLAN resolver table | Enum matches branch | `methodology-root-resolution.test.ts` (partial matrix) |
| M2 | Store sibling without env | `store_sibling` | **pass** |
| M3 | Linked view + `TIED_STORE_ROOT` only | `store_root_env` | **pass** (U2) |

## Unit — `resolveMethodologyRoot`

| Case | Setup | Expected | Evidence |
| --- | --- | --- | --- |
| U1 | Store layout: sibling bundle | `store_sibling` | **pass** (M2) |
| U2 | Linked stub + `TIED_STORE_ROOT` | `store_root_env` | **pass** |
| U3 | Env bundle override | Override wins | existing yaml-loader tests |
| U4 | Linked stub without store env | `legacy_linked_degraded` | **pass** |
| U5 | PIWI after fallback | Isolated writes | existing yaml-loader tests |

## Contract — `tied_config_get_base_path`

| Case | Assert | Evidence |
| --- | --- | --- |
| C1 | `methodology_root_source`, `index_read_mode`, optional `operator_note` | `methodology-index-read-introspection.mcp.test.ts` |
| C2 | Store dogfood merged + bundle_root | manual CLI / store workspace |

## Contract — `server_info` health

| Case | Assert | Evidence |
| --- | --- | --- |
| H1 | Store layout: `methodology_corpus` not `not_applicable` | `methodology-index-read-introspection.mcp.test.ts` |
| H2 | Client without bundle: `BUNDLE_MISSING` | existing linked-client `server-info` fixture (regression) |

## Integration

| Case | Command |
| --- | --- |
| I1 | `npx tsx --test src/methodology-root-resolution.test.ts src/yaml-loader.test.ts src/methodology-index-read-introspection.mcp.test.ts` |

## Security / safety

- Read-only tools only; no new write paths
- `TIED_STORE_ROOT` fallback must not change `getBasePath()` or identity write binding

## Evidence at verification

- Manifest: `evidence/verification-evidence-manifest.v1.json`
- CITDP persist: `tied-project/citdp/CITDP-REQ-TIED_MCP_INDEX_READ_INTROSPECTION.yaml`