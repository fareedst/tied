# client-smoke — mode-b-fidelity-tag-kind-class

**Date:** 2026-11-28  
**Client:** `/Users/fareed/Documents/persante/repos/clipboard-file-deployment`  
**Block:** `ParsePayload` · **IMPL:** `IMPL-CSHARP_PAYLOAD_PARSER`  
**Test:** `csharp/tests/ClipboardInstall.Tests/PayloadParserTests.cs`  
**Feedback witness:** `fb-mx0nem3a-5cwple`

## Invocation

```bash
cd /Users/fareed/Documents/dev/chatgpt/stdd/mcp-server && npm run build

export TIED_CLIENT_PROJECT_PATH="/Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-project"
export TIED_CLIENT_BUNDLE_PATH="/Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-bundle"
export TIED_STORE_ROOT="/Users/fareed/Documents/dev/chatgpt/stdd"

/Users/fareed/Documents/dev/chatgpt/stdd/.cursor/skills/tied-yaml/scripts/tied-cli.sh \
  tied_adversarial_inquiry_run '<inline-json as in client-smoke-args.json>'
```

Args file: [client-smoke-args.json](./client-smoke-args.json)

## Result summary

| Metric | Post-abc | Post kind-class (this run) |
| --- | --- | --- |
| **ok** | true | **true** |
| **Gate verdict** | UNRELIABLE | **UNRELIABLE** (advisory warn) |
| **Completeness** | 0 | **0** |
| **Direction A `tag_bound_semantic`** | 106 (value + kind) | **46** (kind mismatch only) |
| **Adapter diagnostics** | `helper_assertion_unbound` ×1 | **same** |

**Interpretation:** Value-only `tag_bound_semantic` noise cleared (**106 → 0** for kind-aligned assertions). Remaining **46** rows are **kind class** mismatches (for example `AssertRejected` / failure observations vs specification `behavior` on shared `S-nn` tags). That matches sponsor acceptance “except true kind mismatches.”

**Provenance:** `evidence_locus_profile: test_only` · `production_completeness: not_applicable_test_only`

## Artifacts (client tree)

`clipboard-file-deployment/tied-bundle/working/REQ-CSHARP_DEPLOY_APP/adversarial-inquiry/`