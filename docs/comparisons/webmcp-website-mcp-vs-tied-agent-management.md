# WebMCP (website MCP bridge) × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map **Jason McGhee WebMCP**’s **browser-embedded MCP surface** (local WebSocket bridge, registration tokens, page-registered tools/prompts/resources, optional **sampling** modals) to TIED as implemented in this repository—with emphasis on **MCP namespace separation** and **sponsor trust boundaries**—not treating arbitrary website tools as TIED implement-complete proof. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [webmcp.dev](https://webmcp.dev/) · [jasonjmcghee/WebMCP](https://github.com/jasonjmcghee/WebMCP) (**WebMCP-reported** / **maintainer-reported** for product behavior) |
| **Article capture (sibling)** | [webmcp-website-mcp.md](webmcp-website-mcp.md) — metadata + TL;DR only; **full site/README off-repo** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-20** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Record depth** | **`depth_tier: minimal`**, `gate_policy: advisory`, evidence-chain `profile_depth: not_measured` |
| **Executable follow-up** | Wave 3 **Defer** unless sponsor scopes client **`add-feature`** for WebMCP/W3C dual-MCP operator docs or investigation bridge |
| **Distinct from** | [Plannotator × TIED](plannotator-review-inbox-vs-tied-agent-management.md); [Morluto REA × TIED](morluto-rea-reverse-engineering-vs-tied-agent-management.md); [Traefik harness/platform × TIED](traefik-harness-platform-vs-tied-agent-management.md); [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md); [HumanMaxxing × TIED](humanmaxxing-vs-tied-agent-management.md) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [tied-yaml-mcp.md](../../tied-project/vocab/tied-yaml-mcp.md), [external-investigation-mcp.md](../../tied-project/vocab/external-investigation-mcp.md), [harness-platform-taxonomy.md](../../tied-project/vocab/harness-platform-taxonomy.md), [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md) |

---

## Executive summary

**WebMCP-reported** positioning lets a **website** register MCP **tools**, **prompts**, and **resources** in the browser and expose them to the user’s **desktop MCP client** through a **localhost WebSocket bridge** and **registration-token** pairing ritual. The embeddable widget handles connection UX; tool handlers run in page JavaScript (including DOM reads and synthetic callbacks). **Sampling** can route server-initiated completion requests through a **human modal** before returning text to the page.

TIED’s center of gravity is **durable intent and proof for methodology-driven implementation**: RESOLVE/RECORD vocabulary, CITDP, REQ→ARCH→IMPL with **essence_pseudocode**, checklist **pre_implementation** gates, MCP-first **`tied-project/`** YAML via **`tied-yaml`**, **`tied_validate_consistency`**, **`tied_verify`** when enrolled, LEAP, and the sponsor **consequence ladder** for **costly choices**. In this repository, **Cursor dynamic MCP**, the **TIED YAML MCP**, optional **REA investigation MCP**, and the **agent-browser** skill occupy distinct **tool planes**; checklist gates and YAML truth behave like **platform-adjacent authority** (see [Traefik comparison](traefik-harness-platform-vs-tied-agent-management.md)).

**Compose-don’t-replace:** WebMCP is useful vocabulary for **“page exposes tools to the harness”** (inverse of agent-driven browser automation) and for **human-in-the-loop sampling** on untrusted surfaces. Keep **REQ graph authority**, **`tied_config_get_base_path`**, **`tied_checklist_gate_validate`**, and implement-complete proof on the TIED/checklist plane. **Pasting a WebMCP token into a random site** is not **`tied_verify`**. Track **W3C `webmachinelearning/webmcp`** separately from Jason’s early npm package (**maintainer-reported** non-compliance).

