# CodeFlow × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map **braedonsaunders/codeflow** (browser architecture map, blast radius, health/security heuristics, JSON export, optional GitHub Action card) to TIED as implemented in this repository—with emphasis on **pre-change comprehension** for sponsors and agents vs **methodology proof** (REQ/IMPL, gates, MCP graph refresh); not adopting CodeFlow as TIED core or certifying health grades. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [GitHub — braedonsaunders/codeflow](https://github.com/braedonsaunders/codeflow) (read-only inspection **2026-12-04**) |
| **Article capture (sibling)** | [braedonsaunders-codeflow.md](braedonsaunders-codeflow.md) — read-only; **reference only** |
| **Status / date** | Outreach / analysis snapshot, **2026-12-04** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Record depth** | **`depth_tier: minimal`**, `gate_policy: advisory`, evidence-chain `profile_depth: not_measured` |
| **Executable follow-up** | Wave 3 **Cancelled** (sponsor **2026-12-04**) — Waves 1–2 sufficient; see [wave3 cancel receipt](../../tied-project/working/DOC-BRAEDONSAUNDERS-CODEFLOW-COMPARISON/evidence/wave3-sponsor-cancel-receipt.md) |
| **Distinct from** | [Morluto REA × TIED](morluto-rea-reverse-engineering-vs-tied-agent-management.md) (REA recon CLI); [RepoPact ROG × TIED](repopact-core-repository-governance-vs-tied-agent-management.md) (governance + work-item graph); [LazyCodex × TIED](lazycodex-agent-harness-vs-tied-agent-management.md) (Codex harness loop); [afurmanov Harness Profiler × TIED](afurmanov-harness-profiler-vs-tied-agent-management.md) (harness session profiling); [Traefik harness × TIED](traefik-harness-platform-vs-tied-agent-management.md) (harness/platform seam) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [EDPC_Methodology_and_Workflows.md](../../tied-bundle/docs/EDPC_Methodology_and_Workflows.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md) |

---

## Executive summary

**CodeFlow** is a **client-side architecture literacy tool**: paste a public GitHub coordinate (or analyze local files) to see dependency structure, blast radius, coarse health and security signals, and exportable JSON/Markdown reports. Optional **CodeFlow Card** GitHub Action puts a recomputed SVG grade on the README. The product optimizes **fast orientation** and **“what breaks if I touch this?”** questions in the browser without standing up analysis infrastructure (**Vendor-reported** / **target-repo-observed**).

TIED’s center of gravity is **traceable methodology change**: CITDP impact discovery, REQ → ARCH → IMPL pseudo-code, checklist gates, MCP-first **`tied-project/`** YAML, **`tied_source_graph_*` / `tied_corpus_graph_*`** when enabled, EDPC tier-bounded comprehension, EASAR receipts, **`tied_validate_consistency`**, and sponsor **consequence ladder**. TIED is not a D3 graph SKU; it is proof-bearing process plus client token graph on whatever IDE the client uses.

**Compose-don’t-replace:** Use CodeFlow-like **orientation** (dependency map, blast radius, export JSON themes) as **harness-adjacent brownfield prep** before **impact-discovery** or EDPC engagement—especially for sponsors onboarding unfamiliar repos. Keep **REQ authority**, **graph refresh provenance**, **checklist gates**, and **MCP base path** on the TIED plane. An A–F **health grade** is not **`tied_verify`**.

| Center of gravity | CodeFlow (target repo) | TIED (this repo) |
| --- | --- | --- |
| Primary artifact | Interactive graph + export JSON | **`[REQ-*]` / `[ARCH-*]` / `[IMPL-*]`** + pseudo-code |
| When used | Ad hoc repo/PR exploration | CITDP + checklist on scoped change |
| Impact reasoning | Blast radius / PR URL | Impact discovery + LEAP + tests |
| Structure truth | Heuristic parse + graph layout | Source/corpus graph MCP + SCM truth |
| Quality signal | Health score + lint-like security scan | Tests, gates, adversarial inquiry when enrolled |
| Distribution | Static SPA + optional `npx codeflow` | **`tied-install.sh`** + TIED MCP |
| CI integration | Card Action SVG | Project CI + **`tied_verify`** when gated |
| Privacy | Browser-local (**Vendor-reported**) | Working-folder evidence policies |

