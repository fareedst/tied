# Test strategy — REQ-TIED_MULTI_LANGUAGE_CLIENT

**depth_tier:** minimal · **gate_policy:** advisory

## Module boundary

Bootstrap: inherited methodology guide + glossary + PROC excerpt + manifest gate + verify function. No new MCP runtime tools. Parity: [REQ-TIED_QMM_METHODOLOGY_CLIENT_RESOURCES](../REQ-TIED_QMM_METHODOLOGY_CLIENT_RESOURCES/test-strategy.md) manifest pattern.

## RED (before bundle GREEN)

1. **`tools/bootstrap/lib/verify.test.mjs`**
   - New `describe("verifyMultiLanguageClientMethodology [REQ-TIED_MULTI_LANGUAGE_CLIENT]")`
   - Throws `MULTI_LANGUAGE_CLIENT_METHODOLOGY_GATE_FAILED` when a manifest artifact is missing
   - Passes when all `MULTI_LANGUAGE_CLIENT_METHODOLOGY_REQUIRED_FILES` exist under `tied-bundle/`
2. **`mcp-server/src/e2e/brownfield-client-doc-stack-contract.test.ts`** (extend)
   - `DOCS_TO_COPY` includes `multi-language-client-implementation.md`
   - Manifest key `MULTI_LANGUAGE_CLIENT_METHODOLOGY_REQUIRED_FILES` includes guide, glossary, and three promoted token detail paths
3. **`tools/bootstrap/lib/multi-language-client-methodology-doc.test.mjs`** (new, mirror `sponsor-two-lane-delivery-doc.test.mjs`)
   - `DOCS_TO_COPY` includes guide filename
   - Guide file exists under store `tied-bundle/docs/` after GREEN
4. **Optional:** `mcp-server/src/e2e/multi-language-client-methodology.test.ts`
   - `client-development-index.md` links guide
   - Store `tied-project/vocab/routing.md` contains `polyglot` or `multi-language`

## GREEN (artifacts)

1. `tied-bundle/docs/multi-language-client-implementation.md`
2. `tied-bundle/vocab/multi-language-implementation.md`
3. `tied-bundle/templates/multi-language-test-strategy.v1.template.md` — sections: spines list, parity A/B/C, per-language harness + Mode B `test_path`
4. `tied-bundle/docs/processes.md` — `[PROC-MULTI_LANGUAGE_CLIENT]` entry
5. `tied-bundle/docs/client-development-index.md` — scenario row
6. `tied-project/vocab/routing.md` + methodology routing stub target
7. Mint REQ/ARCH/IMPL; `semantic-tokens.yaml`
8. `tools/bootstrap/manifest.json` — `MULTI_LANGUAGE_CLIENT_METHODOLOGY_REQUIRED_FILES`
9. `tools/bootstrap/lib/verify.mjs` — export `verifyMultiLanguageClientMethodology`; wire `bootstrap.mjs` / `verify-store.mjs`

## Verification commands

```bash
node --test tools/bootstrap/lib/verify.test.mjs
cd mcp-server && npx tsx --test src/e2e/brownfield-client-doc-stack-contract.test.ts
```

After TIED mint:

```bash
# MCP or tied-cli
tied_validate_consistency
```

## Acceptance gates

| ID | Gate | Pass criterion |
| --- | --- | --- |
| G-001 | Manifest | `MULTI_LANGUAGE_CLIENT_METHODOLOGY_REQUIRED_FILES` non-empty; files exist |
| G-002 | Verify | `verifyMultiLanguageClientMethodology` passes on store bundle |
| G-003 | Guide | Ownership matrix + parity A/B/C + LEAP rules present |
| G-004 | Index | client-development-index scenario links guide |
| G-005 | Vocab | Glossary defines implementation spine, behavioral ARCH, parity class |
| G-006 | TIED consistency | `tied_validate_consistency` after token creation |
| G-007 | PROC | `[PROC-MULTI_LANGUAGE_CLIENT]` references REQ token |
| G-008 | DOCS_TO_COPY | `multi-language-client-implementation.md` in manifest and on disk |
| G-009 | Template | `multi-language-test-strategy.v1.template.md` lists parity classes and spine table |

## Composition / E2E

Not required to run cln-zip Go tests (Go not present). Optional manual: refresh cln-zip and confirm inherited guide path.

## Security

Doc-only; no credential surface.