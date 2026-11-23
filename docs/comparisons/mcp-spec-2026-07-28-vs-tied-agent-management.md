# MCP specification 2026-07-28 × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map the **Model Context Protocol** **2026-07-28** revision (stateless JSON-RPC, `server/discover`, MRTR input pattern, subscription stream, extension model, deprecation policy) to TIED as implemented in this repository—with emphasis on **protocol/host transport** vs **methodology authority** in `tied-project/`—not adopting the spec as TIED’s REQ graph or certifying stdd server conformance to **2026-07-28**. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners, `mcp-server` maintainers |
| **Source URL** | [MCP Specification 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28) (read-only fetch **2026-11-22**) |
| **Article capture (sibling)** | [mcp-spec-2026-07-28.md](mcp-spec-2026-07-28.md) — read-only; **reference only** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-22** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Record depth** | **`depth_tier: minimal`**, `gate_policy: advisory`, evidence-chain `profile_depth: not_measured` |
| **Executable follow-up** | Wave 3 **Defer** unless sponsor scopes **add-feature** for protocol upgrade and/or doc-only operator compose |
| **Distinct from** | [XY Developer MCP × TIED](xy-developer-mcp-vs-tied-agent-management.md) (vendor SaaS ops plane); [WebMCP × TIED](webmcp-website-mcp-vs-tied-agent-management.md) (browser bridge); [Traefik harness × TIED](traefik-harness-platform-vs-tied-agent-management.md) (harness vs platform seam); [Google Agent Skills × TIED](google-agent-skills-vs-tied-agent-management.md) (product skill packaging vs spec **Skills over MCP** extension) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [tied-yaml-mcp.md](../../tied-project/vocab/tied-yaml-mcp.md), [harness-platform-taxonomy.md](../../tied-project/vocab/harness-platform-taxonomy.md), [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md) |

---

## Executive summary

**Vendor-reported** **2026-07-28** is a **breaking** MCP revision relative to **2025-11-25**: it removes connection-scoped sessions and the **`initialize`** handshake, makes every JSON-RPC request carry protocol version and capabilities in **`_meta`**, mandates **`server/discover`**, replaces older resource-subscribe/SSE-resumability patterns with **`subscriptions/listen`**, introduces **Multi Round-Trip Requests (MRTR)** via `InputRequiredResult`, moves **Tasks** to an official extension, and deprecates **Roots**, **Sampling**, and **Logging** server features with documented migrations. Security guidance remains **implementor-owned**: consent, privacy, and treating tools as untrusted execution unless the server is trusted.

TIED’s center of gravity is **client methodology proof**, not protocol standard ownership. The stdd **TIED YAML MCP** (`mcp-server/`) is a **platform-adjacent authority** over **`tied-project/`** indexes—read/write via MCP tools, **`tied_config_get_base_path`**, **`tied_validate_consistency`**, **`tied_verify`** when enrolled—while **Cursor** (and similar hosts) own turn orchestration, tool approval UX, and multi-server composition. At capture time, stdd server metadata lists supported protocol versions through **`2025-11-25`** and tests still exercise **`initialize`** — **TIED-existing**; hosts on **2026-07-28** will require explicit upgrade work before claiming alignment.

**Compose-don’t-replace:** Use spec themes—**per-request version negotiation**, **deterministic `tools/list` ordering**, **cache hints**, **OpenTelemetry `_meta`**, **MRTR-shaped sponsor prompts**, **consent before tool calls**—to tune harness-adjacent operator docs and future `mcp-server` transport layers. Keep **REQ/ARCH/IMPL truth**, **checklist gates**, **write binding**, and **sponsor costly choices** on the TIED plane regardless of MCP revision.