TIED effectiveness vs CodeFlow health grades or scan findings: **`not_measured`**.

---

## Source summary (Vendor claims only)

Synthesizes [Wave 1 capture](braedonsaunders-codeflow.md). Outcomes unless reproduced in stdd are **Vendor-reported** or **target-repo-observed** from read-only GitHub API **2026-12-04**.

- **Positioning:** paste GitHub URL → architecture map; no accounts for public repos; works offline for local folders (**Vendor-reported**).
- **Graph UX:** dependency nodes, Code view with full-file cards, drag/zoom (**Vendor-reported**).
- **Blast radius:** dependent file counts when selecting a node (**Vendor-reported**).
- **Security scanner themes:** secrets, SQLi, `eval`, debug statements; some JS/TS debug removals exportable as `git apply` patch (**Vendor-reported**).
- **Patterns:** singleton/factory/observer/React hooks; anti-patterns such as god objects (**Vendor-reported**).
- **Health score:** letter grade from dead code, cycles, coupling, security themes (**Vendor-reported**).
- **Ownership / heatmap:** git history contributors; commit frequency coloring (**Vendor-reported**).
- **PR analysis:** paste PR URL for affected files (**Vendor-reported**).
- **Exports:** JSON with metadata, files, functions, security, duplicates, layers (**Vendor-reported**).
- **Card Action:** README SVG badge on merge (**Vendor-reported**).
- **Package:** `codeflow` **1.0.0**; `codeflow` bin → `cli/codeflow.mjs`; engines Node **>=18** (**target-repo-observed**).

---

## Relationship to sibling comparisons

| Sibling | What it owns | This document owns |
| --- | --- | --- |
| [Morluto REA × TIED](morluto-rea-reverse-engineering-vs-tied-agent-management.md) | Reverse-engineering workflows for brownfield | **Visualization-first** map without REA CLI narrative |
| [RepoPact ROG × TIED](repopact-core-repository-governance-vs-tied-agent-management.md) | Persistent governance / work-item graph | **Ephemeral** explorer; no backlog lifecycle |
| [LazyCodex × TIED](lazycodex-agent-harness-vs-tied-agent-management.md) | Codex plan/loop/oracle harness | **Static analysis UI**; no agent commands |
| [afurmanov Harness Profiler × TIED](afurmanov-harness-profiler-vs-tied-agent-management.md) | Profiling agent/harness runs | **Repository** topology and health heuristics |
| [EDPC matrix row](methodology-composition-matrix.md) | Tiered EDPC investigation in stdd | External tool that may **inform** tier-0 sketch only |
| [Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md) | Platform/harness egress seam | **Third-party browser app** vs TIED MCP core |

---

## Harness lessons → TIED agent management

### Orientation before RESOLVE and impact discovery

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Paste unfamiliar repo URL | CITDP **impact-discovery**; vocab PRELOAD | **Composable** — speeds mental model |
| Blast radius on candidate file | IMPL module boundaries; LEAP scope | **Composable** — not proof |
| PR URL impact view | PR-scoped checklist / CITDP | **Composable** |
| Shareable re-run links | Working-folder evidence URLs **Defer** | Sponsor **costly choice** on leaking coordinates |

### Exports vs MCP source graph

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| JSON export blob | `tied_source_graph_*` receipts | **Tension** — different provenance |
| Function-level callers in export | EASAR / binding inventory | **Gap** unless adapter scoped |
| Markdown report for humans | PLAN / CITDP narrative | **Composable** advisory |
| Graph layout as authority | SCM + YAML token graph | **Anti-pattern** if sole truth |

