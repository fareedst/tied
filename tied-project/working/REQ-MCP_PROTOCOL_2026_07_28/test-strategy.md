# Test strategy — REQ-MCP_PROTOCOL_2026_07_28

**Gate:** RED cases authored in `@build-plan` before production implementation.  
**Profile:** minimal depth; no integrated adversarial activation.

**Prerequisite:** Slice A documents SDK version in [evidence/sdk-readiness-receipt.md](./evidence/sdk-readiness-receipt.md). If SDK lacks 2026-07-28, RED tests may `describe.skip` with ticket reference — **not** production GREEN.

---

## Unit — protocol negotiation

| Case ID | Expected |
| --- | --- |
| `SC-MCP-UNSUPPORTED` | Unknown `protocolVersion` / `_meta` version → error class consistent with SDK (no tool side effects) |
| `SC-MCP-NEGOTIATE-2025` | Pick `2025-11-25` when client initializes with that version |
| `SC-MCP-NEGOTIATE-2026` | Pick `2026-07-28` when `_meta.io.modelcontextprotocol/protocolVersion` requests it (when SDK supports) |

**File (new):** `mcp-server/src/protocol-negotiation.test.ts`

---

## Composition — stdio (`SC-MCP-DUAL-STDIO`)

| Case | Expected |
| --- | --- |
| Legacy path | `initialize` @ `2025-11-25` + `notifications/initialized` → `tools/list` succeeds (regression) |
| Stateless path | First request with `_meta` version `2026-07-28` (shape per SDK) → `tools/list` succeeds |
| `server/discover` | Response includes `2026-07-28` in supported versions when feature on |

**File:** extend `mcp-server/src/tool-profile-stdio.test.ts`

---

## Composition — HTTP (`SC-MCP-DUAL-HTTP`)

| Case | Expected |
| --- | --- |
| Bearer regression | Missing/wrong bearer → **401** (unchanged [REQ-MCP_HTTPS_REMOTE_ACCESS]) |
| `SC-MCP-2025-HTTP-STATEFUL` | Client using 2025-11-25 handshake + session header behavior still works |
| `SC-MCP-2026-HTTP-STATELESS` | Client using 2026-07-28 stateless Streamable HTTP (no session id) works when SDK ready |
| `server_info` over HTTP | `structuredContent.compatibility.supported_mcp_protocol_versions` contains `2026-07-28` |

**File:** extend `mcp-server/src/mcp-http-server.test.ts`

---

## Contract — server_info (`SC-MCP-SERVER-INFO`)

| Asset | Change |
| --- | --- |
| `mcp-server/contracts/server_info/server_info.response.example.json` | Add `2026-07-28` to supported list |
| `server-info.test.ts` | Ajv + negotiated version pick |

---

## Explicit non-test

- Live Cursor IDE E2E against production sponsor corpus
- MRTR / subscription streams
- Conformance against full MCP schema.md corpus

---

## Verification battery (close-out)

```text
cd mcp-server && npm run build && npm test
cd mcp-server && npx tsc -b
```

Optional: `tied_validate_consistency` after project YAML mint.