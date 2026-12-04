# Test strategy — REQ-TIED_VISUALIZATION_REPORT_BACKLOG

**Refine pass 2:** REQ/ARCH/IMPL on disk; RED tests at `@build-plan` Slice 0.

**Plan-mode design.** Validator must accept all three backlog section tiers (PLAN §3.1) sharing one table header row.

## Module boundaries

| Module | Responsibility |
| --- | --- |
| `visualization-report-backlog-validate.mjs` | Parse `IMPLEMENTATION-BACKLOG.md` table; validate ids, statuses, paths |
| Unit test (`visualization-report-backlog-validate.test.mjs`) | Contract for parser + path resolution |
| Optional mcp-server e2e | Defer unless bootstrap test insufficient |

## Checks

| ID | Layer | Check | Pass condition |
| --- | --- | --- | --- |
| TS-1 | Unit | Unique `VRB-*` / perspective row ids | Validator returns `ok: true` |
| TS-2 | Unit | `shipped` and `partial` rows: `evidence_path` resolves from repo root | No missing paths; regenerable paths use `regenerable:` prefix exempt |
| TS-3 | Doc | `CATALOG.md` links to `IMPLEMENTATION-BACKLOG.md` | Link resolves |
| TS-4 | Doc | `CATALOG.md` still has no “mint new REQ” prose | Same rule as catalog T4 |
| TS-5 | Unit | Sample machine row schema ids | Each `shipped` `machine_json` row’s schema token appears in committed source (`rg`) |
| TS-6 | Integration | After P1 | `docs/PROJECT_OVERVIEW.md` exists |
| TS-7 | Integration | After P1 | `stdd-workflows.md` contains `## B1` and `## I2` headings |
| TS-8 | TIED | Close-out | `pseudocode_validate` + `tied_validate_consistency` green |
| TS-9 | Unit | P1-S3 | `assertSponsorSkillsP1Shipped` passes; Sponsor/skills P1 row count ≥ 20 |
| TS-10 | Unit | P1-S2 | `assertP1PerspectiveHeadings` passes for A1–I4 P1 set |

## RED order

1. Failing test: validator on empty/missing backlog file.
2. Implement validator + minimal backlog seed.
3. Expand backlog population until TS-1–TS-5 green.
4. P1 doc checks TS-6–TS-7 after skill slices.

## Security

Read-only paths; no secrets in backlog table; no network in validator unit tests.

## Out of scope

Live MCP graph refresh in CI; HTML catalog UI; full workflow perspective coverage in one REQ.