# SDK readiness — MCP 2026-07-28 (observed)

| Field | Value |
| --- | --- |
| **Checked** | 2026-11-22 (refine-plan), 2026-11-23 (build-plan Slice A) |
| **Package** | `@modelcontextprotocol/sdk` |
| **npm latest** | `1.32.2` |
| **Workspace install** | `1.32.2` (`mcp-server/package.json`) |
| **In-tree grep** | No `2026-07-28`, `server/discover`, or `UnsupportedProtocolVersion` symbols under installed SDK |

## Implication for build-plan

Slice **A** re-checked **2026-11-23**: npm `@modelcontextprotocol/sdk` **1.32.2** — no `server/discover` or `2026-07-28` wire constants in-tree. **Stateless Streamable HTTP** (`sessionIdGenerator: undefined`) is available in this SDK and is covered by `SC-MCP-2026-HTTP-STATELESS` behind `TIED_MCP_PROTOCOL_2026_PREVIEW=1`. Full **2026-07-28** discover RPC and `_meta` stdio paths remain deferred until SDK exposes symbols — do not claim full spec conformance in README.

## Vendor reference (off-repo)

- [MCP changelog 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28/changelog.md) (**Vendor-reported**)