| Center of gravity | WebMCP (Jason impl) | TIED (stdd) |
| --- | --- | --- |
| Primary artifact | Page-registered MCP tools + local bridge config | REQ/ARCH/IMPL YAML + pseudo-code + tests |
| MCP role | Website as ephemeral MCP server | Methodology DB read/write in `tied-project/` |
| Trust boundary | Registration token + localhost WS | Base path, project-only writes, gate receipts |
| Human gate | Sampling modal; token paste | Sponsor ladder; checklist gates |
| Multi-surface tools | Domain-prefixed merged list | Namespaced MCP servers (TIED, cursor, REA, …) |
| Standards line | Early proposal | Inherited methodology bundle + client project YAML |
| Effectiveness | Demo UX (**WebMCP-reported**) | **`not_measured`** unless evaluation cohort |

TIED effectiveness vs WebMCP “great UX” narrative: **`not_measured`**.

---

## Source summary (WebMCP claims only)

From sibling [stub](webmcp-website-mcp.md) and [url-fetch receipt](../../tied-project/working/DOC-WEBMCP-COMPARISON/evidence/url-fetch-receipt.md) (**WebMCP-reported** / **target-repo-observed** / **maintainer-reported**; read site/README for wording).

- **Embed:** `webmcp.js` initializes corner widget; developers call `registerTool` / `registerPrompt` / `registerResource` (**webmcp.dev** themes).
- **Client install:** `npx @jason.today/webmcp` with presets or `--mcp`; config under `~/.webmcp` (**README themes**).
- **Pairing:** Model or CLI emits registration token; user pastes in widget; token single-use (**README themes**).
- **Bridge:** MCP client → local MCP server → WebSocket → browser; tools listed with domain prefixes (**README architecture themes**).
- **Sampling:** Server can request completions; widget shows dialog for human text (**webmcp.dev** themes).
- **Security:** Localhost-only server; token exchange mitigates malicious sites abusing bridge (**maintainer-reported**).
- **W3C fork:** Maintainer directs new work to **webmachinelearning/webmcp**; this repo **not** spec-compliant (**maintainer-reported**, 2026-02 addendum).

No demo HTML, README diagrams, or npm source are reproduced in-repo.

---

## Relationship to sibling comparisons

| Sibling | What it owns | This document owns |
| --- | --- | --- |
| [Plannotator × TIED](plannotator-review-inbox-vs-tied-agent-management.md) | Sponsor **review** UI + Inbox MCP | **Arbitrary site** exposes **action tools** to client |
| [Morluto REA × TIED](morluto-rea-reverse-engineering-vs-tied-agent-management.md) | Investigation MCP + dual-seam operator guide | **Consumer web** tool registration, not repo evidence |
| [Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md) | Harness vs **platform** seam vocabulary | **Localhost bridge** seam between browser and MCP client |
| [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md) | IDE telemetry and tool reliability | **Third-party page tools** entering agent context |
| [HumanMaxxing × TIED](humanmaxxing-vs-tied-agent-management.md) | Product-repo shell gates | **Web session** tool surface without REQ graph |
| [Google Agent Skills × TIED](google-agent-skills-vs-tied-agent-management.md) | Cataloged skills in repo | **Ephemeral** page JS handlers |

Methodology composition matrix **§2 new row**: **Defer** (sponsor).

---

## Harness lessons → TIED agent management

### MCP planes and namespace discipline

| WebMCP pattern | TIED surface | Notes |
| --- | --- | --- |
| Domain-prefixed tool names | Multiple MCP servers in `.cursor/mcp.json` | **Align** namespacing literacy ([tied-yaml-mcp](../../tied-project/vocab/tied-yaml-mcp.md)) |
| Website tools merge into client | TIED YAML MCP + cursor namespace + optional REA | **Tension** — easy to confuse write authority |
| `npx @jason.today/webmcp` sidecar | `tied-cli.sh` / bundled tied-yaml server | **Composable** — both are local stdio/bridge processes |
| Page JS executes tool handlers | Agent shell + project source edits | **Gap** — untrusted code path |

### Human agency and sampling

