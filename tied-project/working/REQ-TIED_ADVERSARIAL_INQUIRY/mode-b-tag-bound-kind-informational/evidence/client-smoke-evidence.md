# client-smoke — mode-b-tag-bound-kind-informational (Option C)

**Date:** 2026-11-28  
**Client:** `/Users/fareed/Documents/persante/repos/clipboard-file-deployment`  
**Block:** `ParsePayload` · **IMPL:** `IMPL-CSHARP_PAYLOAD_PARSER`  
**Feedback:** `fb-mx0p37mi-lzy37z` (sponsor Option C)  
**Outcomes:** client `IMPL-CSHARP_PAYLOAD_PARSER` S-01…S-21 ([client-outcome-spec-draft.md](client-outcome-spec-draft.md))

## Invocation

```bash
cd /Users/fareed/Documents/dev/chatgpt/stdd/mcp-server && npm run build
export TIED_STORE_ROOT="/Users/fareed/Documents/dev/chatgpt/stdd"
export TIED_CLIENT_PROJECT_PATH="/Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-project"
export TIED_CLIENT_BUNDLE_PATH="/Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-bundle"

/Users/fareed/Documents/dev/chatgpt/stdd/.cursor/skills/tied-yaml/scripts/tied-cli.sh \
  tied_adversarial_inquiry_run "$(cat tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-tag-bound-kind-informational/evidence/client-smoke-args.json)"
```

## Result summary

| Metric | Post rejection-chain | Post Option C (this run) |
| --- | --- | --- |
| **ok** | true | **true** |
| **Fidelity verdict** | UNRELIABLE | **PASS** |
| **Listed findings** | 19 × reliability `tag_bound_semantic` | **19 × informational** `tag_bound_semantic` |
| **Verdict-driving kind reliability** | 19 | **0** |
| **Completeness** | 0 | **0** |

**Heuristic note (v1):** Polarity contradiction only for bare `Assert.True(identifier)` / `Assert.False(identifier)` on **failure** specs without rejection-support tokens. `behavior` spec + `failure` obs (incl. `Assert.Throws` via `AssertRejected`) → informational.

## Unit evidence

```bash
cd mcp-server && npm test -- src/adversarial-inquiry/core.test.ts
cd mcp-server && npx tsc -b
```

`pseudocode_validate` / `tied_validate_consistency`: **ok**