| Center of gravity | MCP 2026-07-28 (**Vendor-reported**) | TIED (this repo) |
| --- | --- | --- |
| Primary artifact | JSON-RPC methods + transports + extensions | **`[REQ-*]` / `[ARCH-*]` / `[IMPL-*]`** YAML + pseudo-code |
| Session model | Stateless requests; no `Mcp-Session-Id` | Checklist **tracker** + working folders (out of band) |
| Tool discovery | `server/discover` + `tools/list` (+ subscriptions) | Skill PRELOAD + MCP tool profiles (`core` / `optin`) |
| Human gates | Host consent UX (non-normative) | Sponsor **consequence ladder**; **pre_implementation** |
| Async work | Tasks extension | Long-running verify/collect jobs (**TIED-existing** patterns) |
| Skills | **Skills over MCP** extension | `.cursor/skills/*` + bundled prompt-type skills (**distinct** layers) |
| Multi-step input | MRTR `input_required` | CITDP, sponsor questions, elicitation in IDE |
| Proof | Implementor test matrices | **`tied_validate_consistency`**, tests, gate receipts |

TIED effectiveness vs MCP conformance outcomes: **`not_measured`**.

---

## Source summary (MCP claims only)

Synthesizes [Wave 1 capture](mcp-spec-2026-07-28.md) and changelog/versioning pages (**Vendor-reported**; not exercised as a certified conformance suite in stdd).

- **Base protocol:** JSON-RPC; resources, prompts, tools; utilities for progress, cancellation, errors.
- **2026-07-28 major:** Stateless operation; `server/discover`; `subscriptions/listen`; MRTR; remove `ping` / logging level RPC in favor of per-request `_meta` log level; drop HTTP SSE resumability; renumber MCP error codes.
- **Extensions:** Tasks, Skills over MCP, MCP Apps—opt-in via capabilities.
- **Security:** User consent, privacy, tool safety; hosts SHOULD implement authorization UI.
- **Deprecation:** Roots, Sampling, Logging features; HTTP+SSE transport; DCR OAuth mechanism (with stated migrations).
- **Versioning:** Date-shaped ids; per-request negotiation; `UnsupportedProtocolVersionError` when unsupported.

---

## Relationship to sibling comparisons

| Sibling | What it owns | This document owns |
| --- | --- | --- |
| [XY × TIED](xy-developer-mcp-vs-tied-agent-management.md) | One vendor’s **hosted** tool catalog and org scopes | **Neutral spec** evolution affecting **any** MCP server/client |
| [WebMCP × TIED](webmcp-website-mcp-vs-tied-agent-management.md) | Page ↔ localhost MCP bridge | **Streamable HTTP / stdio** normative transport |
| [Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md) | Harness vs platform egress | **Protocol layer** under gateway; TIED MCP as governed dependency |
| [Google Agent Skills × TIED](google-agent-skills-vs-tied-agent-management.md) | Vendor skill SKUs for agents | Spec **Skills over MCP** **extension** negotiation (**Vendor-reported**) |

Methodology composition matrix **§2 new row**: **Defer** (sponsor).

---

## Harness lessons → TIED agent management

### Stateless protocol vs durable methodology sessions

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| No connection-scoped session; version in every `_meta` | Session bootstrap reads **AGENTS.md** each turn; tracker YAML persists | **Tension** — methodology state is **out-of-band** of MCP wire |
| `server/discover` before work | **`tied_config_get_base_path`** + **`server_info`** at session start | **Align** on upfront capability probe |
| Server-minted handles in tool args | Working folder tokens, `request_token` in trackers | **Composable** metaphor |

### Tool exposure and context discipline

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Deterministic `tools/list` order for caching | Ordered skill/tool docs in checklists | **Align** reduce context churn |
| `core` vs `optin` tool profiles (**TIED-existing**) | `TIED_MCP_TOOL_PROFILE` split | **Align** scope-minimal exposure ([tied-yaml-mcp](../../tied-project/vocab/tied-yaml-mcp.md)) |
| `ttlMs` / `cacheScope` on list results | Read-heavy MCP tools; merged index reads | **Composable** — implement **Defer** until host caches |
| `subscriptions/listen` for list changes | Host-driven refresh; no TIED subscribe API today | **Gap** for live tool-list sync |

