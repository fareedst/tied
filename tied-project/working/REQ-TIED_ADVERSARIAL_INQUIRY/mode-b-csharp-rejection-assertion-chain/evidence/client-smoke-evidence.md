# client-smoke — mode-b-csharp-rejection-assertion-chain

**Date:** 2026-11-28  
**Client:** `/Users/fareed/Documents/persante/repos/clipboard-file-deployment`  
**Block:** `ParsePayload` · **IMPL:** `IMPL-CSHARP_PAYLOAD_PARSER`  
**Test:** `csharp/tests/ClipboardInstall.Tests/PayloadParserTests.cs`  
**Feedback witness:** `fb-mx0p37mi-lzy37z`

## Invocation

```bash
cd /Users/fareed/Documents/dev/chatgpt/stdd/mcp-server && npm run build

export TIED_CLIENT_PROJECT_PATH="/Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-project"
export TIED_CLIENT_BUNDLE_PATH="/Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-bundle"
export TIED_STORE_ROOT="/Users/fareed/Documents/dev/chatgpt/stdd"

/Users/fareed/Documents/dev/chatgpt/stdd/.cursor/skills/tied-yaml/scripts/tied-cli.sh \
  tied_adversarial_inquiry_run "$(cat tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-csharp-rejection-assertion-chain/evidence/client-smoke-args.json)"
```

Args: [client-smoke-args.json](./client-smoke-args.json) (same layout as [kind-class smoke](../mode-b-fidelity-tag-kind-class/evidence/client-smoke-args.json)).

## Result summary

| Metric | Post kind-class (baseline) | Post rejection-chain (this run) |
| --- | --- | --- |
| **ok** | true | **true** |
| **Gate verdict** | UNRELIABLE (advisory) | **UNRELIABLE** (advisory) |
| **Direction A `tag_bound_semantic` (all)** | **46** (kind mismatch only) | **19** |
| **Throws + message chain (`Assert.True` on shared rejection tag)** | bulk of baseline | **0** (no `Assert.True@S-06`… style rows) |
| **Adapter diagnostics** | `helper_assertion_unbound` ×1 | **unchanged** |

**Interpretation:** `COLLAPSE_REJECTION_ASSERTION_CHAIN` cleared the sponsor witness pattern (failure `Assert.Throws` plus same-tag message `Assert.True`). Remaining **19** rows are outside this slice: for example `Assert.Equal@S-06` via `AssertRejected` helper trace, and behavior-tagged statements (`S-03`, `S-10`, `S-16`, …) still compared under kind-class rules.

**Provenance:** `evidence_locus_profile: test_only` · `production_completeness: not_applicable_test_only`

## Unit evidence

```bash
cd mcp-server && npm test -- src/adversarial-inquiry/csharp-evidence-adapter.test.ts src/adversarial-inquiry/core.test.ts
cd mcp-server && npx tsc -b
```

`pseudocode_validate` on `IMPL-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE`: **ok**  
`tied_validate_consistency`: **ok**