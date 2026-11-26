# Jaah API × TIED agent management

| Field | Value |
| --- | --- |
| **Purpose** | Map Jaah's **console-backed HTTP API for running coding agents on tasks** to TIED in this repository — emphasis on where a platform-owned task and agent surface sits relative to TIED gates, proof, and sponsor authority. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [docs.jaah.ai/jaah-api](https://docs.jaah.ai/jaah-api) (Jaah, undated index page; read 2026-11-26) |
| **Article capture (sibling)** | [jaah-api.md](jaah-api.md) — read-only; **reference only** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-26** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Executable follow-up** | None proposed. Any Wave 3 item would target working REQ paths or bundle docs, not this file. |
| **Distinct from** | See [Relationship to sibling comparisons](#3-relationship-to-sibling-comparisons). |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [routing.md](../../tied-project/vocab/routing.md), [sponsor-agent-relationship](../../tied-project/vocab/sponsor-agent-relationship.md) |

---

## 1. Executive summary

**Vendor center of gravity (Jaah-reported):** an organization-facing platform where tasks are the unit of agent work. The API is the surface the web console uses to create, start, pause, and complete tasks; manage agents, agent accounts, credentials, automations, schedules, triggers, and webhooks; and read sessions, billing, and audit data. The index also advertises signed outgoing webhooks, inbound signed triggers, agent scoreboards and routing, and a signed AI-provenance manifest for each finished task or epic.

**TIED center of gravity (this repo):** a methodology and MCP/CLI layer that keeps requirement, architecture, and implementation tokens in YAML under sponsor control, runs gates (`tied_verify`, `pseudocode_validate`, checklist gates) as the authority for "done", and treats agent output as evidence to be verified rather than as proof.

**Compose-don't-replace:** a team could let Jaah run agent sessions against repositories while TIED remains the place where requirements, gate outcomes, and sponsor decisions are recorded. The two overlap on "who started this agent, on what work, and was it accepted", so the boundary must be explicit. This analysis does not claim Jaah's provenance manifest or routing is equivalent to any TIED gate.

| Dimension | Jaah (Jaah-reported) | TIED (this repo) |
| --- | --- | --- |
| Unit of work | Task, feature, epic | REQ / ARCH / IMPL token and checklist |
| Acceptance | Platform task state, sessions, manifests | Gates and verify outcomes; sponsor ladder |
| Agent routing | Scoreboards and router picks | Operator / prompt-type selection; no automatic router authority |
| Provenance | Signed AI-provenance manifest per finished task | Evidence envelopes and gate receipts |
| API stability | Index says endpoints are the console's own | Local MCP and CLI contracts in this repo |

## 2. Source summary (Jaah claims only)

- Jaah describes the API as the HTTP API its web console calls; it is not presented as a separately designed public API (**Jaah-reported**).
- Paths sit under `/api/`; responses are JSON unless an endpoint says otherwise (**Jaah-reported**).
- Auth is described on a separate page; the index does not name the header (**not read**).
- Rate-limited endpoints and limits are on a separate page; no numbers on the index (**not read**).
- List endpoints are paginated; errors have their own page (**Jaah-reported**).
- Outgoing webhooks deliver task and pull-request events as signed requests; inbound triggers can file tasks on a signed webhook (**Jaah-reported**).
- Signed AI-provenance compliance manifests are generated for each finished task and epic (**Jaah-reported**; signature scheme not described on the index).
- Agent performance scoreboards and an agent router are described; no measured outcomes are given (**Jaah-reported**; `not_measured` for TIED).
- No GA or beta status, no pricing, no SDKs, and no API version scheme appear on the index (**not stated**).

## 3. Relationship to sibling comparisons

This document owns the **API-as-console-surface** lens: how a platform's HTTP task and agent endpoints relate to TIED's proof boundary. It does not own harness internals, trace benches, or methodology composition.

| Sibling | Lens | Overlap here |
| --- | --- | --- |
| [LaneConductor agent management](laneconductor-agent-management-vs-tied-agent-management.md) | Agent work visibility and management | Both treat agent runs as something a team must see and control; LaneConductor is a visibility lens, this is an API surface lens |
| [zeroshot](the-open-engine-zeroshot-vs-tied-agent-management.md) | Agent orchestration engine | Both run agents against tasks; zeroshot is an engine, Jaah is a hosted console-backed platform |
| [MCP spec 2026-07-28](mcp-spec-2026-07-28-vs-tied-agent-management.md) | Protocol contract for tools | Both expose agent-facing interfaces; MCP is an open protocol, Jaah's surface is proprietary and console-shaped |

## 4. Harness lessons → TIED agent management

### 4.1 Task as the unit of agent work

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Task creates, starts, pauses, completes agent runs (Jaah) | REQ / IMPL tokens and checklist state | TIED tokens are sponsor-owned records; Jaah tasks are platform records. Mirroring one to the other needs an explicit link, not a shared id |

### 4.2 Provenance and acceptance

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Signed AI-provenance manifest per finished task (Jaah-reported) | Gate receipts and evidence envelopes | A signed manifest records who ran what; it does not by itself show the work met a requirement. TIED gates remain the acceptance authority |

### 4.3 Automation and triggers

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Automations, schedules, inbound signed triggers | Sponsor-initiated skill runs and LEAP proposals | Automatic task filing from events needs the same approval path as any other mutation; no automatic `[REQ-*]` mint from an event |

### 4.4 Routing and scoreboards

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Agent router picks and scoreboards (Jaah-reported) | Operator-selected prompt types and profiles | Routing choices are vendor-internal. TIED keeps the choice visible and reviewable; scoreboard numbers are not TIED effectiveness evidence |

## 5. Touchpoint 1 — RESOLVE

Vocabulary used in this comparison:

| Term | Jaah meaning (Jaah-reported) | TIED meaning |
| --- | --- | --- |
| Task | Unit of agent work | Not a TIED term; closest is a checklist step under a token |
| Session | Recorded agent run | Agent run evidence; no session store in TIED core |
| Agent account | Model-provider account an agent runs on | Client-owned credential; out of TIED scope |
| Manifest | Signed provenance record | Evidence envelope / gate receipt |

**Disposition key** (from the sibling template): **Align**, **Composable**, **Tension**, **Gap**, **Defer**.

**Claim labels:** `Jaah-reported` for all platform claims; `TIED-existing` only where a TIED surface is named; `not_measured` for any effectiveness claim; `Recommendation-only` for operator items.

## 6. Primary capability matrix

| Concern | TIED COG | Disposition | Rationale |
| --- | --- | --- | --- |
| Task as unit of work | Requirement tokens and checklist | Tension | Different record owners; link rather than merge |
| Acceptance of done | Gates and verify | Align | TIED keeps gates authoritative; Jaah task state is not treated as acceptance |
| Provenance record | Evidence envelope | Composable | Signed manifest can sit beside TIED evidence without equivalence claims |
| Agent routing | Operator choice | Defer | Routing is a platform product choice |
| Scoreboards | None as proof | Gap | TIED does not use vendor scoreboards as evidence |
| Automations / triggers | Sponsor-approved changes | Tension | Event-driven filing needs the same approval ladder |
| Webhook delivery | No TIED webhook core | Defer | Client infrastructure |
| Credentials and agent accounts | Client-owned | Defer | Out of TIED scope |
| Audit and billing | Not TIED core | Defer | Vendor product |
| API stability | Local MCP / CLI contracts | Gap | Index says endpoints are console-internal; no versioning promise |
| Pagination and errors | Local tooling conventions | Composable | Standard HTTP practice; no TIED change needed |
| Support assistant | None | Defer | Vendor product |

## 7. Authority boundary

```mermaid
flowchart LR
  E[Jaah console and API<br/>tasks, agents, triggers] --> H[Harness-adjacent<br/>sessions, webhooks, manifests]
  H --> T[TIED core<br/>REQ/ARCH/IMPL YAML, gates, verify]
  S[Sponsor] --> T
  T -. acceptance authority .-> H
```

Jaah's console and API sit outside TIED. Their sessions and manifests are evidence inputs. TIED gates and sponsor decisions remain the acceptance authority.

## 8. Anti-patterns

| Vendor lesson | TIED risk | Remedy |
| --- | --- | --- |
| Treat the platform's task state as done | Acceptance without gate evidence | Require `tied_verify` / checklist gate receipts before any done claim |
| Trust a signed provenance manifest as correctness proof | Signature confirms origin, not quality | Record the manifest as provenance only; keep gates as acceptance |
| Let an event trigger file work automatically | Unreviewed work enters the backlog | Route event-filed work through sponsor review |
| Build against console-internal endpoints | Breaking changes without notice | Pin to documented sub-pages only; re-check before any integration |
| Use scoreboards to choose agents for TIED work | Vendor-internal metric drives choice | Keep choice an operator decision; cite scores as `Jaah-reported` only |
| Pasting Jaah docs into repository paths | Vendor text committed to the repo | Keep the capture as a stub; paraphrase only |

## 9. Compose-don't-replace table

| Jaah capability | Keep in Jaah | Keep in TIED |
| --- | --- | --- |
| Run agent sessions on repo tasks | Yes | — |
| Provenance manifest | Yes (vendor record) | Evidence envelope reference |
| Acceptance of requirement work | — | Yes (gates, sponsor) |
| Routing and scoreboards | Yes | — |
| Requirement, ARCH, IMPL tokens | — | Yes |

## 10. Bounded operator recommendations (Recommendation-only)

1. Read the **auth**, **rate-limits**, and **errors** sub-pages before any integration decision; this analysis used only the index.
2. If a team uses Jaah, record each Jaah task id next to the TIED token it serves, as a text link in the working plan, not as a token.
3. Do not treat Jaah provenance manifests or scoreboards as TIED effectiveness evidence.
4. Route any event-driven or automated task filing through the same sponsor approval as other TIED mutations.

## 11. Phased recommendations (doc-first)

- **Phase 0 (this document):** Reference-only capture and analysis.
- **Phase 1 (Defer):** If a sponsor wants an integration, read the sub-pages, then scope it with `add-feature` in a separate working folder.
- **Phase 2 (Defer):** Any change to TIED gate or evidence behavior routes to `add-feature` → `build-plan` → `close-out`. No REQ token is minted here.

Wave 3 default for this source: **Defer**.

## 12. Explicit non-adoptions

- No adoption of Jaah's console endpoints as a TIED dependency.
- No use of Jaah's routing or scoreboards to select agents for TIED work.
- No treatment of Jaah's signed manifests as TIED acceptance.
- No mirroring of Jaah task state into `tied-project/` YAML.

## 13. Proof boundary

- All Jaah claims are **Jaah-reported** and come from the index page only.
- No Jaah endpoint was called. No Jaah tests or scripts were run.
- Effectiveness of Jaah's routing, manifests, or automations for TIED is **`not_measured`**.
- This document does not mint `[REQ-*]`, `[ARCH-*]`, or `[IMPL-*]` tokens and does not call `tied_checklist_gate_validate`.

## 14. Related documents

- [jaah-api.md](jaah-api.md) — Wave 1 capture (stub)
- [laneconductor-agent-management-vs-tied-agent-management.md](laneconductor-agent-management-vs-tied-agent-management.md)
- [the-open-engine-zeroshot-vs-tied-agent-management.md](the-open-engine-zeroshot-vs-tied-agent-management.md)
- [mcp-spec-2026-07-28-vs-tied-agent-management.md](mcp-spec-2026-07-28-vs-tied-agent-management.md)
- [AGENTS.md](../../AGENTS.md)
- [routing.md](../../tied-project/vocab/routing.md)
