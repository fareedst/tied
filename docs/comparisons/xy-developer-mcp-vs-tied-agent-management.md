# XY Developer MCP × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map **XY.ai**’s **hosted Streamable HTTP MCP** (scope-filtered tool plane for agents, Planner workspaces, governed workflows, credentials metadata, and human-gated publish paths) to TIED as implemented in this repository—with emphasis on **SaaS control-plane authority** vs **client `tied-project/`** proof—not adopting XY as TIED core or certifying vendor governance outcomes. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [XY Developer MCP](https://www.xy.ai/developers/mcp) (read-only fetch **2026-11-22**) |
| **Article capture (sibling)** | [xy-developer-mcp.md](xy-developer-mcp.md) — read-only; **reference only** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-22** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Record depth** | **`depth_tier: minimal`**, `gate_policy: advisory`, evidence-chain `profile_depth: not_measured` |
| **Executable follow-up** | Wave 3 **Defer** unless sponsor scopes **add-feature** / **build-plan** or doc-only dual-MCP operator compose |
| **Distinct from** | [WebMCP × TIED](webmcp-website-mcp-vs-tied-agent-management.md) (browser-local MCP bridge); [Traefik harness × TIED](traefik-harness-platform-vs-tied-agent-management.md) (harness/platform seam); [Plannotator × TIED](plannotator-review-inbox-vs-tied-agent-management.md) (local review inbox); [bdfinst Agentic Dev Team × TIED](bdfinst-agentic-dev-team-vs-tied-agent-management.md) (Claude Code plugins); [AWS multi-coding harness × TIED](aws-multi-coding-harness-compare-vs-tied-agent-management.md) (IDE harness compare); [Open governance cannot sense × TIED](open-governance-cannot-sense-vs-tied-agent-management.md) (governance sensing) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [tied-yaml-mcp.md](../../tied-project/vocab/tied-yaml-mcp.md), [harness-platform-taxonomy.md](../../tied-project/vocab/harness-platform-taxonomy.md), [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md) |

---

## Executive summary

**XY-reported** documentation describes a **single production HTTP MCP endpoint** that exposes a large **scope-gated** tool catalog for operating an XY organization: catalog agents and installations, Knowledge Bases, workflow **Planner** sessions, Browser Studio, Queue UI design, analytics reads and **dashboard proposals**, schedules, execution observability, and **credential ID discovery** (never plaintext secrets). **OAuth** binds interactive clients to a human, organization, resource, and approved scopes; **Personal** and **Service** API keys support interactive vs unattended automation with different approval semantics (e.g., queue **system** approve vs personal OAuth).

Operational docs stress **visible lifecycles** (ordered tool sequences), **optimistic concurrency** on Planner sends (`state_version`, `run_id`), **bounded polling** with cursor discipline after ambiguous responses, and **hard stops** before human-only actions (dashboard/queue **publication**, many **PREVIEW_READY** states). Models are instructed not to exfiltrate vault secrets into chat, not to invent trace links, and not to run a **second planning loop** in the host chat while a native Planner session owns the plan.

TIED’s center of gravity is **methodology traceability and implement-complete proof in client repositories**: vocabulary RESOLVE/RECORD, CITDP, REQ → ARCH → IMPL with **essence_pseudocode**, checklist gates, MCP-first **project** YAML via **`tied-yaml`**, **`tied_config_get_base_path`**, **`tied_validate_consistency`**, **`tied_verify`** when enrolled, LEAP, and the sponsor **consequence ladder**. The stdd default **TIED YAML MCP** is a **platform-adjacent authority** over `tied-project/` indexes—not a remote workflow runtime.

**Compose-don’t-replace:** Borrow **scope-minimal tool exposure**, **explicit publish vs preview stops**, **test-default execution**, **idempotent mutation replay discipline**, and **human-vs-system approval lanes** as harness-adjacent operator patterns. Keep **REQ/ARCH/IMPL truth**, **checklist gate receipts**, **MCP base path**, and **sponsor costly choices** on the TIED plane.