### MRTR and sponsor/elicitation flow

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| `InputRequiredResult` + retry with `inputResponses` | Sponsor questions, **AskQuestion**, plan gates | **Composable** pattern for multi-step MCP tools |
| Removes separate elicitation completion notification | IDE-native user input suffices | **Align** with Cursor host ownership |
| `resultType` required on results | Structured tool errors + diagnostics | **Composable** for future YAML writers |

### Security and consent

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Untrusted tool annotations | Treat vendor comparisons + external URLs as untrusted until RESOLVE | **Align** |
| Explicit consent before tools | Cursor approvals; sponsor ladder for costly ops | **Align** |
| OAuth issuer binding rules | HTTP MCP bearer gate (**TIED-existing** for `tied mcp serve`) | **Composable** — not full OAuth stack in stdd |

### Extensions: Tasks, Skills, Apps

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Tasks extension (async, polling) | Quality evidence collect, long verify jobs | **Composable** — different semantics |
| **Skills over MCP** | `.cursor/skills` + bundled skills | **Tension** — same word, different mechanisms |
| MCP Apps (inline UI) | Canvas / in-chat UI tools | **Defer** product integration |

### Deprecation policy

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| 12-month deprecation window | Methodology bundle refresh via `tied-install --refresh` | **Composable** lifecycle metaphor |
| Deprecated Roots/Sampling/Logging | No TIED reliance on those MCP features observed | **Align** — low migration cost |
| HTTP+SSE transport deprecated | Streamable HTTP path in **`REQ-MCP_HTTPS_REMOTE_ACCESS`** | **Align** direction |

---

## Touchpoint 1 — RESOLVE

| MCP spec term | TIED preferred term / surface | Notes |
| --- | --- | --- |
| **Host** | Cursor / Claude Desktop **live executor** | [harness-platform-taxonomy](../../tied-project/vocab/harness-platform-taxonomy.md) |
| **Client** | In-host MCP connector | Not the human sponsor |
| **Server** | **TIED YAML MCP**, optional investigation MCPs | Platform-adjacent |
| **`server/discover`** | **`server_info`**, **`tied_config_get_base_path`** | Different payloads |
| **MRTR** | Multi-step checklist / sponsor elicitation | Not identical RPC |
| **Skills over MCP** | Cursor Agent **Skills** (`SKILL.md`) | **RESOLVE** homonym |
| **Tasks extension** | Background jobs / manifests | **Defer** equivalence |
| **Tools** | MCP `tools/call` | Includes YAML mutators — costly |
| **Resources** | `tied://` MCP resources (**TIED-existing** read patterns) | Not vendor article paste |

**RESOLVE charter (this comparison):** Names and mappings only; does not change sponsor intent authority or mint TIED tokens from prose.

### Disposition key

| Disposition | Meaning in this comparison |
| --- | --- |
| **Align** | TIED materially represents the external intent (scoped). |
| **Composable** | Combine without equivalence claims. |
| **Tension** | Partial overlap; proof boundary must be explicit. |
| **Gap** | External emphasis not in TIED core as-is. |
| **Defer** | Protocol upgrade engineering or host product choice. |

### Claim labeling

| Label | Use when |
| --- | --- |
| **Vendor-reported** | MCP specification claims not conformance-tested in stdd |
| **TIED-existing** | Committed stdd behavior cited (e.g. protocol **2025-11-25** support) |
| **Recommendation-only** | Suggestions not enforced by gates |
| **`not_measured`** | Whether **2026-07-28** alignment improves TIED client outcomes |

---

## Primary capability matrix

