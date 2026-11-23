---
name: MCP protocol 2026-07-28 compat
overview: "Wave 3 Phase 1 from mcp-spec comparison: additive MCP protocol revision 2026-07-28 on tied-yaml server (stdio + Streamable HTTP) while retaining 2025-11-25 interop."
plan_phase: implementation
todos:
  - id: sdk-readiness
    content: Slice A — npm SDK spike; record evidence/sdk-readiness-receipt.md
    status: pending
  - id: tied-stack
    content: Slice PRE — REQ/ARCH/IMPL + pseudo-code via build-plan (TIED MCP)
    status: pending
  - id: red-protocol
    content: RED — SC-MCP-2026-* contract + transport tests
    status: pending
  - id: green-transport
    content: GREEN — dual negotiate HTTP/stdio per IMPL-MCP_PROTOCOL_2026_07_28
    status: pending
  - id: leap-legacy
    content: LEAP IMPL-MCP_HTTP_SERVER pseudo-code (stateful vs stateless per revision)
    status: pending
  - id: close-out
    content: CITDP persist; tied_validate_consistency; comparison phased row back-link
    status: pending
isProject: true
---

# [REQ-MCP_PROTOCOL_2026_07_28] — MCP 2026-07-28 backward-compatible server (refined)

**Refined:** 2026-11-22 (`refine-plan` from Cursor plan `mcp_2026-07-28_wave_3_601253f0`)  
**CITDP:** [CITDP-REQ-MCP_PROTOCOL_2026_07_28.yaml](./CITDP-REQ-MCP_PROTOCOL_2026_07_28.yaml)  
**Tracker:** [checklist-tracker.yaml](./checklist-tracker.yaml)  
**Test strategy:** [test-strategy.md](./test-strategy.md)  
**Source analysis:** [mcp-spec-2026-07-28-vs-tied-agent-management.md](../../../docs/comparisons/mcp-spec-2026-07-28-vs-tied-agent-management.md)

**Depth / gates:** `profile_depth: minimal`, `gate_policy: advisory`, `depth_tier: minimal`  
**plan_phase:** `pre-implementation` — implementation authority starts at **`@build-plan`** only.

---

## Refine — RESOLVE and decisions

### Sponsor choices (locked)

| Decision | Choice |
| --- | --- |
| **Wave 3 slice** | Phase **1 compat** only (sponsor `add-feature` 2026-11-22) |
| **Protocol target** | Advertise and interoperate with **`2026-07-28`** while keeping **`2025-11-25`** (and older listed) clients working |
| **Transports** | **stdio** + **Streamable HTTP** ([REQ-MCP_HTTPS_REMOTE_ACCESS](../../requirements/REQ-MCP_HTTPS_REMOTE_ACCESS.yaml)) |
| **Out of scope v1** | MRTR, `subscriptions/listen`, Tasks / Skills-over-MCP / MCP Apps extensions |

### Canonical terms (RECORD → vocab Slice F on build)

| Preferred | Meaning |
| --- | --- |
| **negotiated protocol revision** | Date-shaped MCP wire version (`2025-11-25` \| `2026-07-28`) chosen per request or discover — distinct from **tool contract semver** and **methodology semver** |
| **stateless Streamable HTTP** | 2026-07-28 transport without `Mcp-Session-Id` / connection session (**Vendor-reported** changelog) |
| **legacy initialize handshake** | `initialize` + `notifications/initialized` path for pre-stateless clients |
| **`server/discover`** | Mandatory MCP RPC listing supported protocol versions, capabilities, identity (**Vendor-reported**) |

### SDK readiness (refine finding — **TIED-existing** observation 2026-11-22)

| Fact | Implication |
| --- | --- |
| npm **`@modelcontextprotocol/sdk` latest = 1.32.2** | No published build yet exposes **`2026-07-28`** symbols in this repo’s `node_modules` |
| **Slice A gate** | build-plan **blocks GREEN** on transport until SDK ≥ documented minimum **or** sponsor accepts **scaffold-only** slice (constants + server_info + RED tests with `@ts-expect-error` / skip) |

