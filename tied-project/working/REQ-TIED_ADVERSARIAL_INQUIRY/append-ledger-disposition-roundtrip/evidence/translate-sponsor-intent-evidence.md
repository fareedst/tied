# translate-sponsor-intent

Sponsor: fix belongs in **store** (`mcp-server`), not client workarounds.

Resolved intent: `appendLedger` must recognize `kind: disposition` (writer in `finding-disposition.ts`) and fail closed on unknown kinds instead of calling `parsed.link.join` on disposition rows.