### Health / security signals vs gates

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| A–F health grade | **`tied_project_lint`**, tests | **Tension** — different oracles |
| Secret/SQLi heuristics | Security review skill; CI | **Composable** triage |
| Debug-statement patch export | Ordinary lint/fix loops | **Defer** auto-apply in TIED clients |
| README Card badge | Outreach only | **Gap** as methodology gate |

### Agent session ergonomics

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Browser graph while agent edits | Task **explore** + PRELOAD docs | **Composable** parallel channel |
| Local folder mode (no upload) | Air-gapped client policy **Defer** | Sponsor security choice |
| `npx codeflow .` watch | Dev server **Defer** | Not TIED MCP |
| Exclude patterns for scan | `.gitignore` / client conventions | **Align** on noise reduction |

---

## Touchpoint 1 — RESOLVE

| CodeFlow term | TIED preferred term / surface | Notes |
| --- | --- | --- |
| **Blast radius** | Impact discovery; module boundary | Heuristic ≠ checklist receipt |
| **Health score** | Test/lint/consistency health | **Vendor-reported** grade |
| **CodeFlow Card** | README outreach badge | Not **`tied_verify`** |
| **JSON export** | Evidence envelope / graph receipts | Adapter not automatic |
| **Architecture map** | Source graph literacy | Compose with EDPC |
| **PR impact** | Scoped change analysis | Complements CITDP |
| **Local Open Folder** | Brownfield entry | Pairs with Morluto/REA siblings |
| **Security scanner** | Advisory pre-review | Not adversarial inquiry substitute |

**RESOLVE charter (this comparison):** Names and mappings only; does not change sponsor intent authority or mint TIED tokens from prose.

### Disposition key

| Disposition | Meaning in this comparison |
| --- | --- |
| **Align** | TIED materially represents the external intent (scoped). |
| **Composable** | Combine without equivalence claims. |
| **Tension** | Partial overlap; proof boundary must be explicit. |
| **Gap** | External emphasis not in TIED core as-is. |
| **Defer** | Vendor product, client infra, or sponsor-owned choice. |

### Claim labeling

| Label | Use when |
| --- | --- |
| **target-repo-observed** | Structure/themes from GitHub API during authoring |
| **Vendor-reported** | README/docs claims not re-run in stdd |
| **TIED-existing** | Committed stdd behavior cited |
| **Recommendation-only** | Suggestions not enforced by gates |
| **`not_measured`** | Whether CodeFlow improves TIED client outcomes |

---

## Primary capability matrix

| Concern | TIED COG | Disposition | One-line rationale |
| --- | --- | --- | --- |
| Fast brownfield mental model | CITDP impact-discovery | **Composable** | Graph before YAML read |
| Dependency / blast-radius reasoning | Module validation mandate | **Composable** | Heuristic map aids scoping |
| PR-scoped file lists | Checklist on PR tracks | **Composable** | Overlap with git diff truth |
| Machine-readable structure export | `tied_source_graph_*` | **Tension** | Needs provenance adapter |
| Human-readable architecture report | Working PLAN / EDPC notes | **Composable** | Advisory attach only |
| Letter-grade repo health | **`tied_validate_consistency`** | **Tension** | Different scoring model |
| Secret/debug heuristics | Security review; CI | **Composable** | Triage not gate |
| Git ownership per file | Sponsor routing | **Composable** | Who to ask |
| README visibility badge | Outreach | **Gap** | Not methodology enrollment |
| Browser-only private repo | Client secret handling **Defer** | **Defer** | PAT in browser tab |
| Static SPA self-host | Client tool policy **Defer** | **Defer** | Not `tied-install` payload |
| Agent harness loop | Prompt-types + checklist | **Gap** | CodeFlow is not a harness |
| Formal REQ traceability | Project YAML | **Align** | CodeFlow does not replace |
| EDPC tier investigation | EDPC MCP workflow | **Composable** | External sketch → tier 0 |
| CI recomputed metrics | Project test CI | **Defer** | Card Action is vendor GH Action |
| Markdown vault graphs | Corpus/vocab docs | **Composable** | Note-layer ≠ code SCM |