**Reversible choice (default):** If SDK lag persists, ship **B-only** (server_info lists `2026-07-28` as *planned* with feature flag `TIED_MCP_PROTOCOL_2026_PREVIEW=1`) — **costly**; default is **wait for SDK** and land A+B+C+D in one build-plan.

### Reversible choices (implement defaults)

| Decision | Default | Rationale |
| --- | --- | --- |
| HTTP session mode | **Negotiated:** `2025-11-25` → **stateful** `sessionIdGenerator` (today); `2026-07-28` → **stateless** transport config when SDK supports | Resolves LEAP tension with [REQ-MCP_HTTPS_REMOTE_ACCESS PLAN](../../../tied-project/working/REQ-MCP_HTTPS_REMOTE_ACCESS/PLAN.md) “Stateful session” row — superseded **per revision**, not globally |
| stdio entry | Keep **`dist/index.js`** thin; no second HTTP-only binary change | [IMPL-MCP_HTTP_SERVER](../../implementation-decisions/IMPL-MCP_HTTP_SERVER.yaml) |
| `server_info` | Report **negotiated** `mcp_protocol_version` + full `supported_mcp_protocol_versions` including `2026-07-28` when enabled | [REQ-MCP_SERVER_INFO](../../requirements/REQ-MCP_SERVER_INFO.yaml) satisfaction criteria |
| Discover RPC | Delegate handler wiring to **SDK** when available; else minimal stub returning supported versions + `tied-yaml` identity | Avoid duplicating full spec parser in stdd |
| Cursor default config | **No** change to `tied-install` stdio defaults | Operator interruption budget |

### Costly choices (accepted)

| Risk | Mitigation |
| --- | --- |
| **SDK delay** | Document blocker in [evidence/sdk-readiness-receipt.md](./evidence/sdk-readiness-receipt.md); no false “conformant” claims in README |
| **Dual HTTP behavior** | Tests label `SC-MCP-2026-HTTP-STATELESS` vs `SC-MCP-2025-HTTP-STATEFUL`; single code path selected by negotiated version |
| **Wrong protocol advertised** | Negative test unsupported version; `server_info` must not claim support without passing tests |
| **Methodology conflation** | Vocab row: MCP revision ≠ TIED token authority ([tied-yaml-mcp.md](../../vocab/tied-yaml-mcp.md)) |

### Non-goals (v1)

- Full MCP conformance certification suite
- MRTR, subscriptions, deprecated Roots/Sampling/Logging server features
- Wave 3 comparison Phases 2–4 (doc compose) — **non-tied-plan** optional
- Replacing checklist gates with MCP security narrative

### LEAP touchpoints (build-plan)

| Artifact | Change |
| --- | --- |
| [IMPL-MCP_HTTP_SERVER-pseudocode.md](../../implementation-decisions/IMPL-MCP_HTTP_SERVER-pseudocode.md) | HTTP CONNECT branch: stateful vs stateless |
| [IMPL-MCP_SERVER_INFO-pseudocode.md](../../implementation-decisions/IMPL-MCP_SERVER_INFO-pseudocode.md) | Negotiated version in snapshot |
| New **IMPL-MCP_PROTOCOL_2026_07_28** sidecar | `DISCOVER_SERVER`, `NEGOTIATE_PROTOCOL_VERSION`, `SELECT_HTTP_TRANSPORT_MODE` |

---

## Architecture (build-plan target)

### Module boundaries

| Module | Path | Responsibility |
| --- | --- | --- |
| `server-info/constants` | `mcp-server/src/server-info/constants.ts` | `SUPPORTED_MCP_PROTOCOL_VERSIONS` + default newest |
| `protocol-negotiation` (new) | `mcp-server/src/protocol-negotiation.ts` | Parse `_meta` / initialize params; pick revision; errors |
| `mcp-http-server` | `mcp-server/src/mcp-http-server.ts` | Transport factory per negotiated revision |
| `tied-mcp-server-factory` | `mcp-server/src/tied-mcp-server-factory.ts` | Capabilities for discover when SDK hooks exist |
| Tests | `mcp-http-server.test.ts`, `tool-profile-stdio.test.ts`, `server-info.test.ts` | Dual-era matrix |

