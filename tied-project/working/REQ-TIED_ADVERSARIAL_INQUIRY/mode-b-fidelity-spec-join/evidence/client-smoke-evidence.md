# client-smoke — mode-b-fidelity-spec-join

**Client:** `clipboard-file-deployment` · `IMPL-CSHARP_PAYLOAD_PARSER`  
**Status:** deferred — store build verified via unit tests; sponsor re-run Mode B locally after deploy.

**MCP identity check (after store `npm run build` + Cursor MCP restart):**

Call `server_info` and confirm:

- `server.version` → `1.0.1`
- `compatibility.tool_contract_version` → `1.0.1`
- `server.build_commit` → short git SHA (when `TIED_STORE_ROOT` points at the store repo)
- `extensions["tied.adversarial-inquiry"].tool_revision` → `1.0.1-mode-b-spec-id-join`

If still `1.0.0` and `build_commit: null`, the running process is stale `dist/` or a different checkout.

**Expected after store fix:**

- Fewer completeness findings for tagged `S-nn` when pseudo-code lines carry matching tags or structured `specification[]` is populated.
- Residual `UNRELIABLE` on value mismatch until IMPL values align with assertion text.

```bash
# From store mcp-server after client paths are available:
# tied-cli.sh tied_adversarial_inquiry_run … (Mode B input for PayloadParserTests.cs)
```