| WebMCP pattern | TIED surface | Notes |
| --- | --- | --- |
| Sampling modal for completions | Sponsor **reversible choice** on model calls | **Composable** metaphor ([sponsor-agent](../../tied-project/vocab/sponsor-agent-relationship.md)) |
| User pastes registration token | Costly choice to trust site + bridge | **Align** ladder for **untrusted origin** |
| Token discarded after register | Session-scoped pairing | **Composable** — not durable audit |

### Browser direction vs agent-browser

| WebMCP pattern | TIED surface | Notes |
| --- | --- | --- |
| Page → MCP client (pull tools) | **agent-browser** skill: agent → page (push actions) | **Composable** opposite directions |
| DOM resources (`element://`) | Composition/E2E tests; EDPC readonly tiers | **Defer** client — not methodology core |
| Live localhost page tools | Client dev servers during build | **Defer** — sponsor-owned sandbox policy |

### Security, standards, and longevity

| WebMCP pattern | TIED surface | Notes |
| --- | --- | --- |
| Non-W3C Jason impl | Methodology tracks W3C separately if needed | **Tension** — name collision “WebMCP” |
| Localhost WS trust model | `tied_config_get_base_path` wrong-path class | **Align** — both are **high-impact misconfig** |
| Maintainer points to W3C repo | Bundle refresh via `tied-install` | **Defer** standards watch to sponsor |
| No API keys on site (**WebMCP-reported**) | Secrets policy in [tied-product-configuration](../../tied-project/vocab/tied-product-configuration.md) | **Composable** narrative only |

---

## Touchpoint 1 — RESOLVE

| WebMCP term | TIED preferred term / surface | Disposition |
| --- | --- | --- |
| **WebMCP (Jason)** | Distinguish from **W3C WebMCP** in operator speech | **Tension** |
| **Website MCP server** | Not TIED YAML MCP server | **Gap** |
| **Registration token** | Sponsor **costly choice** / session trust | **Composable** |
| **Tool** (page handler) | MCP tool vs checklist gate tool | **Tension** |
| **Sampling** | Human oversight on model I/O | **Align** intent |
| **Domain prefix** | MCP server namespace / `TIED_MCP_PROJECT_ID` identity | **Composable** |
| **webmcp.js widget** | Harness-adjacent UX; not `tied-install` | **Defer** |
| **Bridge** | Dual MCP seam ([external-investigation-mcp](../../tied-project/vocab/external-investigation-mcp.md)) | **Composable** |

### Disposition key

| Disposition | Meaning |
| --- | --- |
| **Align** | TIED already encodes similar **trust or oversight** intent. |
| **Composable** | Optional client/web UX without equivalence. |
| **Tension** | Overlap risks confusing page tools with YAML writes. |
| **Gap** | WebMCP product mechanics outside TIED core. |
| **Defer** | Client bridge install; REQ via **`add-feature`**. |

### Claim labeling

- WebMCP claims: **WebMCP-reported** / **target-repo-observed** / **maintainer-reported**
- TIED behavior cited: **TIED-existing**
- Suggestions below: **Recommendation-only**
- Unscoped experiments: **`not_measured`**

---

## Primary capability matrix

| Concern | WebMCP COG | TIED COG | Disposition | Rationale |
| --- | --- | --- | --- | --- |
| MCP write authority | Page JS callbacks | `tied-project/` YAML via MCP | **Tension** | Different planes |
| Tool discovery | Merged prefixed list | Index/list MCP tools + resources | **Composable** |
| Human-in-the-loop | Sampling modal | Sponsor gates; adversarial inquiry when scoped | **Composable** |
| REQ traceability | — | REQ→ARCH→IMPL tokens | **Gap** in WebMCP |
| Implement-complete proof | Demo works | **`tied_checklist_gate_validate`**, tests | **Tension** |
| Local bridge process | `npx @jason.today/webmcp` | `tied-cli` / IDE MCP | **Composable** |
| Untrusted web origin | Token paste UX | Sponsor costly choice | **Align** literacy |
| Browser automation | Inverse (site drives client) | **agent-browser** skill | **Composable** |
| Investigation evidence | — | REA MCP + EASAR paths | **Gap** |
| Multi-server config | `~/.webmcp` | `.cursor/mcp.json` + env | **Composable** |
| Standards compliance | W3C track separate | Methodology bundle semver | **Defer** watch |
| Effectiveness proof | Demo videos | Evaluation charter | **not_measured** |
| LEAP / token graph | — | MCP-first project YAML | **Gap** |
| Base path safety | Wrong bridge config | **`tied_config_get_base_path`** | **Align** risk class |