```mermaid
flowchart TB
  client[Host client]
  negotiate[NEGOTIATE_PROTOCOL_VERSION]
  subgraph transport [Transport select]
    stdioLegacy[stdio initialize path]
    stdioNew[stdio _meta per request]
    httpOld[HTTP stateful session]
    httpNew[HTTP stateless]
  end
  tools[TIED YAML tools unchanged]
  client --> negotiate
  negotiate -->|2025-11-25| stdioLegacy
  negotiate -->|2025-11-25| httpOld
  negotiate -->|2026-07-28| stdioNew
  negotiate -->|2026-07-28| httpNew
  stdioLegacy --> tools
  stdioNew --> tools
  httpOld --> tools
  httpNew --> tools
```

---

## Implementation slices (build-plan order)

| Order | Slice | Depends | Deliverable |
| ---: | --- | --- | --- |
| **A** | SDK readiness | — | [evidence/sdk-readiness-receipt.md](./evidence/sdk-readiness-receipt.md); pinned SDK version in `mcp-server/package.json` |
| **PRE** | TIED stack | — | REQ/ARCH/IMPL YAML + pseudo-code via MCP; [semantic-tokens.yaml](../../semantic-tokens.yaml) |
| **B** | Constants + server_info | PRE, A | `2026-07-28` in contracts; Ajv green |
| **C** | HTTP dual mode | A, B | `mcp-http-server.ts` + tests |
| **D** | stdio dual mode | A, B | `tool-profile-stdio.test.ts` + negotiation unit tests |
| **E** | Smoke | C, D | `npm test` + `npx tsc -b` in `mcp-server` |
| **F** | Vocab + outreach line | E | One row in `tied-yaml-mcp.md`; comparison phased table cites working REQ path |

### Compose-don’t-replace

| Tune (harness / wire) | Keep TIED authority |
| --- | --- |
| Protocol revision in `server_info` | `tied_config_get_base_path` before writes |
| Host consent UX (Cursor) | Checklist gates |
| Discover capabilities list | REQ/ARCH/IMPL graph |

---

## REQ / ARCH / IMPL sketch (build-plan mint)

### REQ-MCP_PROTOCOL_2026_07_28

**Satisfaction criteria (draft):**

- `SC-MCP-DISCOVER` — `server/discover` (or SDK equivalent) returns `2026-07-28` in supported set when feature enabled
- `SC-MCP-DUAL-STDIO` — Legacy initialize and stateless `_meta` paths both reach `tools/list`
- `SC-MCP-DUAL-HTTP` — Bearer gate unchanged; stateful vs stateless per revision tests pass
- `SC-MCP-SERVER-INFO` — `supported_mcp_protocol_versions` includes `2026-07-28`
- `SC-MCP-UNSUPPORTED` — Unsupported version rejected without corpus mutation

### ARCH-MCP_PROTOCOL_2026_07_28

Negotiation seam: host revision → transport profile → unchanged tool handlers.

### IMPL-MCP_PROTOCOL_2026_07_28

Pseudo-code blocks: `DISCOVER_SERVER`, `NEGOTIATE_PROTOCOL_VERSION`, `SELECT_HTTP_TRANSPORT_MODE`.

---

## Changelog (refine-plan)

| Date | Agent | Note |
| --- | --- | --- |
| 2026-11-22 | refine-plan | Initial working folder; SDK 1.32.2 blocker documented; dual HTTP session policy; plan_phase pre-implementation |
| 2026-11-22 | refine-plan | Advisory `pre_implementation` gate **allowed** — `gates/pre_implementation-2026-11-23T00-49-01-425Z.json` |

---

## Do next

**`@build-plan`** on this file: `tied-project/working/REQ-MCP_PROTOCOL_2026_07_28/PLAN.md`

Do **not** `@close-out` until verification slice E passes.