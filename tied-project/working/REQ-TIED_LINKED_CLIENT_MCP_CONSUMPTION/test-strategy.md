# Test strategy — linked client MCP consumption

**Traceability:** `[REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION]` · `[ARCH-TIED_LINKED_CLIENT_MCP_CONSUMPTION]` · `[IMPL-TIED_LINKED_CLIENT_MCP_CONSUMPTION]`  
**CITDP:** [CITDP-REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION.yaml](CITDP-REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION.yaml)

## Module boundaries

| Module | Path (proposed) | Validates independently |
| --- | --- | --- |
| Dist fingerprint | `mcp-server/src/linked-mcp-capability/dist-fingerprint.ts` | Hash stable for fixed fixture tree; changes when fixture file touched |
| server_info build | `mcp-server/src/server-info/build.ts` | Extension fields present when store root resolvable |
| Probe handler | `mcp-server/src/linked-mcp-capability/probe.ts` | stale true/false matrix |
| MCP registration | `tools/index.ts` | Tool in core profile; schema documents read-only |
| Regression | `project-scope-loader.test.ts` | `.cs` profile unchanged |

## RED cases — fingerprint (H*)

| ID | Case | Expected |
| --- | --- | --- |
| H1 | Fixture mini-dist with two `.js` files | Deterministic SHA-256 |
| H2 | Reorder file list in fixture | Same hash (sorted paths) |
| H3 | Missing store root | Error code `STORE_ROOT_UNAVAILABLE` |
| H4 | Empty adversarial-inquiry dir | Error code `DIST_INCOMPLETE` |

## RED cases — server_info (I*)

| ID | Case | Expected |
| --- | --- | --- |
| I1 | Build with store root set | `extensions["tied.adversarial-inquiry"].mode_b_test_classifiers` includes `csharp`, `go-test`, `minitest`, `javascript` |
| I2 | Build snapshot | `dist_fingerprint` matches H1 for same tree |
| I3 | Ajv validate response sample | Passes updated schema |
| I4 | Existing tied.methodology extension | Unchanged |

## RED cases — probe (P*)

| ID | Case | Expected |
| --- | --- | --- |
| P1 | server_info fingerprint == disk fingerprint | `stale: false` |
| P2 | server_info fingerprint stale vs disk | `stale: true`, diagnostic `STALE_LINKED_MCP` |
| P3 | server_info missing `csharp` classifier | `stale: true`, reason `missing_classifier` |
| P4 | Cannot read disk (wrong TIED_STORE_ROOT) | `ok: false`, actionable message |
| P5 | Mock: file-only check without server_info | **Must not** be implementation path (composition test documents contract) |

## Composition (C*)

| ID | Case | Expected |
| --- | --- | --- |
| C1 | `tied-cli.sh tied_linked_mcp_capability_probe` after build | JSON matches MCP tool |
| C2 | Go Mode B fixture inquiry | Unchanged green |
| C3 | Replay client-smoke-input with client paths | `ok: true`; stage not `INVALID_INPUT` for `.cs` |

## Cross-repo manual (M*)

| ID | Step | Record in evidence |
| --- | --- | --- |
| M1 | `npm run build` in store mcp-server | Build log snippet |
| M2 | Restart Cursor MCP for client window | Operator note |
| M3 | Probe stale false | JSON artifact |
| M4 | `tied_adversarial_inquiry_run` on PayloadParserTests | obligation-report summary (verdict may stay UNRESOLVED) |

## Security / proof boundaries

- Probe and fingerprint: **no network**; read-only file stat + hash under `TIED_STORE_ROOT`
- No secrets in `server_info` extension fields
- Cross-repo smoke uses local paths only (no publish)

## TDD order (build-plan)

1. `dist-fingerprint.test.ts` (H*)
2. `server-info.test.ts` extensions (I*)
3. `probe.test.ts` (P*)
4. Tool wiring + adoption doc
5. Composition C* + manual M* evidence