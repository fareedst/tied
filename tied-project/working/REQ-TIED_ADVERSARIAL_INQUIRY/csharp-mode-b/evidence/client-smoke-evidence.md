# Client smoke — clipboard-file-deployment (C# Mode B)

**date:** 2026-11-27  
**client_root:** `/Users/fareed/Documents/persante/repos/clipboard-file-deployment`  
**store_adapter:** rebuilt `mcp-server` (post build-plan)

## Inputs (test strategy slice 5)

| Field | Value |
| --- | --- |
| `test_path` | `csharp/tests/ClipboardInstall.Tests/PayloadParserTests.cs` |
| `production_path` | `csharp/src/ClipboardInstall.Core/Payload.cs` |
| `impl_token` | `IMPL-CSHARP_PAYLOAD_PARSER` |
| `request_token` | `REQ-CSHARP_DEPLOY_APP` |

Payload: `client-smoke-input.json` (inline `production_evidence` for smoke).

## Results

### A. Scope profile (S1) — **pass**

Fresh CLI/orchestrator accepts `.cs`:

```json
{ "languages": ["csharp"], "testClassifiers": ["csharp"] }
```

**Note:** In-editor MCP may still serve a pre-build server; restart MCP or use `tied-cli.sh` after `npm run build` in `mcp-server`.

### B. Adapter on client test source (X5) — **pass**

`parseCsharpTestEvidence` on full `PayloadParserTests.cs`:

| Metric | Count |
| --- | ---: |
| behavior observations | 8 |
| failure observations | 6 |
| `unsupported_adapter` diagnostics | 3 |

All observations: `provenance: csharp-xunit`.

Expected v1 boundary (sponsor advisory):

| Line | Diagnostic |
| --- | --- |
| 34 | `Assert.Contains` + `StringComparison` |
| 43, 58 | `Assert.Single` |

### C. Full `tied_adversarial_inquiry_run` (Mode B) — **blocked (client TIED)**

`tied-cli.sh tied_adversarial_inquiry_run` with `client-smoke-input.json`:

```json
{
  "ok": false,
  "stage": "project-scope-loader",
  "error": {
    "code": "MISSING_RECORD",
    "message": "Requirement REQ-CSHARP_DEPLOY_APP has no architecture traceability."
  }
}
```

Client `tied-project/architecture-decisions.yaml` is empty; REQ has no `architecture_tokens` / linked ARCH detail. **Not a C# adapter regression** — prerequisite for integrated Mode B on client.

Four artifacts under `working/REQ-CSHARP_DEPLOY_APP/adversarial-inquiry/phase-pre_implementation/` were **not** produced.

## Unblock for end-to-end client inquiry

1. Author at least one `ARCH-*` for `REQ-CSHARP_DEPLOY_APP` and link in requirement index/detail.
2. Ensure IMPL pseudo-code sidecar uses discoverable `procedure` blocks (client `IMPL-CSHARP_PAYLOAD_PARSER-pseudocode.md` is legacy format).
3. Re-run Mode B with `run_id` + `phase: pre_implementation` for activation pairing.

## Verification commands used

```bash
cd mcp-server && npm run build
node --import ... parseCsharpTestEvidence  # see session transcript
.cursor/skills/tied-yaml/scripts/tied-cli.sh tied_adversarial_inquiry_run < client-smoke-input.json
```