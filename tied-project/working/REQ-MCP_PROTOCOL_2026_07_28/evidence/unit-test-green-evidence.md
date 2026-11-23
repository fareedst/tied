# unit-test-green — REQ-MCP_PROTOCOL_2026_07_28

**date:** 2026-11-23

## Commands

```bash
cd mcp-server && npx tsc -b
cd mcp-server && npx tsx --test src/protocol-negotiation.test.ts src/server-info/server-info.test.ts
```

## Result

- `tsc -b`: exit 0
- tsx tests: **11 pass**, 0 fail (protocol-negotiation + server_info builder)
- `SC-MCP-2026-HTTP-STATELESS` integration case remains **skipped** in `mcp-http-server.test.ts` (ephemeral server factory deferred)

## Scope note (Phase 1 partial close-out)

Full `npm test` for `mcp-server` not required for this advisory close-out; sponsor deferred Wave 3 comparison phases 2–4 and full transport certification.