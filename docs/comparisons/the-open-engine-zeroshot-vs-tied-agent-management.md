# zeroshot × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map **the-open-engine/zeroshot**'s **engine-enforced review graph** (writer, reviewers, test, delivery, bounded repair loop) to TIED as implemented in this repository — emphasis on **process authority** (who decides the next step) versus **proof authority** (REQ/ARCH/IMPL truth and checklist gates). Not adopting zeroshot as TIED core, and not certifying its review outcomes. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [GitHub — the-open-engine/zeroshot](https://github.com/the-open-engine/zeroshot) (read-only inspection **2026-11-26**) |
| **Article capture (sibling)** | [the-open-engine-zeroshot.md](the-open-engine-zeroshot.md) — read-only; **reference only** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-26** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Executable follow-up** | Wave 3 **Defer** unless sponsor scopes **add-feature** / **build-plan** |
| **Distinct from** | [LazyCodex × TIED](lazycodex-agent-harness-vs-tied-agent-management.md) (Codex installer and discipline roles); [LaneConductor × TIED](laneconductor-agent-management-vs-tied-agent-management.md) (visibility into agent activity); [LangChain harness × TIED](langchain-harness-engineering-vs-tied-agent-management.md) (deep-agent trace bench); [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md) (Cursor telemetry); [Traefik harness × TIED](traefik-harness-platform-vs-tied-agent-management.md) (harness/platform seam); [AWS MCHC × TIED](aws-multi-coding-harness-compare-vs-tied-agent-management.md) (three-harness arena) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [harness-trace-observation-loop.md](../../tied-bundle/docs/harness-trace-observation-loop.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [harness-platform-taxonomy.md](../../tied-project/vocab/harness-platform-taxonomy.md), [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md) |

---

## 1. Executive summary

**zeroshot** is a **graph engine** for coding-agent process. The process is written as a JSON graph: a writer step, parallel reviewers, an end-to-end test step, delivery, CI, and a repair loop. The engine validates the graph before a run starts and then routes each step on the reviewers' enum verdicts. Retry limits live in the graph. The vendor's stated thesis is that the agent that wrote the change should not be the one that says it works (**The-Open-Engine-reported**).

**TIED** centers on **semantic traceability and proof** for methodology-tracked change: REQ → ARCH → IMPL, essence pseudo-code, checklist gates, `tied_verify`, and MCP-first project YAML. TIED already has a process authority (prompt-types and the checklist), but that authority is expressed through documents, skills, and gate receipts, not a machine-enforced graph.

**Compose-don't-replace:** zeroshot's most transferable idea is **engine-enforced routing with bounded retries** and **independent reviewer verdicts**. Those can inform harness-adjacent surfaces (review-loop guidance, reviewer prompt-types). **Gate authority, REQ/ARCH/IMPL truth, MCP base-path writes, token graph, and sponsor costly choices stay on the TIED/checklist plane.** A zeroshot-approved PR is not `tied_checklist_gate_validate` evidence.

| Center of gravity | zeroshot (vendor-reported / repo-observed) | TIED (this repo) |
| --- | --- | --- |
| Primary artifact | JSON graph + profiles | `[REQ-*]` / `[ARCH-*]` / `[IMPL-*]` YAML and sidecars |
| Process authority | Engine enforces routes and retry limits | Prompt-types + **PROC-AGENT_REQ_CHECKLIST** |
| Pre-run contract | Graph validated before any agent starts | CITDP, pseudo-code validation, pre-implementation gates |
| Review independence | Separate reviewer nodes with enum verdicts | Checklist roles and sponsor review; no enum-routed graph |
| Completion proof | Reviewer verdicts + end-to-end test + CI | Tests, gate receipts, `tied_verify` when enrolled |
| Multi-harness | Per-node harness and model (Claude, Codex, Copilot, Pi, contributed) | Client IDE harness (Cursor default in stdd) |
| Memory | Active Memory across runs | Vocab PRELOAD, bundled docs, `tied-project/` |
| Distribution | Native binary; npm wrapper; Docker target | `tied-install.sh` linked or full |

Effectiveness of zeroshot's review loop versus TIED: **`not_measured`**.

---

## 2. Source summary (Vendor claims only)

Synthesizes [Wave 1 capture](the-open-engine-zeroshot.md). Items are **The-Open-Engine-reported** unless marked **repo-observed**.

- **Positioning:** multi-agent orchestration that keeps coding agents from grading their own work (**The-Open-Engine-reported**).
- **Graph model:** process is a JSON graph enforced by the engine; reviewers return enum verdicts and the graph routes on them (**The-Open-Engine-reported**).
- **Run boundary:** type mismatches, unbounded loops, and unreachable branches are rejected before any agent starts; `--validate-only` checks without running (**The-Open-Engine-reported**, per docs/concepts/execution.md summary).
- **Retry limits:** agents cannot add steps or raise retry limits; the graph sets them (**The-Open-Engine-reported**, per docs/concepts/execution.md).
- **Harnesses:** core adapters `codex`, `claude`, `copilot`, `pi`; contributed `opencode`, `hermes` (**repo-observed**, docs/project/harness-adapters.md). Contributed adapters are maintained by contributors, not guaranteed by the vendor.
- **Delivery:** working copy, branch, PR, or PR-plus-merge on GitHub, GitHub Enterprise, or GitLab (**The-Open-Engine-reported**).
- **Plans and profiles:** plan decomposition into small PRs; saved profiles reusable across tasks (**The-Open-Engine-reported**).
- **Active Memory:** lessons from earlier runs on the same repo or graph (**The-Open-Engine-reported**).
- **Release line:** v8.0.0 made a native `zeroshot` executable the only runtime and removed the former Node.js product and legacy state migration (**repo-observed**, CHANGELOG.md).
- **License and language:** MIT; Rust (**repo-observed**).

---

## 3. Relationship to sibling comparisons

| Sibling | What it owns | What this document owns |
| --- | --- | --- |
| [LazyCodex](lazycodex-agent-harness-vs-tied-agent-management.md) | Codex installer, skills, and OmO discipline roles | Engine-enforced *routing* of a multi-step graph |
| [LaneConductor](laneconductor-agent-management-vs-tied-agent-management.md) | Visibility into what an agent is doing | Verdict-driven *decisions* about the next step |
| [LangChain](langchain-harness-engineering-vs-tied-agent-management.md) | Trace benchmarks for deep agents | Review-loop topology and bounded retries |
| [Cursor](cursor-harness-engineering-vs-tied-agent-management.md) | Telemetry and reliability in Cursor | Per-node harness and model selection |
| [Traefik](traefik-harness-platform-vs-tied-agent-management.md) | Harness/platform seam vocabulary | Authority of a validated graph versus TIED gate authority |
| [AWS MCHC](aws-multi-coding-harness-compare-vs-tied-agent-management.md) | Three-harness comparison arena | Single-product graph engine that supports several harnesses |

---

## 4. Harness lessons → TIED agent management

### 4.1 Engine-enforced routing

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Graph decides the next step; agent cannot skip a review | Prompt-type ordering + checklist | TIED relies on the operator and skills to follow order. Compose only: a review-loop guide in `tied-bundle/docs/` could describe the order; it would not enforce it. |
| Validate graph before run | `tied_validate_consistency`, `tied_project_lint`, checklist gates | TIED validates project YAML, not agent execution graphs. Different surface. |

### 4.2 Independent reviewers

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Acceptance reviewer and code reviewer are separate nodes | Checklist roles, sponsor review | TIED already separates author and reviewer in the checklist. zeroshot automates the separation per run. Do not treat a zeroshot approval as TIED gate evidence. |
| Enum verdict routes the run | `tied_checklist_gate_validate` outcomes | Routing by verdict is a harness concern; gate outcomes stay TIED-owned. |

### 4.3 Bounded retries

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Retry limit set by graph, not agent | Consequence ladder ([sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md)) | Retry limits are a sponsor-ladder question when they change methodology. Keep them as a doc recommendation. |

### 4.4 Per-node harness and model

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Each node picks harness, provider, model | `tied-install.sh` harness choice; Cursor default in stdd | Multi-harness composition is a client concern. Model identifiers remain provider-owned. |

### 4.5 Plans and small PRs

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Plans split a big change into small PRs with tests | `refine-plan`, `build-plan`, CITDP | Similar intent. TIED ties plan items to REQ/IMPL tokens; zeroshot ties them to PR tests. Compose; do not merge the two models. |

---

## 5. Touchpoint 1 — RESOLVE

| Term | Disposition | Notes |
| --- | --- | --- |
| **Graph** (zeroshot) | Distinct | Not the same as TIED dependency graph or token graph. |
| **Profile** (zeroshot) | Distinct | Saved graph, not a TIED profile. |
| **Verdict** | Compose | Map to TIED gate outcome only by TIED-owned rules. |
| **Active Memory** | Defer | Cross-run memory; TIED uses vocab PRELOAD and bundled docs. |

Claim labels: **The-Open-Engine-reported**, **repo-observed**, **TIED-existing**, **Recommendation-only**, **Defer**, **`not_measured`**.

---

## 6. Primary capability matrix

| Concern | TIED COG | Disposition | Rationale |
| --- | --- | --- | --- |
| Engine-enforced review order | Prompt-types + checklist | Gap | zeroshot enforces order at run time; TIED enforces via docs and operator. |
| Separate writer and reviewer | Checklist roles, sponsor review | Align | Both separate author from reviewer. |
| Verdict-driven routing | Gate outcomes | Tension | TIED gate outcomes are TIED-owned proof; do not route on them the way zeroshot routes on reviewer verdicts. |
| Bounded retries | Consequence ladder | Composable | Retry limits as a doc policy, not a runtime limit. |
| Pre-run validation | `tied_validate_consistency`, lint | Composable | Different surfaces (YAML vs execution graph). |
| Multi-harness per node | Client-level harness | Defer | Client infrastructure choice. |
| Plan to small PR | `refine-plan` / `build-plan` | Composable | Same intent, different tokens. |
| Cross-run memory | Vocab PRELOAD, bundled docs | Defer | Not adopted; TIED memory is sponsor-curated. |
| Delivery to PR or merge | Client git flow | Defer | Sponsor-owned. |
| Native binary distribution | `tied-install.sh` | Defer | Not relevant to methodology. |
| Requirements and proof | REQ/ARCH/IMPL + `tied_verify` | Align (TIED-owned) | zeroshot does not model requirements. |
| Effectiveness evidence | Gates, `tied_verify` | `not_measured` | No TIED experiment measures zeroshot's review loop. |

---

## 7. Authority boundary

```mermaid
flowchart LR
  ext[zeroshot graph engine] -->|routes steps, retries| harness[Harness-adjacent: review loop guides]
  harness --> tied[TIED core: REQ/ARCH/IMPL, checklist gates, tied_verify]
  tied --> proof[Proof: gate receipts, tests]
  ext -. no authority over .-> tied
```

zeroshot's routing authority is limited to its own run. It does not write TIED YAML, mint tokens, or produce gate receipts.

---

## 8. Anti-patterns

| Vendor lesson | TIED risk | Remedy |
| --- | --- | --- |
| Reviewer approval means the change is done | Treating a zeroshot PR approval as `tied_checklist_gate_validate` evidence | Gate receipts stay TIED-owned. |
| Retry limit set in graph | Copying the limit into TIED docs as if it were enforced | Label any limit as Recommendation-only until enforced. |
| Graph validated before run | Assuming TIED docs are validated the same way | Use `tied_validate_consistency` for YAML only. |
| Pasting vendor README or docs into repository paths | Copyright and policy drift; vendor text in the repo | Keep capture and analysis as TIED paraphrase; cite the URL. |
| Benchmark on vendor blog | Quoting it as TIED effectiveness | Label **The-Open-Engine-reported**; TIED effectiveness is `not_measured`. |

---

## 9. Compose-don't-replace table

| Vendor element | Compose into | Keep on TIED plane |
| --- | --- | --- |
| Enum reviewer verdicts | Harness-adjacent review-loop guide | Gate outcomes and checklist receipts |
| Graph-enforced retry limit | Doc recommendation | Consequence ladder and sponsor choices |
| Per-node harness selection | Client harness docs | Model identifiers and MCP base path |
| Small-PR plan decomposition | `refine-plan` and `build-plan` guidance | REQ/IMPL token minting |

---

## 10. Bounded operator recommendations (Recommendation-only)

1. Keep zeroshot as an **outreach reference**; do not add it as a TIED dependency.
2. If a review-loop guide is written later, cite zeroshot's graph model as one example, labeled **The-Open-Engine-reported**.
3. Do not treat any external reviewer verdict as TIED gate evidence.
4. Keep retry-limit ideas as doc recommendations until a sponsor scopes an enforced change.

---

## 11. Phased recommendations (doc-first)

| Phase | Action | Status |
| --- | --- | --- |
| Phase 0 | This document and the Wave 1 stub | Done |
| Phase 1 | Optional review-loop guide in `tied-bundle/docs/` (doc-only compose) | **Defer** |
| Phase 2 | Enforced graph or verdict routing in TIED | **Defer** (behavior change; needs `add-feature`) |
| Phase 3 | Methodology-composition-matrix row | **Defer** (sponsor review) |

---

## 12. Explicit non-adoptions

- Adopting zeroshot as TIED core, or replacing checklist gates with graph verdicts.
- Routing TIED gate outcomes on reviewer enum verdicts.
- Minting REQ/ARCH/IMPL tokens from zeroshot documentation.
- Copying zeroshot README, docs, or source into `tied-bundle/`, skills, or working evidence.
- Quoting zeroshot's benchmark as TIED effectiveness proof.

---

## 13. Proof boundary

- This document is **reference only**; it does not mint tokens or change project YAML.
- No zeroshot binary, test, or MCP server was executed.
- TIED effectiveness of any zeroshot-style review loop: **`not_measured`**.
- Vendor claims are **The-Open-Engine-reported**.

---

## 14. Related documents

- [the-open-engine-zeroshot.md](the-open-engine-zeroshot.md) — Wave 1 capture
- [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- [LazyCodex × TIED](lazycodex-agent-harness-vs-tied-agent-management.md)
- [LaneConductor × TIED](laneconductor-agent-management-vs-tied-agent-management.md)
- [Traefik harness × TIED](traefik-harness-platform-vs-tied-agent-management.md)
- [Methodology composition matrix](methodology-composition-matrix.md)