---

## Authority boundary

```mermaid
flowchart TB
  subgraph webmcpPlane [WebMCP local bridge WebMCP-reported]
    client[MCP desktop client]
    nodeSrv[Node MCP plus WS server]
    browser[Browser tab plus webmcp.js]
    pageTools[Page registerTool handlers]
  end
  subgraph harnessAdj [TIED harness adjacent]
    agentBrowser[agent-browser skill]
    dynamicMcp[Cursor dynamic MCP namespaces]
    skills[Skills prompt-type router]
  end
  subgraph tiedCore [TIED platform adjacent core]
    yamlMcp[TIED YAML MCP tied-project]
    gates[checklist gates tied_verify]
    pseudo[IMPL essence_pseudocode]
    tests[Unit composition E2E TDD]
    sponsor[sponsor consequence ladder]
  end
  operator[Sponsor reviewer agent]
  operator --> client
  client --> nodeSrv --> browser --> pageTools
  operator --> agentBrowser
  operator --> dynamicMcp
  operator --> skills
  operator --> yamlMcp
  pageTools -.->|not YAML truth| dynamicMcp
  yamlMcp --> gates
  gates --> tests
  pseudo --> tests
  tests --> sponsor
```

**WebMCP page tools** sit on the **untrusted web + localhost bridge plane**. TIED **REQ graph truth**, **MCP project writes**, and **checklist gates** remain authoritative for methodology implement-complete in this repository.

---

## Anti-patterns (WebMCP lessons → TIED risk)

| Risk | Symptom | TIED-oriented remedy |
| --- | --- | --- |
| Page tool = REQ write | Agent calls site tool expecting YAML mutation | **`tied_config_get_base_path`**; label planes in session |
| Token paste on malicious site | Local bridge abused | Sponsor **costly choice**; deny unknown origins |
| WebMCP name = W3C spec | Wrong compliance assumptions | Cite **maintainer-reported** fork; separate tracking |
| Merged tool list overload | Agent picks wrong namespace | PRELOAD [tied-yaml-mcp](../../tied-project/vocab/tied-yaml-mcp.md); explicit tool routing in prompt |
| Sampling modal = gate pass | Human typed OK, no tests | **`tied_checklist_gate_validate`** unchanged |
| Pasting vendor site into repo | Full webmcp.dev in `docs/` | Wave 1 stub + TL;DR only |
| Comparison mints REQ | Tokens in markdown | **`add-feature`** only |
| Web UX metrics as TIED proof | “Great UX” → effectiveness | **`not_measured`** |
| Jason bridge in CI unattended | Headless token paste | **Defer** — out of TIED core |
| REA + WebMCP undifferentiated | Two investigation surfaces | [dual-mcp operator checklist](../../tied-project/working/DOC-MORLUTO-REA-COMPARISON/dual-mcp-operator-checklist.md) literacy |

---

## Compose-don’t-replace table

