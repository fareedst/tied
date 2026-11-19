# Test strategy — REQ-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION

**Mode:** add-feature design. **depth_tier:** minimal.

| ID | Layer | Intent |
| --- | --- | --- |
| T-PARITY-01 | unit | `compareDiskAndBundledParity` passes under `TIED_MCP_TEST_REPO_ROOT` set |
| T-SENTINEL-01 | unit | Methodology-first `loadDetail` + write guard with store root cleared |
| T-VOCAB-01 | unit | Vocabulary explorer golden unchanged with harness env |
| T-SKILLS-01 | e2e | `loadStandaloneClientSkills` includes `kb-import-curation` |
| T-LINT-01 | integration | `lint-stale-layout.mjs` — 0 findings on live surfaces |

**Harness contract:** Reproduce failures with:

`TIED_MCP_TEST_REPO_ROOT=<storeRoot> npx tsx --test <file>`.

Verification battery:

```bash
npm run test --prefix mcp-server
node tools/bootstrap/lint-stale-layout.mjs "$(pwd)"
```