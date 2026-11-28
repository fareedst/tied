---
name: Linked client MCP consumption for C# adversarial inquiry
overview: "Mint REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION so linked clients machine-verify store MCP dist exposes C# Mode B adapters; operator playbook for clipboard-file-deployment Mode B re-runs."
request_token: REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION
working_slug: REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION
refine: "refine-plan pass 1"
plan_phase: post-build
depth_tier: integrated
gate_policy: advisory
client_reference: clipboard-file-deployment
feedback_trace:
  - fb-mwznzvqn-utrsnm
  - fb-mwzww6oe-eiwcy3
  - fb-mx0jr2s0-7jzzoy
---

# PLAN — Linked client MCP consumption (C# adversarial inquiry)

**Primary REQ (new):** `[REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION]`  
**Upstream feedback:** client `clipboard-file-deployment` · store mirrors `fb-store-csharp-modeb-mwznzvqn`, `fb-store-csharp-binding-mwzww6oe`, `fb-mx0jr2s0-7jzzoy`  
**Predecessor store slices:** [csharp-mode-b](../REQ-TIED_ADVERSARIAL_INQUIRY/csharp-mode-b/PLAN.md), [csharp-evidence-binding](../REQ-TIED_ADVERSARIAL_INQUIRY/csharp-evidence-binding/PLAN.md), [mode-b-fidelity-spec-join](../REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-fidelity-spec-join/PLAN.md)  
**Client unblock:** `REQ-CSHARP_DEPLOY_APP` · `IMPL-CSHARP_PAYLOAD_PARSER`  
**Depth:** `integrated` · **gate_policy:** `advisory`  
**Build authority:** none until `@build-plan`

**Jev plan-skills adjunct:** skipped (MCP introspection + docs; no new plan-skill surface).  
**Plan process tools adjunct:** skipped.

---

## Refine pass 1 (Touchpoint 1 — RESOLVE)

### Sponsor decisions (recorded)

| Decision | Choice | Ladder |
| --- | --- | --- |
| TIED tracking | **New REQ** + `ARCH-TIED_LINKED_CLIENT_MCP_CONSUMPTION` + `IMPL-TIED_LINKED_CLIENT_MCP_CONSUMPTION` | **Costly** — new indexes and detail files |
| Primary failure mode | **Stale linked MCP process** after store `npm run build`, not missing C# parser source | Reversible |
| Capability surface | Extend `server_info.extensions["tied.adversarial-inquiry"]` with `mode_b_test_classifiers[]` and `dist_fingerprint` | Amend traceability to `[REQ-MCP_SERVER_INFO]` |
| Dist fingerprint v1 | **Runtime SHA-256** over sorted `mcp-server/dist/adversarial-inquiry/*.js` (exclude `.map`), resolved from `TIED_STORE_ROOT` env on the running server | Reversible (no build hook in v1) |
| Probe tool | **New read-only MCP tool** `tied_linked_mcp_capability_probe` (core profile) + `tied-cli` mirror; compares live `server_info` to on-disk store dist fingerprint | Reversible |
| False pass guard | Probe `stale: true` when fingerprint matches disk but `tool_revision` missing expected substring OR classifiers omit `csharp` | Reversible |
| Fidelity scope | **Out of scope** for this REQ — residual UNRESOLVED on client is advisory semantic_fidelity; document in playbook, do not relax `compareDirection` | Reversible |
| Cross-repo smoke | Required evidence: replay client paths with MCP env matching [clipboard-file-deployment `.cursor/mcp.json`](file:///Users/fareed/Documents/persante/repos/clipboard-file-deployment/.cursor/mcp.json) | Reversible |
| Feedback close | Reference `fb-mx0jr2s0-7jzzoy` at verification/close-out; optional client mirror row after smoke | Reversible |

### Canonical vocabulary (RECORD)

| Preferred term | Meaning |
| --- | --- |
| **Linked MCP consumption** | Client `mcp.json` executes store `mcp-server/dist/index.js` with `TIED_STORE_ROOT` / `TIED_CLIENT_*` paths; adapter behavior is store-owned |
| **Dist freshness gap** | On-disk store `dist` fingerprint newer than or different from values returned by the long-lived MCP `server_info` process |
| **Capability probe** | Read-only check that running MCP advertises Mode B classifiers (including `csharp`) consistent with built store dist |

See [`tied-project/vocab/tied-yaml-mcp.md`](../../vocab/tied-yaml-mcp.md) § Linked MCP consumption.

### Problem (current)

- Store shipped C# Mode B adapter, statement-tag binding, and spec-id join; unit tests pass.
- Client MCP config already points at store dist, but operators and agents lack a **machine check** that the **running** process includes those builds (Cursor MCP restart required after `npm run build`).
- Client obligation artifacts show `csharp-xunit` and `S-nn` tags but **UNRESOLVED** — often misread as “parser not deployed” rather than stale MCP or semantic_fidelity boundaries.

### Desired (summary)

| Slice | Deliverable |
| --- | --- |
| 0 | REQ/ARCH/IMPL tokens + vocab; CITDP under this folder |
| 1 | `server_info` extension fields + JSON schema + unit tests |
| 2 | `tied_linked_mcp_capability_probe` + dist fingerprint helper |
| 3 | Adoption doc § linked client + C# Mode B operator sequence |
| 4 | `evidence/client-smoke-playbook.md` + cross-repo inquiry replay |
| 5 | `evidence/refine-plan-gate-evidence.md` + advisory `pre_implementation` gate receipt |

Detail: [test-strategy.md](test-strategy.md) · CITDP: [CITDP-REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION.yaml](CITDP-REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION.yaml)

### Architecture

```mermaid
flowchart TB
  disk[store dist adversarial-inquiry]
  mcpProc[stdio MCP process]
  serverInfo[server_info extensions]
  probe[tied_linked_mcp_capability_probe]
  inquiry[tied_adversarial_inquiry_run]
  clientTests[client PayloadParserTests.cs]
  disk -->|fingerprint hash| probe
  mcpProc --> serverInfo
  serverInfo --> probe
  probe -->|stale diagnostic| operator[rebuild restart MCP]
  inquiry --> clientTests
```

### Non-goals

- Roslyn or C# production-code AST adapters
- Changing client `mcp.json` layout
- Fixing all UNRESOLVED fidelity rows on `PayloadParserTests` in this REQ
- Bundling `mcp-server` into client repos

### Costly choices (surface at build)

- New REQ vs amend-only (sponsor chose **new REQ**)
- BUILD_STAMP at compile time vs runtime dist hash (v1: **runtime hash**)

### Falsification (CITDP)

- Probe reports `stale: false` while `resolveModeBManifestProfile` on a live MCP call still returns `INVALID_INPUT` for `.cs`
- `server_info` omits `csharp` in classifiers after dist rebuild and MCP restart

---

## Build-plan sequence (ordered)

1. Author REQ/ARCH/IMPL detail + pseudo-code blocks with token comments
2. RED: `server_info` extension tests, fingerprint helper tests, probe tests
3. Implement fingerprint + `server_info` + probe tool registration
4. Adoption doc + client playbook evidence
5. Cross-repo smoke (clipboard-file-deployment paths)
6. `tied_validate_consistency`, advisory verification gate, feedback note on `fb-mx0jr2s0-7jzzoy`

---

## Do next

**`@build-plan`** on `tied-project/working/REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION/` (PLAN, CITDP, tracker, test-strategy on disk; `plan_phase: pre-implementation`).