---

## Authority boundary

```mermaid
flowchart TB
  subgraph cfTool [CodeFlow browser tool]
    url[Paste GitHub URL or local folder]
    graph[Dependency graph and blast radius]
    health[Health score and security heuristics]
    export[JSON Markdown export]
    card[Optional Card GitHub Action]
  end
  subgraph tiedHarness [TIED harness-adjacent]
    preload[Vocab PRELOAD and exploration]
    citdp[CITDP impact-discovery notes]
    edpc[EDPC tier-0 sketch optional]
  end
  subgraph tiedCore [TIED platform-adjacent core]
    yaml[Project REQ ARCH IMPL YAML]
    sgraph[tied_source_graph tied_corpus_graph MCP]
    gates[tied_checklist_gate_validate]
    verify[tied_verify pseudocode_validate]
    mcp[MCP tied_config_get_base_path]
    sponsor[Sponsor consequence ladder]
  end
  url --> graph --> health --> export
  card -.->|README outreach only| tiedHarness
  graph -.->|compose only| tiedHarness
  preload --> citdp --> yaml
  sgraph --> yaml
  gates --> verify
  mcp --> yaml
  sponsor --> gates
  health -.x|not gate authority| gates
  export -.x|not YAML authority| yaml
```

CodeFlow **grades**, **scanner hits**, and **Card badges** stay **vendor-adjacent**. TIED **token graph**, **checklist gates**, and **MCP graph refresh** stay authoritative for methodology-tracked work.

---

## Anti-patterns

| Vendor lesson | TIED risk | Remedy |
| --- | --- | --- |
| Health grade **A** treated as ship-ready | Skipped tests / consistency | Run checklist + **`tied_validate_consistency`** on REQ tracks |
| Blast radius as complete impact | Missed runtime/integration edges | Keep composition + E2E per AGENTS.md |
| JSON export pasted into `tied-project/` evidence | No-source-copy / license drift | Themes-only receipts; link to export off-repo |
| Browser PAT for private repos in shared machine | Token exposure | Sponsor **costly choice**; prefer local-folder mode policy |
| Graph layout overrides IMPL module map | Wrong LEAP scope | Record authority: YAML/modules > viz |
| Card badge on methodology repo | Implied certification | Label outreach; **`not_measured`** |
| **Pasting vendor article into repository paths** | License/no-source-copy violation | Wave 1 stub + paraphrase only ([skill forbidden list](../../tools/bundled-prompt-type-skills/external-service-comparison/SKILL.md)) |
| Skipping EDPC/MCP graph because “CodeFlow enough” | Stale provenance | Use MCP refresh when graph tools enrolled |

---

## Compose-don’t-replace

| Tune with CodeFlow-inspired practice (orientation) | Keep **TIED** authority |
| --- | --- |
| 10-minute dependency map before CITDP on huge brownfield | REQ/ARCH/IMPL for the actual change |
| Blast-radius check on files agent plans to edit | Pseudo-code + tests for behavior |
| Attach JSON **theme summary** (not full paste) to working evidence | MCP graph receipts when enabled |
| PR impact view alongside `git diff` | Sponsor confirms scope on consequence ladder |
| Security scan as pre-review triage | Adversarial inquiry / security review when scoped |
| Local-folder mode for air-gapped orientation | **`tied_config_get_base_path`** before MCP writes |

---

## Bounded operator recommendations (Recommendation-only)

