# impact-discovery — linked client MCP

**date:** 2026-11-28

## Tokens

| Action | Token |
| --- | --- |
| New | `REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION` |
| New | `ARCH-TIED_LINKED_CLIENT_MCP_CONSUMPTION` |
| New | `IMPL-TIED_LINKED_CLIENT_MCP_CONSUMPTION` |
| Affected | `REQ-MCP_SERVER_INFO`, `IMPL-MCP_SERVER_INFO` |
| Related | `REQ-TIED_CLIENT_OPERATOR_TOOLING`, `REQ-TIED_ADVERSARIAL_INQUIRY` |

## Modules

| Path | Change |
| --- | --- |
| `mcp-server/src/server-info/build.ts` | Extension fields |
| `mcp-server/contracts/server_info/*.json` | Schema |
| `mcp-server/src/linked-mcp-capability/*` | New module |
| `mcp-server/src/tools/index.ts` | Register probe |
| `docs/adversarial-inquiry-adoption.md` | Operator section |

## Client (read-only impact)

- No client repo code required for store build.
- Operator actions: rebuild store, restart MCP, re-run Mode B.