| Center of gravity | XY Developer MCP (**Vendor-reported**) | TIED (this repo) |
| --- | --- | --- |
| Primary artifact | XY workflows, agents, KBs, queue/dashboard versions | **`[REQ-*]` / `[ARCH-*]` / `[IMPL-*]`** YAML + pseudo-code |
| MCP role | Remote **product control plane** | Local **methodology DB** read/write |
| Authority | Org scopes, feature flags, web publish | **`tied-project/`** + checklist gates |
| Human gate | PREVIEW_READY, web approve, explicit `confirm` | Sponsor ladder; **pre_implementation** |
| Planner / build | Native Planner session owns plan | **add-feature** / **build-plan** + IMPL TDD |
| Secrets | Credential IDs via MCP; vault in UI/REST | No secrets in chat; env / MCP config hygiene |
| Observability | Trace paths, durable progress cursors | Tests, gate receipts, optional evidence collect |
| Multi-MCP | One vendor endpoint + scopes | TIED + cursor + optional investigation MCPs |

TIED effectiveness vs XY operational outcomes: **`not_measured`**.

---

## Source summary (XY claims only)

Synthesizes [Wave 1 capture](xy-developer-mcp.md). Unless reproduced in stdd, claims are **Vendor-reported** from read-only doc fetch **2026-11-22**.

- **Transport:** Streamable HTTP `https://mcp.xy.ai/mcp`.
- **Auth paths:** OAuth discovery without static bearer; or API key with minimal scopes in a private environment.
- **Discovery:** Authenticated `tools/list` filtered to granted scopes; public doc may list full contracts separately.
- **Agents:** List/discover/match tasks → custom requests → install → execute with hosted authorization handoffs when needed.
- **Knowledge Base:** URL or signed-upload file pipelines; wait for indexing before Q&A execution.
- **Planner:** Workspace list/create/get/send/wait/events/publish; retired older build-based Planner MCP tools (**Vendor-reported**).
- **Governance:** Dashboard proposals require registered governed query refs; proposals end at **PREVIEW_READY**; human web publish required.
- **Queue UI:** Design/publish lifecycle; split between human review and **system key** approve path.
- **Execution:** `workflow_execute` **test-by-default**; production needs explicit user consent; trace path returned for observability.
- **Credentials:** `credentials:read` for metadata/IDs; prohibition on sharing passwords/TOTP in model chat.
- **Webhooks:** Signing secrets, deduplication, explicit subscription scopes (**Vendor-reported** sequence).
- **Audit:** Per-call request ID and payload-free audit record (**Vendor-reported**).
- **Cross-reference:** In-app **WebMCP** naming for test-run labeling on workflows (**Vendor-reported**; not the Jason McGhee WebMCP project unless sponsor equates them).

---

## Relationship to sibling comparisons

| Sibling | What it owns | This document owns |
| --- | --- | --- |
| [WebMCP × TIED](webmcp-website-mcp-vs-tied-agent-management.md) | Browser page registers tools via localhost bridge | **Vendor-hosted** HTTP MCP for **enterprise workflow ops** |
| [Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md) | Generic harness vs platform seam vocabulary | **Concrete SaaS** scope + publish boundary exemplar |
| [Plannotator × TIED](plannotator-review-inbox-vs-tied-agent-management.md) | Local plan review MCP | **Remote** queue/dashboard review queues in XY web |
| [bdfinst × TIED](bdfinst-agentic-dev-team-vs-tied-agent-management.md) | Claude Code `/specs`→`/pr` marketplace | **HTTP MCP** ops surface, not IDE plugin SKU |
| [Open governance × TIED](open-governance-cannot-sense-vs-tied-agent-management.md) | Sensing limits of open governance | **Vendor-enforced** scope filtering + audit (**Vendor-reported**) |
| [Hackernoon observability contract × TIED](hackernoon-observability-contract-ci-vs-tied-agent-management.md) | CI observability contracts | XY **run phases** and progress cursors as runtime narrative |

Methodology composition matrix **§2 new row**: **Defer** (sponsor).

---

## Harness lessons → TIED agent management

