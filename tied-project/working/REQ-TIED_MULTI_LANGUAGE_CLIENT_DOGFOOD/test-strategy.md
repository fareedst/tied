# Test strategy — REQ-TIED_MULTI_LANGUAGE_CLIENT_DOGFOOD

**depth_tier:** minimal · **gate_policy:** advisory

## Module boundary

Store methodology **content refresh** driven by cln-zip pilot evidence, plus **feedback ingest receipts** (existing MCP implementation). No new MCP tools. Contracts prove tri-spine guidance ships in inherited bundle.

Parity pattern: extend [REQ-TIED_MULTI_LANGUAGE_CLIENT](../REQ-TIED_MULTI_LANGUAGE_CLIENT/test-strategy.md) doc tests rather than new manifest gate keys (unless glossary rows require `MULTI_LANGUAGE_CLIENT_METHODOLOGY_REQUIRED_FILES` update).

## RED (before methodology GREEN)

1. **`tools/bootstrap/lib/multi-language-client-methodology-doc.test.mjs`** (extend)
   - Guide **does not** match `/Go is planned/i` or equivalent stale worked-example line.
   - Guide matches `/tri-spine|verify-spines|TypeScript|_TS/i` (at least two of four).
   - **`tied-project/vocab/multi-language-implementation.md`** matches `/tri-spine/` and `/_TS/` (not bundle stub).
2. **`tools/bootstrap/lib/verify.test.mjs`**
   - Existing `verifyMultiLanguageClientMethodology` still passes (no required-file regressions).
3. **`mcp-server/src/e2e/brownfield-client-doc-stack-contract.test.ts`** (optional extend)
   - Assert `multi-language-test-strategy.v1.template.md` has **TypeScript** row and **metric** (or witness) column.
4. **Feedback receipts (manual + manifest gate)**
   - Build-plan writes [evidence/feedback-receipt-manifest.v1.json](evidence/feedback-receipt-manifest.v1.json) with ≥5 ids.
   - Re-run existing ingest contract tests after capture session (sanity):
     - `mcp-server/src/e2e/client-feedback-capture-contract.test.ts`
     - `mcp-server/src/feedback-upstream-store.test.ts`

## GREEN (artifacts)

1. Update `tied-bundle/docs/multi-language-client-implementation.md` — tri-spine worked example, metric parity, Wave A backfill anti-pattern, optional Wave B appendix.
2. Update **`tied-project/vocab/multi-language-implementation.md`** — merge cln-zip pilot terms (`verify-spines`, `_TS`, Wave A/B, tri-spine).
3. Update `tied-bundle/templates/multi-language-test-strategy.v1.template.md` — third spine row (TypeScript) + metric/witness column.
4. **Required** edits: `pseudocode-writing-and-validation.md` Track C polyglot paragraph + `agent-req-implementation-checklist.md` impact-discovery polyglot task (see PLAN § guide edit map).
5. Optional `client-development-index.md` scenario blurb refresh.
6. [evidence/pilot-recommendations.v1.md](evidence/pilot-recommendations.v1.md) (committed in working evidence).
7. Mint `REQ-TIED_MULTI_LANGUAGE_CLIENT_DOGFOOD` / ARCH / IMPL + sidecar.

## Verification commands

```bash
node --test tools/bootstrap/lib/multi-language-client-methodology-doc.test.mjs
node --test tools/bootstrap/lib/verify.test.mjs
cd mcp-server && npx tsx --test src/e2e/brownfield-client-doc-stack-contract.test.ts
cd mcp-server && npx tsx --test src/e2e/client-feedback-capture-contract.test.ts
```

After TIED mint:

```bash
# MCP or tied-cli
tied_validate_consistency
```

## Acceptance gates

| ID | Gate | Pass criterion |
| --- | --- | --- |
| G-001 | Synth | `pilot-recommendations.v1.md` lists FB-C01–C05 actions |
| G-002 | Guide | Tri-spine worked example; no “Go planned-only” posture |
| G-003 | Glossary | Project vocab defines `tri-spine`, `_TS`, `verify-spines` |
| G-004 | Template | TS row + metric column; harness table present |
| G-005 | Hook | Checklist or pseudocode doc references polyglot brownfield / Wave A |
| G-006 | Feedback | ≥5 upstream feedback ids in receipt manifest |
| G-007 | Contracts | Extended methodology doc tests green |
| G-008 | TIED | `tied_validate_consistency` after mint |

## Composition / E2E

Not required to execute `verify-spines.sh` in CI (pilot on sponsor macOS). Optional manual: run harness on cln-zip after store refresh.

## Security

Doc + feedback ingest; no new secrets. Feedback bodies must not embed credentials.