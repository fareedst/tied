# client-smoke — mode-b-fidelity-abc

**Date:** 2026-11-28  
**Client:** `/Users/fareed/Documents/persante/repos/clipboard-file-deployment`  
**Block:** `ParsePayload` · **IMPL:** `IMPL-CSHARP_PAYLOAD_PARSER`  
**Test:** `csharp/tests/ClipboardInstall.Tests/PayloadParserTests.cs`  
**Production:** `csharp/src/ClipboardInstall.Core/Payload.cs` (no inline `production_evidence`)  
**Feedback witness:** `fb-mx0lzfzl-0tlhdj`

## Invocation

```bash
cd /Users/fareed/Documents/dev/chatgpt/stdd/mcp-server && npm run build

export TIED_CLIENT_PROJECT_PATH="/Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-project"
export TIED_CLIENT_BUNDLE_PATH="/Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-bundle"
export TIED_STORE_ROOT="/Users/fareed/Documents/dev/chatgpt/stdd"

/Users/fareed/Documents/dev/chatgpt/stdd/.cursor/skills/tied-yaml/scripts/tied-cli.sh \
  tied_adversarial_inquiry_run @- <<'EOF'
{
  "mode": "project",
  "project_root": "/Users/fareed/Documents/persante/repos/clipboard-file-deployment",
  "tied_base_path": "/Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-project",
  "request_token": "REQ-CSHARP_DEPLOY_APP",
  "impl_token": "IMPL-CSHARP_PAYLOAD_PARSER",
  "test_path": "csharp/tests/ClipboardInstall.Tests/PayloadParserTests.cs",
  "production_path": "csharp/src/ClipboardInstall.Core/Payload.cs",
  "block_scope": ["ParsePayload"],
  "policy": "advisory",
  "phase": "close_out",
  "repository_root": "/Users/fareed/Documents/persante/repos/clipboard-file-deployment"
}
EOF
```

**MCP (this run):** `server.version` **1.0.1** · `build_commit` **cf2bfd6e** · `extensions.tied.adversarial-inquiry.tool_revision` **1.0.1-mode-b-spec-id-join**

## Result summary

| Metric | Pre-ABC (fb-mx0lzfzl witness) | Post-ABC (this run) |
| --- | --- | --- |
| **ok** | true | **true** |
| **Gate verdict** | UNRELIABLE | **UNRELIABLE** (advisory warn) |
| **Completeness findings** | 21× (“no corresponding evidence”, direction B) | **0** |
| **Direction B findings** | 21 | **0** |
| **Orphan “not represented in specification”** | 4+ untagged `AssertRejected` lines | **0** |
| **Reliability (direction A)** | ~40, `semantic_fidelity` | **106**, all **`tag_bound_semantic`** |
| **Adapter diagnostics** | (varies) | **`helper_assertion_unbound`** ×1 |

**Provenance (client artifact):** `evidence_locus_profile: test_only` · `production_completeness: not_applicable_test_only`

## Artifacts (client tree)

`clipboard-file-deployment/tied-bundle/working/REQ-CSHARP_DEPLOY_APP/adversarial-inquiry/`

- `obligation-report.json`
- `evidence-provenance.json`
- `finding-ledger.jsonl`
- `gate-result.json`

## Interpretation (ABC acceptance)

- **B (test_only):** No direction-B completeness noise when production observations are absent — **met**.
- **A (tag_bound):** Value/kind deltas remain visible but labeled **`tag_bound_semantic`** — **met** (106 rows; expected until IMPL `value` aligns with assertion text).
- **C (helpers):** Untagged helper sites surface **`helper_assertion_unbound`** instead of orphan reliability — **met** (1 diagnostic; no “not represented” findings).

**Residual:** Verdict stays **UNRELIABLE** under advisory policy because tag-bound semantic mismatches remain by design until sponsor aligns spec values or accepts advisory findings only.

## dotnet tests (unchanged)

Not re-run in this step; client prior witness **57/57** green.