### Scope-filtered MCP discovery

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| `tools/list` omits out-of-scope tools | Multiple MCP servers; skill-gated tool docs | **Align** on not flooding agent context ([tied-yaml-mcp](../../tied-project/vocab/tied-yaml-mcp.md)) |
| Fine-grained OAuth/API scopes | Project MCP vs cursor namespace separation | **Composable** literacy |
| Retired grants grant nothing | Explicit deprecations in methodology bundle | **Tension** — stale operator docs |

### Explicit lifecycle sequences

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Documented prerequisite tool chains | **[PROC-AGENT_REQ_CHECKLIST]** ordering | **Align** on visible phases |
| “No invisible second lifecycle” | CITDP + working folders | **Composable** narrative |
| Ambiguous output → re-read, don't blind retry | Gate receipts + `tied_validate_consistency` | **Align** idempotency discipline |

### Human publish vs MCP automate

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| PREVIEW_READY stop; web publish | Sponsor approve before **close-out** / costly deploy | **Align** person branch |
| System key approve (audited separately) | Automation vs human review lanes | **Composable** for CI bots |
| `dashboards:propose` opt-in | Adversarial / assurance opt-in depth | **Tension** — different domains |

### Planner session ownership

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Host relays; no host-side replan | **Task** subagents; plan mode boundaries | **Align** single planning authority |
| `expected_version` concurrency | Optimistic YAML edits via MCP | **Composable** versioning metaphor |
| Explicit approve before `publish` | **build-plan** after sponsor sign-off | **Align** intent |
| Allow internet/tests only after user OK | Sponsor **costly choice** on network/tools | **Align** ladder |

### Test-default execution

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| `workflow_execute` test default | Client CI / sandbox defaults | **Composable** — org policy **Defer** |
| `confirm` for production | Explicit costly choice before prod effects | **Align** with consequence ladder |
| Trace path for timeline | Debug logs, evidence envelopes | **Composable** observability |

### Credentials and chat hygiene

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| No secrets in model chat | AGENTS.md + sponsor guidance | **Align** |
| ID-only credential binding | Env vars; never commit `.cursor/mcp.json` secrets | **Align** |
| Ask user when ID match ambiguous | RESOLVE before naming / binding | **Align** |

---

## Touchpoint 1 — RESOLVE

| XY MCP term | TIED preferred term / surface | Notes |
| --- | --- | --- |
| **Scope / grant** | MCP server config + skill boundaries | XY scopes ≠ TIED tokens |
| **Planner workspace** | Linked plan / working folder | Not REQ registry |
| **PREVIEW_READY** | Pre-ship review state | Harness-adjacent |
| **Personal vs Service key** | Human vs automation actor | Maps to sponsor branches |
| **GOVERNED_QUERY_REQUIRED** | Registered metrics / evidence refs | **Defer** XY schema import |
| **`credentials:read`** | Secret discovery policy | Never plaintext in chat |
| **Trace path** | Test logs / gate receipts | Not `tied_verify` |
| **WebMCP** (in XY doc) | [WebMCP capture](webmcp-website-mcp.md) if browser bridge | **RESOLVE** homonym — likely in-app label |

**RESOLVE charter (this comparison):** Names and mappings only; does not change sponsor intent authority or mint TIED tokens from prose.

### Disposition key

| Disposition | Meaning in this comparison |
| --- | --- |
| **Align** | TIED materially represents the external intent (scoped). |
| **Composable** | Combine without equivalence claims. |
| **Tension** | Partial overlap; proof boundary must be explicit. |
| **Gap** | External emphasis not in TIED core as-is. |
| **Defer** | XY product subscription, client infra, or sponsor-owned choice. |

### Claim labeling

| Label | Use when |
| --- | --- |
| **Vendor-reported** | XY documentation claims not exercised in stdd |
| **TIED-existing** | Committed stdd behavior cited |
| **Recommendation-only** | Suggestions not enforced by gates |
| **`not_measured`** | Whether XY patterns improve TIED client outcomes |

---

## Primary capability matrix

