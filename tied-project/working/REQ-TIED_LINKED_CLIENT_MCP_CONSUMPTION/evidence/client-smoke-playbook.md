# Client smoke playbook — clipboard-file-deployment

**REQ:** `REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION`  
**Client:** `/Users/fareed/Documents/persante/repos/clipboard-file-deployment`

## MCP env (from client `.cursor/mcp.json`)

| Variable | Value |
| --- | --- |
| `TIED_STORE_ROOT` | `/Users/fareed/Documents/dev/chatgpt/stdd` |
| `TIED_CLIENT_PROJECT_PATH` | `.../clipboard-file-deployment/tied-project` |
| `TIED_CLIENT_BUNDLE_PATH` | `.../clipboard-file-deployment/tied-bundle` |

## Sequence

1. `cd /Users/fareed/Documents/dev/chatgpt/stdd/mcp-server && npm run build`
2. Restart Cursor **tied-yaml** MCP for the client project.
3. `tied-cli.sh tied_linked_mcp_capability_probe` → expect `stale: false`.
4. `tied-cli.sh server_info` → `extensions["tied.adversarial-inquiry"].mode_b_test_classifiers` includes `csharp`.
5. Mode B replay input: [`csharp-mode-b/evidence/client-smoke-input.json`](../../REQ-TIED_ADVERSARIAL_INQUIRY/csharp-mode-b/evidence/client-smoke-input.json) with `project_root` set to the client repo.

## Proof boundaries

- `INVALID_INPUT` for `.cs` after fresh MCP → file probe evidence; likely stale MCP.
- `ok: true` with `UNRESOLVED` and `S-nn` evidence → advisory semantic_fidelity; see adoption doc linked-client section.
- Feedback loop: store `fb-mx0jr2s0-7jzzoy` (spec id join) — consumption verified separately from fidelity close-out.