| Concern | TIED COG | Disposition | One-line rationale |
| --- | --- | --- | --- |
| Protocol version per request | Host + server negotiate | **Gap** until server ships **2026-07-28** |
| `server/discover` | `server_info` / config introspection | **Composable** |
| Stateless HTTP (no session header) | `tied mcp serve` HTTP tests | **Tension** — upgrade **Defer** |
| MRTR for multi-step tool input | Sponsor gates + AskQuestion | **Composable** |
| Tool profile minimization | `TIED_MCP_TOOL_PROFILE` | **Align** |
| Deterministic tool list order | Doc/skill ordering discipline | **Composable** |
| List-change subscriptions | None in TIED server | **Gap** |
| Tasks extension | Verify/collect jobs (non-MCP) | **Defer** bridge |
| Skills over MCP vs SKILL.md | Bundled skills independent of MCP | **Tension** |
| Consent before tool invoke | Host UI + sponsor ladder | **Align** |
| OpenTelemetry in `_meta` | Diagnostics / evidence envelopes | **Composable** |
| Write binding on YAML MCP | **`tied_config_get_base_path`** | **Align** stronger than generic MCP |
| REQ trace before implement | Not in MCP spec | **Gap** — TIED adds methodology |
| Deprecated Roots/Sampling | Not used by TIED MCP | **Align** low impact |
| OAuth / bearer for remote MCP | HTTP bearer gate **TIED-existing** | **Composable** |
| MCP Apps inline UI | Canvas optional | **Defer** |

---

## Authority boundary

```mermaid
flowchart TB
  subgraph mcpHost [MCP host plane Vendor-reported]
    consent[User consent and tool approval UX]
    discover[server/discover and version in _meta]
    mrtr[MRTR inputResponses retries]
    multi[Many MCP servers composition]
  end
  subgraph tiedHarness [TIED harness-adjacent]
    skills[Skills PRELOAD and prompt-types]
    task[Task subagents]
    vocab[tied-project vocab RESOLVE]
  end
  subgraph tiedCore [TIED platform-adjacent core]
    yaml[Project REQ ARCH IMPL YAML]
    gates[tied_checklist_gate_validate]
    verify[tied_verify pseudocode_validate]
    mcp[TIED YAML MCP writes]
    sponsor[Sponsor consequence ladder]
  end
  discover --> multi
  consent --> multi
  mrtr --> multi
  multi -.->|tools only| tiedHarness
  skills --> vocab --> yaml
  gates --> verify
  mcp --> yaml
  sponsor --> gates
  multi -.x|not token authority| yaml
  discover -.x|not checklist substitute| gates
```

MCP defines **how** hosts call servers; TIED defines **what** implementation proof means in **`tied-project/`**. A conforming MCP server does **not** imply **`tied_verify`** pass or REQ completeness.

---

## Anti-patterns

| Vendor lesson | TIED risk | Remedy |
| --- | --- | --- |
| Treating MCP tool success as REQ proof | False implement-complete | Checklist + **`tied_validate_consistency`** |
| Assuming **2026-07-28** because IDE is new | Wire mismatch / failed calls | Read **`server_info`** supported versions |
| Pasting spec sections into repo paths | License / no-source-copy violation | Wave 1 stub + paraphrase only |
| Collapsing **Skills over MCP** with Cursor skills | Wrong activation path | **RESOLVE** in vocab before compose |
| Skipping host consent because server “is trusted” | Arbitrary YAML writes | Sponsor approval; write binding |
| Using deprecated Roots instead of tool args | Future client breakage | Pass paths via tools/config (**Vendor-reported** migration) |
| Dual authority (MCP tool vs IMPL pseudo-code) | Silent divergence | LEAP when code/tests drift |
| **`yaml_index_*` on wrong base path** | Cross-repo corruption | **`tied_config_get_base_path`** every session |
| Blind retry after broken SSE stream (**pre-2026-07-28** habit) | Duplicate mutations | Re-issue request with new id per changelog |

---

## Compose-don’t-replace

| Tune with MCP-spec-inspired practice (harness/process) | Keep **TIED** authority |
| --- | --- |
| Per-request version + capability clarity | **`tied_config_get_base_path`** before YAML writes |
| Minimal exposed tools / deterministic list order | **`tied_checklist_gate_validate`** on REQ tracks |
| MRTR-style “ask then retry” for ambiguous tool input | **`tied_verify`** when verification-gated |
| Consent and untrusted-tool discipline | Sponsor **costly choice** on automation |
| OpenTelemetry context on MCP calls | Gate receipts — not vendor trace alone |
| `server/discover` before bulk automation | **[PROC-AGENT_REQ_CHECKLIST]** bootstrap |

---

## Bounded operator recommendations (Recommendation-only)