| Concern | TIED COG | Disposition | One-line rationale |
| --- | --- | --- | --- |
| Scope-minimal tool exposure | Skills + MCP namespaces | **Align** | Same “don’t advertise unusable tools” intent |
| Multi-MCP operator discipline | `tied_config_get_base_path` + Traefik seam docs | **Composable** | XY adds third product plane |
| Human publish after preview | close-out / sponsor sign-off | **Align** | PREVIEW_READY ≈ review gate |
| System automation lane | CI bots with explicit scope | **Composable** | Parallel to service API keys |
| Optimistic concurrency on plans | MCP YAML writes | **Composable** | Version tokens differ |
| Test-default side effects | TDD / sandbox norms | **Composable** | Host policy **Defer** |
| Gov’d metrics only | Evidence refs / assurance | **Tension** | Different registry |
| Planner owns planning | plan mode + build-plan | **Align** | No dual planning loops |
| REQ trace before implement | pre_implementation + pseudo-code | **Gap** vs XY workflow catalog |
| Vault secrets never in chat | Sponsor + env hygiene | **Align** | Shared security norm |
| Durable progress cursors | Long-running gate / verify jobs | **Composable** | Polling discipline |
| Vendor audit log | Request evidence envelope | **Defer** schema bridge |
| Hosted agent marketplace | Not TIED methodology | **Gap** | Product not REQ graph |
| OAuth org binding | Client org charter | **Defer** | Sponsor tenant choice |
| WebMCP homonym | Separate WebMCP analysis | **Tension** | Disambiguate before compose |

---

## Authority boundary

```mermaid
flowchart TB
  subgraph xyPlane [XY hosted MCP product plane]
    oauth[OAuth or API key scopes]
  tools[Scope-filtered tools/list]
    planner[Planner workspace]
    publish[PREVIEW_READY and web publish]
    exec[workflow_execute test or prod]
  end
  subgraph tiedHarness [TIED harness-adjacent]
    skills[Prompt-type skills and PRELOAD]
    task[Task subagents]
    vocab[tied-project vocab]
  end
  subgraph tiedCore [TIED platform-adjacent core]
    yaml[Project REQ ARCH IMPL YAML]
    gates[tied_checklist_gate_validate]
    verify[tied_verify pseudocode_validate]
    mcp[tied-yaml MCP base path]
    sponsor[Sponsor consequence ladder]
  end
  oauth --> tools --> planner --> exec
  publish -.->|human web only| exec
  tools -.->|compose only| tiedHarness
  skills --> vocab --> yaml
  gates --> verify
  mcp --> yaml
  sponsor --> gates
  planner -.x|not YAML authority| yaml
  exec -.x|not gate replacement| gates
```

XY **scopes, org features, and web publish** stay **product-adjacent**. TIED **token graph**, **checklist gates**, and **`tied-project/` MCP writes** stay authoritative for methodology-tracked work in this repository.

---

## Anti-patterns

| Vendor lesson | TIED risk | Remedy |
| --- | --- | --- |
| Treating XY tool success as REQ proof | False implement-complete | Run checklist + **`tied_validate_consistency`** on YAML tracks |
| Pasting API keys into `mcp.json` shared in chat | Credential leak | Secret manager; **`tied_config_report`** hygiene |
| Host chat replans over Planner | Divergent intent | Single planning authority per session |
| Blind retry after ambiguous MCP output | Duplicate mutations | Re-read state; idempotent replay per vendor sequence |
| Assuming MCP can publish dashboards/queues | Bypass human review | Keep person branch for costly publish |
| Conflating XY “WebMCP” with browser WebMCP | Wrong threat model | Cross-link [WebMCP × TIED](webmcp-website-mcp-vs-tied-agent-management.md) |
| **`workflow_execute` prod without confirm** | Costly side effects | Sponsor explicit approval |
| **Pasting vendor article into repository paths** | License / no-source-copy violation | Wave 1 stub + paraphrase only |
| Dual authority (XY workflow + REQ) | Silent divergence | Document authority order in client charter |

---

## Compose-don’t-replace

