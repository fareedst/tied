# build-plan evidence — REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION

**date:** 2026-11-28

## Delivered

| Slice | Artifact |
| --- | --- |
| 0 | `REQ`/`ARCH`/`IMPL-TIED_LINKED_CLIENT_MCP_CONSUMPTION` via TIED MCP |
| 1 | `mcp-server/src/linked-mcp-capability/*`, `server-info/build.ts` extensions |
| 2 | MCP tool `tied_linked_mcp_capability_probe` (core profile) |
| 3 | `docs/adversarial-inquiry-adoption.md` linked-client section |
| 4 | [client-smoke-playbook.md](client-smoke-playbook.md) |

## Verification

```bash
cd mcp-server && npm run build
cd mcp-server && npm test -- src/linked-mcp-capability/ src/server-info/server-info.test.ts src/tool-profiles.test.ts src/tool-profile-stdio.test.ts
```

`ADVERSARIAL_INQUIRY_TOOL_REVISION` → `1.0.2-linked-mcp-capability-probe`.