1. **Use case** — Treat CodeFlow as **orientation**, not **implement-complete** proof; pair with **[PROC-AGENT_REQ_CHECKLIST]** on any REQ-bound work.
2. **Graph literacy** — When `tied_source_graph_*` is enabled, document whether CodeFlow or MCP graph is **advisory** vs **authoritative** for that engagement.
3. **Evidence hygiene** — Store **themes-only** receipts (see working-folder example); do not commit vendor JSON exports wholesale into `tied-bundle/working/`.
4. **Health grades** — Cite CodeFlow **Vendor-reported** grades only; do not map letter grades to REQ `status` without **`tied_verify`** enrollment.
5. **Card Action** — If added to a client README, clarify it is **product telemetry**, not TIED methodology conformance.
6. **Agent handoff** — After orientation, agents should PRELOAD routed vocab and read **project YAML**, not rely on graph screenshots as sole context.

---

## Phased recommendations (doc-first)

| Phase | Action | Status |
| --- | --- | --- |
| **0** | Wave 1 stub + this analysis + `.gitignore` allowlist | **Done** (2026-12-04) |
| **1** | Brownfield appendix: CodeFlow vs EDPC vs `tied_source_graph_*` decision tree (doc-only) | **Cancelled** (sponsor **2026-12-04**) |
| **2** | `methodology-composition-matrix.md` row “CodeFlow browser architecture map” | **Cancelled** (sponsor **2026-12-04**) |
| **3** | JSON export → source-graph adapter script (working evidence) | **Cancelled** (sponsor **2026-12-04**) |
| **3** | Optional pre-CITDP “orientation complete” checklist step (non-gating) | **Cancelled** (sponsor **2026-12-04**) |

Sponsor closed Wave 3 after this analysis: CodeFlow stays **third-party orientation**; TIED proof remains CITDP, EDPC/source-graph MCP when enrolled, and checklist gates—no new stdd artifacts planned.

---

## Explicit non-adoptions

- Replacing **`tied_source_graph_*` / `tied_corpus_graph_*`** refresh with CodeFlow exports as **authoritative** structure truth in stdd
- Treating CodeFlow **health score** or **Card SVG** as **`tied_checklist_gate_validate`** or **`tied_verify`** equivalents
- Bundling CodeFlow `index.html` or vendor tree inside **`tied-install.sh`** for all clients
- Importing **Vendor-reported** security-findings counts as TIED effectiveness proof
- Auto-minting `[REQ-*]` from comparison prose or Wave 1 stub
- Auto-applying CodeFlow-generated `.patch` files in methodology-tracked branches without normal review/TDD

---

## Proof boundary

- Target repository structure and feature claims are **target-repo-observed** or **Vendor-reported** from read-only inspection **2026-12-04**. They are **not** stdd checklist results, graph MCP receipts, or live browser/Action runs unless noted.
- TIED surfaces cited are **TIED-existing** at authoring time; composability does not imply CodeFlow ships inside stdd.
- **Wave 3 cancelled** (sponsor **2026-12-04**); no planned doc or REQ promotion from this comparison. Any future change requires a **new** scoped **add-feature** / **build-plan**, not comparison markdown alone.
- stdd did **not** run the hosted demo, `npx codeflow`, local-folder analysis, or Card Action during authoring.

---

## Related documents

- [Wave 1 capture](braedonsaunders-codeflow.md)
- [External three-wave comparison template](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- [Morluto REA × TIED](morluto-rea-reverse-engineering-vs-tied-agent-management.md)
- [RepoPact ROG × TIED](repopact-core-repository-governance-vs-tied-agent-management.md)
- [LazyCodex harness × TIED](lazycodex-agent-harness-vs-tied-agent-management.md)
- [Traefik harness × TIED](traefik-harness-platform-vs-tied-agent-management.md)
- [Methodology composition matrix](methodology-composition-matrix.md)
- [Working plan](../../tied-project/working/DOC-BRAEDONSAUNDERS-CODEFLOW-COMPARISON/PLAN-refine-pass1.md)
- [Agent req implementation checklist](../../tied-bundle/docs/agent-req-implementation-checklist.md)