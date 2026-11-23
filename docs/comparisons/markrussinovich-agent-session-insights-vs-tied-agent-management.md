# Agent Session Insights × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map **markrussinovich/agent-session-insights** (offline, evidence-frozen session reports: discovery, cost accounting, optional harness re-annotation, HTML/PDF/player) to TIED as implemented in this repository — emphasis on **post-hoc session forensics** and **compose** with harness-trace observation — not adopting the tool as TIED proof or REQ authority. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [GitHub — markrussinovich/agent-session-insights](https://github.com/markrussinovich/agent-session-insights) (read-only inspection **2026-11-23**) |
| **Article capture (sibling)** | [markrussinovich-agent-session-insights.md](markrussinovich-agent-session-insights.md) — read-only; **reference only** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-23** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Record depth** | **`depth_tier: minimal`**, `gate_policy: advisory`, evidence-chain `profile_depth: not_measured` |
| **Executable follow-up** | Wave 3 **Defer** unless sponsor scopes **add-feature** / **build-plan** |
| **Distinct from** | [Furmanov harness-profiler × TIED](afurmanov-harness-profiler-vs-tied-agent-management.md) (live hook JSONL factory profile); [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md) (vendor harness engineering); [LangChain harness × TIED](langchain-harness-engineering-vs-tied-agent-management.md) (LangSmith trace bench); [LazyCodex × TIED](lazycodex-agent-harness-vs-tied-agent-management.md) (in-session Codex plan/loop); [Hackernoon observability contract × TIED](hackernoon-observability-contract-ci-vs-tied-agent-management.md) (CI contract plane); [Traefik harness × TIED](traefik-harness-platform-vs-tied-agent-management.md) (harness/platform seam) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [harness-trace-observation-loop.md](../../tied-bundle/docs/harness-trace-observation-loop.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [harness-platform-taxonomy.md](../../tied-project/vocab/harness-platform-taxonomy.md), [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md) |

---

## Executive summary

**Agent Session Insights** is a **post-session reviewer**: it discovers native Copilot/Claude/Codex histories for a **local repo path**, **freezes** selected files with hashes, runs **deterministic** normalization and token/cost accounting, optionally relaunches the session’s **native harness** in an isolated workspace for **citation-linked qualitative annotations**, and publishes **HTML/PDF/player** artifacts with **verification** and reusable **manifests** (**Vendor-reported** / **target-repo-observed**). Cursor and Replit require **explicit exports**; raw logs are **not redacted**; retail cost lines are **estimates, not invoices** (**Vendor-reported**).

TIED’s center of gravity is **methodology-tracked delivery proof**: vocabulary RESOLVE/RECORD/VALIDATE, CITDP-scoped work, REQ → ARCH → IMPL YAML and **essence_pseudocode**, checklist gates, MCP **`tied-project/`** writes, **`tied_verify`** when enrolled, LEAP, and the sponsor **consequence ladder**. TIED already composes **harness-adjacent** session review via [harness trace observation loop](../../tied-bundle/docs/harness-trace-observation-loop.md) (`tied_feedback_capture_observation`, optional agentstream trace JSONL) — **TIED-existing**; not Russinovich’s multi-harness PDF report product.

**Compose-don’t-replace:** Use frozen session bundles and evidence-linked timelines for **Kaizen**, sponsor witness, and **HTOL**-style failure taxonomy; keep **gate authority**, **token graph truth**, and implement-complete proof on the TIED/MCP/checklist plane. Session cost charts do **not** substitute for **`tied_verify`**.

| Center of gravity | Agent Session Insights (target repo) | TIED (this repo) |
| --- | --- | --- |
| Primary artifact | `report.html` / `manifest.json` / `player.html` | **`[REQ-*]` / `[ARCH-*]` / `[IMPL-*]`** + working evidence |
| When it runs | **After** sessions (offline) | During REQ tracks (checklist + TDD) |
| Quality signal | Verification JSON + optional harness annotations | Tests, gates, **`tied_verify`**, consistency tools |
| Multi-harness | Copilot, Claude, Codex discovery; Cursor export path | Cursor default; client harness **Defer** |
| Cost view | Frozen retail pricing card | **not_measured** as sponsor billing proof |
| Evidence freeze | SHA-256 snapshots + `run --manifest` | Git commits, gate receipts, working folders |
| Qualitative layer | Second-pass harness in temp workspace | Adversarial inquiry; sponsor ladder |
| Distribution | `pip` + Playwright | **`tied-install.sh`** skills + MCP |

TIED effectiveness vs Russinovich report quality or annotation usefulness: **`not_measured`**.

---

## Source summary (Vendor claims only)

Synthesizes [Wave 1 capture](markrussinovich-agent-session-insights.md). Outcomes unless reproduced in stdd are **Vendor-reported** or **target-repo-observed** from read-only GitHub API **2026-11-23**.

- **Positioning:** “Evidence-linked reports, insights, cost analysis, and offline replays of coding-agent sessions” (**Vendor-reported** / repo description).
- **Pipeline:** Collect → normalize → analyze → publish; CLI runs deterministic stages; annotations are **agent-reported**, not independent historical verification (**target-repo-observed** DESIGN themes).
- **Discovery:** `discover --repo PATH` matches **metadata** in native stores (`.copilot`, `.claude`, `.codex`); excludes subagents; path must match recorded git root or cwd (**Vendor-reported**).
- **Selection:** `repo` defaults to **newest** match; `--session` / `--all`; `--harness` filter; `--noagent` skips harness relaunch (**Vendor-reported**).
- **Annotation sandbox:** Relaunches first selected session’s harness with **tight tool allowlists** (single annotations JSON write); Copilot/Claude/Codex-specific launch flags (**target-repo-observed** DESIGN).
- **Rerender:** `prepare` / `run --manifest` avoids rereading live logs or repeating qualitative review when annotations already exist (**Vendor-reported**).
- **Logs-only:** `session-logs.zip` for portability; may contain credentials; POSIX 0700 on outputs (**Vendor-reported**).
- **Limits:** Cost estimates not invoices; timeline ≠ working hours; failed/missing harness is **error** (**Vendor-reported**).
- **Packaging:** PyPI **`agent-session-insights`**; example site on GitHub Pages (**Vendor-reported**).
- **Agent skills in repo:** collect-sessions, analyze-sessions, publish-review (**target-repo-observed** tree).

---

## Relationship to sibling comparisons

| Sibling | What it owns | This document owns |
| --- | --- | --- |
| [Furmanov harness-profiler × TIED](afurmanov-harness-profiler-vs-tied-agent-management.md) | **In-flight** tool-hook JSONL + sequence UI | **Post-mortem** exports, PDF/HTML, multi-harness discovery |
| [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md) | Vendor **online** harness engineering | **Third-party** CLI; not Cursor product metrics |
| [LangChain harness × TIED](langchain-harness-engineering-vs-tied-agent-management.md) | LangSmith fetch + benchmark loop | **Local** frozen manifests + cost card |
| [LazyCodex × TIED](lazycodex-agent-harness-vs-tied-agent-management.md) | In-session Codex **plan/execute/verify** | **After** session accounting + replay player |
| [Hackernoon observability × TIED](hackernoon-observability-contract-ci-vs-tied-agent-management.md) | CI **contract** observability | **Human** session narrative review |
| [Plannotator × TIED](plannotator-review-inbox-vs-tied-agent-management.md) | External human **plan** inbox | Conversation **timeline** + steering citations |
| [Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md) | Fleet harness/platform layers | Single-operator **forensics** tool at harness-adjacent seam |

Methodology composition matrix **§2 new row**: **Defer** (sponsor).

---

## Harness lessons → TIED agent management

### Frozen evidence and manifests

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| SHA-256 frozen sources + `manifest.json` | Working folder evidence + git commits | **Composable** — portable replay bundle |
| `run --manifest` rerender | Re-run validators on same commit | **Align** on immutability of proof inputs |
| `session-logs.zip` handoff | Export transcript for sponsor witness | **Composable** — privacy is sponsor duty |
| Verification JSON before “complete” | Gate receipts + **`tied_validate_consistency`** | **Tension** — different completeness oracles |

### Discovery vs REQ-scoped work

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Match sessions by **repo path** metadata | `tied-project/working/{REQ}/` scope | **Tension** — REQ id not in native logs |
| Newest session default | Latest checklist tracker for REQ | **Composable** operator default |
| Cursor/Replit explicit export | Cursor export discipline **Defer** | Client procedure |
| Exclude native subagents | Task subagent transcripts | **Gap** — partial factory view |

### Qualitative re-review pass

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Harness relaunch for annotations only | HTOL / harness-trace observation | **Composable** |
| Isolated temp workspace (no project agents) | Prompt-type skills in repo | **Align** on controlled reviewer context |
| Agent text = evidence of what agent said | Adversarial findings ≠ LEAP auto | **Align** with proof boundary |
| `--noagent` explicit labeling | Skip optional observation pass | **Composable** |

### Cost and timeline views

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Per-model token/cost comparison | agentstream metrics when enabled | **Composable** — no unified UI |
| Retail pricing card override | **not_measured** billing proof | **Defer** finance authority |
| 5/10/15-minute occupied bins | Turn duration in traces | **Composable** taxonomy input |
| Day/night shading (timezone) | Sponsor witness narrative | **Defer** UX polish |

### Safety and sponsor duty

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Logs not redacted | **Consequence ladder** before share | **Align** |
| Overwrite confirmation | Git hygiene; no silent clobber | **Composable** |
| Missing harness = error | No silent skip of gates | **Align** with fail-closed spirit |
| Second model charges on review | **Costly choice** before `repo` default | Sponsor-owned |

---

## Touchpoint 1 — RESOLVE

| Agent Session Insights term | TIED preferred term / surface | Notes |
| --- | --- | --- |
| **`manifest.json`** | Working evidence envelope | Not REQ detail file |
| **`discovery.json`** | Impact discovery notes | Path match ≠ token scope |
| **Annotations JSON** | `tied_feedback_capture_observation` path | Qualitative only |
| **`--noagent`** | Skip HTOL qualitative pass | Explicit opt-out |
| **Evidence-linked citation** | Gate receipt / test name in LEAP | Different citation grammar |
| **Retail API estimate** | **`not_measured`** cost proof | Not invoice |
| **`player.html` replay** | Transcript review in IDE | Offline UX **Defer** |
| **Verification JSON** | **`tied_validate_consistency`** | Different schema |
| **Repo-first ` --repo`** | Client repo under change | Align with **`TIED_BASE_PATH`** discipline |
| **Harness-specific launch** | Client harness policy **Defer** | Copilot vs Claude vs Codex |

**RESOLVE charter (this comparison):** Names and mappings only; does not change sponsor intent authority or mint TIED tokens from prose.

### Disposition key

| Disposition | Meaning in this comparison |
| --- | --- |
| **Align** | TIED materially represents the external intent (scoped). |
| **Composable** | Combine without equivalence claims. |
| **Tension** | Partial overlap; proof boundary must be explicit. |
| **Gap** | External emphasis not in TIED core as-is. |
| **Defer** | Client harness paths, billing, or sponsor-owned choice. |

### Claim labeling

| Label | Use when |
| --- | --- |
| **target-repo-observed** | Structure/themes from GitHub API during authoring |
| **Vendor-reported** | README/DESIGN claims not re-run in stdd |
| **TIED-existing** | Committed stdd behavior cited |
| **Recommendation-only** | Suggestions not enforced by gates |
| **`not_measured`** | Whether adopting patterns improves TIED client outcomes |

---

## Primary capability matrix

| Concern | TIED COG | Disposition | One-line rationale |
| --- | --- | --- | --- |
| Post-session structural + cost review | HTOL; harness-trace loop | **Composable** | Same “what happened?” question |
| Immutable evidence bundle for replay | Git + working `evidence/` | **Align** intent | Manifest parallels receipts |
| Multi-harness session inventory | Client golden path **Defer** | **Defer** | TIED does not ship ASI |
| Qualitative steering citations | Sponsor witness; feedback YAML | **Composable** | Not YAML authority |
| Skip qualitative pass (`--noagent`) | Optional observation off | **Composable** | Explicit label matters |
| REQ-scoped session mapping | `tied-project/working/{REQ}/` | **Gap** | Native logs lack REQ tokens |
| Token/cost dashboard | Trace metrics advisory | **Composable** | Not **`tied_verify`** |
| PDF/HTML publish for sponsors | Working PLAN markdown | **Defer** product UX |
| Re-run without live log drift | Re-validate on same commit | **Align** | Like `run --manifest` |
| Privacy/redaction policy | Sponsor ladder before share | **Align** | Vendor: best-effort redaction |
| Second-pass model for review | **Costly choice** | **Defer** | Extra API spend |
| Cursor export workflow | Cursor sibling themes | **Gap** in-tool | Explicit export required |
| Verification gate before “done” | Checklist gates | **Tension** | Different schemas |
| Subagent/session exclusion | Task transcript partial view | **Gap** | Factory blind spot |
| Offline player for training | Doc-only compose | **Defer** | Kaizen optional |
| Pip install reviewer CLI | **`tied-install`** orthogonal | **Defer** | Separate Python venv |
| Never execute logged tool commands | Sandboxing norm | **Align** | DESIGN contract |

---

## Authority boundary

```mermaid
flowchart TB
  subgraph asi [Agent Session Insights]
    disc[discover repo metadata]
    freeze[Freeze SHA-256 snapshots]
    metrics[Deterministic analyze]
    annotate[Optional harness annotate]
    pub[HTML PDF player]
  end
  subgraph tiedHarness [TIED harness-adjacent]
    htol[harness-trace observation loop]
    feedback[tied_feedback_capture_observation]
    agentstream[Optional trace JSONL]
    working[tied-project/working evidence]
  end
  subgraph tiedCore [TIED platform-adjacent core]
    yaml[Project REQ ARCH IMPL YAML]
    gates[tied_checklist_gate_validate]
    verify[tied_verify pseudocode_validate]
    mcp[MCP tied_config_get_base_path]
    sponsor[Sponsor consequence ladder]
  end
  disc --> freeze --> metrics --> annotate --> pub
  pub -.->|compose only| tiedHarness
  htol --> working
  feedback --> working
  working --> yaml
  gates --> verify
  mcp --> yaml
  sponsor --> gates
  annotate -.x|not gate authority| gates
  metrics -.x|not YAML authority| yaml
  pub -.x|not implement-complete| verify
```

Offline **reports**, **cost estimates**, and **harness re-annotation** stay **harness-adjacent / operator tooling**. TIED **token graph**, **checklist gates**, and **MCP writes** stay authoritative for methodology-tracked work in this repository.

---

## Anti-patterns

| Vendor lesson | TIED risk | Remedy |
| --- | --- | --- |
| Pretty PDF = methodology proof | Missing REQ/gate receipts | Run checklist + **`tied_validate_consistency`** on tracks |
| Cost chart = sponsor billing | Finance decisions on estimates | Label **`not_measured`**; use real invoices |
| Annotation pass = verified test pass | Confusing agent text with CI | Keep DESIGN distinction in client charter |
| Sharing `session-logs.zip` casually | Credential leak | **Consequence ladder** + review before share |
| Newest session default wrong REQ | Kaizen on unrelated work | Tie review to explicit REQ/working folder |
| `--noagent` forgotten after failed harness | Silent skip of qualitative step | Treat missing harness as **error** (vendor); mirror fail-closed |
| Cursor export drift | Incomplete history | Document export SOP; don’t infer from messages |
| **Pasting vendor article into repository paths** | License/no-source-copy violation | Wave 1 stub + paraphrase only |
| Manifest as substitute for IMPL YAML | Traceability break at pseudo-code | Bridge only with sponsor-scoped REQ |

---

## Compose-don’t-replace

| Tune with Agent Session Insights-inspired practice (harness/process) | Keep **TIED** authority |
| --- | --- |
| Frozen transcript + hash receipt before HTOL review | IMPL **essence_pseudocode** for behavior changes |
| Timeline of steering decisions for sponsor witness | Vocab RECORD; not REQ mint from annotations |
| `--noagent` metrics-only pass for cost retros | **`tied_verify`** when verification-gated |
| `run --manifest` style rerender on same git SHA | Re-run validators, don’t mutate YAML from prose |
| Explicit Cursor export SOP in client docs | MCP **`tied_config_get_base_path`** before writes |
| Qualitative observations → feedback YAML path | Checklist gates on implement-complete |

---

## Bounded operator recommendations (Recommendation-only)

1. **Authority pick** — Treat ASI **verification JSON** and annotations as **Kaizen / witness** input only; **REQ ship proof** remains tests + gates + **`tied_verify`** when enrolled.
2. **Scope link** — When reviewing a TIED REQ session, record **`DOC-*` or `REQ-*`** in the working folder before running `repo --repo`; don’t rely on “newest session” alone.
3. **Privacy** — Assume **no redaction** in vendor exports; apply sponsor ladder before attaching reports to PRs or shared drives.
4. **Cost literacy** — Cite per-model totals as **Vendor-reported estimates**; do not use for methodology effectiveness claims.
5. **Cross-read** — For **live** factory JSONL profiling, use [Furmanov harness-profiler × TIED](afurmanov-harness-profiler-vs-tied-agent-management.md); ASI owns **finished-session** multi-harness reports.
6. **Cursor path** — Pair with [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md) for in-product behavior; ASI is an **external** reviewer CLI.

---

## Phased recommendations (doc-first)

| Phase | Action | Status |
| --- | --- | --- |
| **0** | Wave 1 stub + this analysis + `.gitignore` allowlist | **Done** (2026-11-23) |
| **1** | HTOL doc appendix: when to run ASI vs `tied_feedback_capture_observation` only | **Defer** |
| **2** | `methodology-composition-matrix.md` row “Agent Session Insights / offline replay” | **Defer** |
| **3** | Manifest field subset ↔ checklist session receipt schema | **Defer** — **add-feature** |
| **3** | REQ token tag in working folder ↔ `discover` selection policy | **Defer** |
| **3** | Cursor export hook → frozen bundle SOP (client-only) | **Defer** |

---

## Explicit non-adoptions

- Replacing TIED **REQ/ARCH/IMPL** or gate receipts with ASI **verification JSON** or PDF reports as **authoritative** implement-complete proof
- Treating **retail API cost estimates** as TIED methodology effectiveness or client billing truth
- Mandating **`pip install agent-session-insights`** in **`tied-install.sh`** for all clients
- Auto-minting `[REQ-*]` from comparison prose or Wave 1 stub
- Running vendor harness relaunch (`repo` without `--noagent`) in CI without separate **costly choice** and secret scope
- Importing **Vendor-reported** GitHub star counts as evidence of TIED client outcomes

---

## Proof boundary

- Target repository structure and workflow claims are **target-repo-observed** or **Vendor-reported** from read-only inspection **2026-11-23**. They are **not** stdd checklist results, **`tied_verify`** outcomes, or reproduced `agent-session-insights` runs unless noted.
- TIED surfaces cited are **TIED-existing** at authoring time; composability does not imply ASI is implemented inside stdd.
- Wave 3 behavior changes require normal TIED workflows (**add-feature**, **build-plan**, LEAP, tests)—not comparison markdown alone.
- stdd did **not** install the package, run Playwright, or invoke native harness annotation during authoring.

---

## Related documents

- [Wave 1 capture](markrussinovich-agent-session-insights.md)
- [External three-wave comparison template](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- [Harness trace observation loop](../../tied-bundle/docs/harness-trace-observation-loop.md)
- [Furmanov harness-profiler × TIED](afurmanov-harness-profiler-vs-tied-agent-management.md)
- [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md)
- [Traefik harness × TIED](traefik-harness-platform-vs-tied-agent-management.md)
- [Methodology composition matrix](methodology-composition-matrix.md)
- [Working plan](../../tied-project/working/DOC-MARKRUSSINOVICH-AGENT-SESSION-INSIGHTS-COMPARISON/PLAN-refine-pass1.md)
- [Agent req implementation checklist](../../tied-bundle/docs/agent-req-implementation-checklist.md)