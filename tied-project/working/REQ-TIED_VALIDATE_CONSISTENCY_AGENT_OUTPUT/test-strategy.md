# Test strategy — REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT

**Traceability:** [REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] · [IMPL-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT] · [ARCH-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT]

## Module boundaries

| Module | Path | Validates independently |
| --- | --- | --- |
| Validator engine | `mcp-server/src/consistency-validator.ts` | Existing + extended parity tests |
| Presentation | `mcp-server/src/consistency-report-present.ts` (new) | Unit: profiles, head/tail order, compaction |
| MCP handler | `mcp-server/src/tools/index.ts` | Composition: default profile, spill |
| Spill I/O | shared atomic write pattern from feedback pilot | Unit: path sandbox |

## RED cases (presentation unit)

| ID | Input | Expected |
| --- | --- | --- |
| P1 | Full report, `agent_summary` | No `index_tokens`; has `index_token_summary`, `issue_counts`, `schema_version` v2 |
| P2 | JSON string key order | First key `schema_version`; last keys in tail group (`rerun` last) |
| P3 | Healthy-only corpus | `detail_files` and `pseudocode` empty objects; `ok: true` |
| P4 | `report_format: agent` only | Normalized to `agent_summary` |
| P5 | Issue parity helper | Same `ok`, same sorted issue keys vs full |
| P6 | `agent_summary_spill` without path | Input error before write |
| P7 | Spill path `../escape` | Rejected under project root sandbox |

## RED cases (composition)

| ID | Case | Expected |
| --- | --- | --- |
| C1 | Handler default args | Response uses `agent_summary` (post slice 0) |
| C2 | Spill + temp dir | MCP small; artifact matches `validateConsistency` full JSON |
| C3 | `report_profile: full` | Contains `index_tokens` (regression) |

## Regression / budget

| ID | Case | Expected |
| --- | --- | --- |
| B1 | Store integration (env `TIED_CLIENT_PROJECT_PATH` = stdd) | `JSON.stringify(agent_summary).length < 8192` when `ok: true` |
| B2 | Prototype test file extended | Existing `formatConsistencyReportForAgent` cases pass or migrate to presentation module |

## Composition / E2E

No UI. Manual: `tied-cli.sh tied_validate_consistency '{}'` shows summary default after build.

## Security

- `report_out_path` must resolve under writable project root (same family as pseudocode path sandbox)
- No spill on MCP tool path without explicit profile + path

## Verification outcomes (post-build — `c5fb5fb4`)

| ID | Result |
| --- | --- |
| B1 | `agent_summary_bytes_ok_true`: **928** (< 8192) per verification gate receipt |
| C1–C3 | Binding tests in `consistency-validate-consistency.binding.test.ts` |
| P1–P7 | `consistency-report-present.test.ts` |

## Commands (verification gate)

```bash
cd mcp-server && npm run build
cd mcp-server && node --test src/consistency-report-present.test.ts
cd mcp-server && node --test src/consistency-validator-agent-report.test.ts
cd mcp-server && npm test
cd mcp-server && npx tsc -b
# after LEAP:
tied_validate_consistency '{"report_profile":"agent_summary"}'
tied_validate_consistency
```