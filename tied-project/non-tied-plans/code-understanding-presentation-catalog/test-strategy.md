# Test strategy — code-understanding-presentation-catalog

**Plan-mode artifact.** Checks run during `@non-tied-build` after `CATALOG.md` exists.

## Checks

| ID | Check | How | Pass condition |
| --- | --- | --- | --- |
| T1 | Schema ids | For each `*.v1` / `*-receipt.v1` named in catalog, `rg` repo root | Every id appears in at least one committed file |
| T2 | Working tiers | Spot-check catalog path rows against [working-artifact-placement.md](../../../tied-bundle/docs/working-artifact-placement.md) | `tied-project/working` vs `tied-bundle/working` vs `reports/` consistent |
| T3 | Consumer matrix | Count persona rows | ≥ 7 personas; each has primary channels + proof column non-empty |
| T4 | No token mint | `rg '\[REQ-[A-Z0-9_-]+\]' CATALOG.md` | Only references to **existing** tokens; no "mint" / "new REQ" prose |
| T5 | Links | Resolve relative links from `CATALOG.md` | All targets exist |
| T6 | Proof boundaries | Catalog §2 or §4 cites source + corpus `PROOF_BOUNDARY` | Both constants linked or quoted |
| T7 | Doc self-check | Answer [documentation-principles.md](../../../tied-bundle/docs/documentation-principles.md) §10 in handoff | Recorded in session-handoff |
| T8 | MCP appendix | Each tool in §4a listed in `mcp-server/src/tools/index.ts` (or documented wrapper) | No phantom tool names |

## Security and data handling

Read-only local files; no network; no secrets in catalog examples.

## Out of scope

Automated link CI, JSON schema validation of live indexes, promoting catalog to `tied-bundle/docs/`.