1. **Version pin awareness** — Before claiming MCP interoperability, list stdd **`supported_mcp_protocol_versions`** from **`server_info`** (**TIED-existing**) versus host **2026-07-28** expectations; plan upgrade as scoped REQ, not comparison prose.
2. **Dual vocabulary** — Document that **Skills over MCP** (spec extension) ≠ **Cursor `SKILL.md` skills** in client onboarding footnotes.
3. **Streamable HTTP only** — Treat HTTP+SSE as legacy in new remote MCP deployments; align with [tied-yaml-mcp](../../tied-project/vocab/tied-yaml-mcp.md) Streamable HTTP guidance.
4. **Write plane hygiene** — Even with perfect MCP consent UX, run **`tied_config_get_base_path`** before any mutating YAML tool — independent of protocol revision.
5. **MRTR for complex tools** — When authoring new MCP tools that need sponsor input, design host-visible multi-step flows (IDE questions) consistent with MRTR spirit without assuming hosts implement MRTR yet.
6. **Multi-MCP** — Follow [Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md): TIED MCP = methodology truth; other MCPs = product/runtime deps.

---

## Phased recommendations (doc-first)

| Phase | Action | Status |
| --- | --- | --- |
| **0** | Wave 1 stub + this analysis + `.gitignore` allowlist | **Done** (2026-11-22) |
| **1** | `mcp-server` spike: **2026-07-28** negotiation + `server/discover` + drop initialize in tests | **In progress** — [REQ-MCP_PROTOCOL_2026_07_28](../../tied-project/requirements/REQ-MCP_PROTOCOL_2026_07_28.yaml) / [working PLAN](../../tied-project/working/REQ-MCP_PROTOCOL_2026_07_28/PLAN.md); preview via `TIED_MCP_PROTOCOL_2026_PREVIEW`; full stateless HTTP interop deferred |
| **2** | Operator footnote: protocol revision vs AGENTS bootstrap | **Defer** — doc-only |
| **3** | Vocab: **Skills over MCP** vs bundled skills | **Defer** |
| **4** | Methodology matrix row “MCP spec revision” | **Defer** |
| **5** | Subscriptions/listen for tool-profile changes | **Defer** — costly |

---

## Explicit non-adoptions

- Replacing TIED **REQ/ARCH/IMPL** with MCP **tools/resources** as methodology authority
- Treating MCP **security best practices** checklists as substitutes for **`tied_checklist_gate_validate`**
- Mandating **Skills over MCP** extension for all bundled prompt-type skills
- Auto-minting `[REQ-*]` from this comparison or Wave 1 stub
- Importing **Vendor-reported** deprecation timelines as committed stdd release dates without engineering proof
- Running conformance suites against production sponsor corpora without scoped security review

---

## Proof boundary

- MCP specification themes are **Vendor-reported** from read-only URL fetch **2026-11-22**; they are **not** stdd conformance test results, **`tied_verify`** outcomes, or Interop certification unless noted.
- Cited stdd protocol support (**through 2025-11-25**, initialize in tests) is **TIED-existing** at authoring time; **2026-07-28** alignment is **not** claimed here.
- Wave 3 behavior changes require normal TIED workflows (**add-feature**, **build-plan**, LEAP, tests)—not comparison markdown alone.
- stdd did **not** execute a certified MCP **2026-07-28** client–server matrix against all transports during authoring.

---

## Related documents

- [Wave 1 capture](mcp-spec-2026-07-28.md)
- [External three-wave comparison template](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- [TIED YAML MCP vocab](../../tied-project/vocab/tied-yaml-mcp.md)
- [XY Developer MCP × TIED](xy-developer-mcp-vs-tied-agent-management.md)
- [Traefik harness × TIED](traefik-harness-platform-vs-tied-agent-management.md)
- [Methodology composition matrix](methodology-composition-matrix.md)
- [Working plan](../../tied-project/working/DOC-MCP-SPEC-2026-07-28-COMPARISON/PLAN-refine-pass1.md)
- [Agent req implementation checklist](../../tied-bundle/docs/agent-req-implementation-checklist.md)