| Tune with XY-inspired practice (harness/process) | Keep **TIED** authority |
| --- | --- |
| Minimal scopes on keys and OAuth grants | **`tied_config_get_base_path`** before any project YAML write |
| PREVIEW_READY + explicit publish confirm | **`tied_checklist_gate_validate`** on REQ tracks |
| Test-default execution with labeled runs | **`tied_verify`** when verification-gated |
| Cursor + run_id replay on ambiguous responses | Gate receipts and consistency validation |
| Credential IDs only; vault outside chat | Sponsor **costly choice** on secret handling |
| Documented tool prerequisite sequences | **[PROC-AGENT_REQ_CHECKLIST]** step order |

---

## Bounded operator recommendations (Recommendation-only)

1. **Plane label** — In `.cursor/mcp.json` comments or client vocab, name **TIED YAML MCP** vs **XY (or other SaaS) MCP** so agents do not call `yaml_index_update` on the wrong server.
2. **Scope charter** — Grant XY keys the minimum scopes for the job; mirror XY’s `tools/list` filtering mindset when documenting optional TIED MCP tools for agents.
3. **Planner boundary** — If using XY Planner alongside TIED **build-plan**, document which session owns file edits and REQ updates.
4. **WebMCP disambiguation** — When reading XY docs that mention WebMCP, confirm whether the meaning is **in-app test labeling** or the [browser WebMCP bridge](webmcp-website-mcp.md) before composing operator guidance.
5. **Publish ladder** — Map XY **PREVIEW_READY** stops to sponsor **reversible vs costly** choices; do not equate MCP preview with **`tied_verify` pass**.
6. **Dual-MCP clients** — Follow Traefik seam vocabulary: product MCP drives **runtime ops**; TIED MCP drives **methodology truth** ([Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md)).

---

## Phased recommendations (doc-first)

| Phase | Action | Status |
| --- | --- | --- |
| **0** | Wave 1 stub + this analysis + `.gitignore` allowlist | **Done** (2026-11-22) |
| **1** | Client appendix: “SaaS MCP + TIED YAML MCP” operator one-pager | **Defer** |
| **2** | `methodology-composition-matrix.md` row “Hosted ops MCP (XY-class)” | **Defer** |
| **3** | Vocab entry: SaaS scope gate vs `tied-yaml` write plane | **Defer** — doc-only |
| **3** | Read-only adapter: XY trace path → evidence envelope field | **Defer** — **add-feature** |

---

## Explicit non-adoptions

- Replacing TIED **REQ/ARCH/IMPL** with XY workflows or custom agent requests as the **authoritative** trace graph in stdd
- Treating XY **MCP tool success** or **audit logs** as equivalent to **`tied_checklist_gate_validate`** on methodology REQ tracks
- Mandating XY subscription or **`https://mcp.xy.ai/mcp`** in **`tied-install.sh`** defaults
- Importing **Vendor-reported** governance or savings estimates as TIED methodology effectiveness proof
- Auto-minting `[REQ-*]` from comparison prose or Wave 1 stub
- Running live XY production workflows against client production systems without separate sponsor security scope

---

## Proof boundary

- XY documentation themes are **Vendor-reported** from read-only URL fetch **2026-11-22**; they are **not** stdd checklist results, **`tied_verify`** outcomes, or reproduced OAuth/tool runs unless noted.
- TIED surfaces cited are **TIED-existing** at authoring time; composability does not imply XY integration is implemented inside stdd.
- Wave 3 behavior changes require normal TIED workflows (**add-feature**, **build-plan**, LEAP, tests)—not comparison markdown alone.
- stdd did **not** register an XY MCP client, complete OAuth, or invoke production `workflow_execute` during authoring.

---

## Related documents

- [Wave 1 capture](xy-developer-mcp.md)
- [External three-wave comparison template](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- [WebMCP × TIED](webmcp-website-mcp-vs-tied-agent-management.md)
- [Traefik harness × TIED](traefik-harness-platform-vs-tied-agent-management.md)
- [Methodology composition matrix](methodology-composition-matrix.md)
- [Working plan](../../tied-project/working/DOC-XY-MCP-COMPARISON/PLAN-refine-pass1.md)
- [Agent req implementation checklist](../../tied-bundle/docs/agent-req-implementation-checklist.md)