| Tune with WebMCP-inspired practice | Keep TIED authority |
| --- | --- |
| Document **three MCP planes** (TIED YAML, IDE/cursor, optional web bridge) in client README | **`tied-project/`** writes only via tied-yaml MCP with base-path check |
| Use sampling metaphor when explaining sponsor model-call approval | **`tied_verify`** and tests for implement-complete |
| Pair **agent-browser** (agent drives site) with WebMCP literacy (site offers tools) | Token graph + LEAP unchanged |
| Track W3C **webmachinelearning/webmcp** in sponsor backlog | Methodology **tied-bundle/** refresh via install, not ad-hoc paste |
| Demo WebMCP on internal docs sites for sponsor training | No REQ tokens from comparison prose |

---

## Bounded operator recommendations (Recommendation-only)

1. **Label MCP plane** — Before any YAML session, state whether the agent may use **TIED YAML MCP**, **cursor** tools, **WebMCP bridge tools**, or **REA** — never imply equivalence.
2. **Treat token paste as costly** — Registration on an untrusted origin is a **consequence ladder** decision, not a reversible default.
3. **Do not waive gates** — Page tool success does not replace **`tied_checklist_gate_validate`** or **`tied_validate_consistency`**.
4. **Separate standards lines** — When discussing “WebMCP,” name **Jason npm** vs **W3C webmachinelearning** explicitly (**maintainer-reported** divergence).
5. **Read siblings** — [Plannotator × TIED](plannotator-review-inbox-vs-tied-agent-management.md) for harness MCP; [Morluto REA × TIED](morluto-rea-reverse-engineering-vs-tied-agent-management.md) for investigation seam; [Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md) for harness/platform vocabulary.
6. **Capture method** — Off-repo fetch only; store [receipt](../../tied-project/working/DOC-WEBMCP-COMPARISON/evidence/url-fetch-receipt.md) themes.

---

## Phased recommendations (doc-first)

| Phase | Action | Status |
| --- | --- | --- |
| **0** | Wave 1 stub + this analysis + git allowlist + DOC working folder | **Done** (2026-11-20) |
| **1** | Extend dual-MCP operator checklist with **web bridge** row (doc-only) | **Defer** |
| **2** | [methodology-composition-matrix.md](methodology-composition-matrix.md) row: website MCP vs TIED YAML MCP | **Defer** |
| **3** | Client REQ: sponsor policy for WebMCP on internal app UIs | **OutOfScope** unless **`add-feature`** |
| **4** | Watch W3C **webmachinelearning/webmcp** for convergence | **Defer** sponsor-owned |

### Wave 3 handoff (no YAML from this skill)

| Initiative | Change class | Promotion path |
| --- | --- | --- |
| Dual-MCP doc: add “localhost web bridge” plane | doc-only | **Defer** — extend Morluto operator checklist via **`non-tied-plan`** |
| W3C WebMCP standards tracking stub | doc-only | **Defer** — separate comparison invocation |
| Enforced gate blocking YAML tools when WebMCP active | REQ-behavior | **`add-feature`** only if sponsor scopes costly choice |

---

## Explicit non-adoptions

- Default **`tied-install.sh`** payload including `@jason.today/webmcp` bridge
- Treating **webmcp.dev** demo tools as substitutes for **`tied_yaml_*`** writes
- Minting REQ tokens from this comparison markdown
- Vendor demo metrics or npm download badges as **TIED effectiveness** proof
- Running untrusted **webmcp.js** in methodology repo pages without sponsor scope
- Assuming Jason implementation **is** W3C WebMCP (**maintainer-reported** negation)

---

## Proof boundary

This document is **outreach / reference** at **`depth_tier: minimal`**. It does **not** demonstrate that WebMCP improves TIED implement-complete rates, security outcomes, or checklist gate pass rates. **`tied_validate_consistency`** was not required (no project YAML changed). WebMCP UX and bridge security claims remain **WebMCP-reported** / **`not_measured`** in stdd unless a sponsor runs a scoped evaluation charter.

---

## Related documents

- [webmcp-website-mcp.md](webmcp-website-mcp.md) — Wave 1 stub
- [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- [PLAN-refine-pass1.md](../../tied-project/working/DOC-WEBMCP-COMPARISON/PLAN-refine-pass1.md)
- [Morluto dual-mcp operator checklist](../../tied-project/working/DOC-MORLUTO-REA-COMPARISON/dual-mcp-operator-checklist.md)
- [Traefik harness/platform × TIED](traefik-harness-platform-vs-tied-agent-management.md)
- [W3C WebMCP repo](https://github.com/webmachinelearning/webmcp) (off-repo; **not** analyzed in this bundle)