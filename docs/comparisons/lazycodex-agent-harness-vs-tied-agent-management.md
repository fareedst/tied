# LazyCodex × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map **code-yeongyu/lazycodex** (Codex distribution of **OmO / oh-my-openagent**: `$init-deep` memory, `$ulw-plan` / `$start-work` / `$ulw-loop`, skills, hooks, sub-agent roles) to TIED as implemented in this repository—with emphasis on **Codex-native harness orchestration** vs **platform-adjacent** REQ/IMPL/checklist proof; not adopting LazyCodex as TIED core or certifying Oracle-completion outcomes. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [GitHub — code-yeongyu/lazycodex](https://github.com/code-yeongyu/lazycodex) (read-only inspection **2026-11-22**) |
| **Article capture (sibling)** | [lazycodex-agent-harness.md](lazycodex-agent-harness.md) — read-only; **reference only** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-22** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Record depth** | **`depth_tier: minimal`**, `gate_policy: advisory`, evidence-chain `profile_depth: not_measured` |
| **Executable follow-up** | Wave 3 **Defer** unless sponsor scopes **add-feature** / **build-plan** |
| **Distinct from** | [AWS MCHC × TIED](aws-multi-coding-harness-compare-vs-tied-agent-management.md) (three-harness Strands arena); [bdfinst Agentic Dev Team × TIED](bdfinst-agentic-dev-team-vs-tied-agent-management.md) (Claude marketplace commands); [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md) (Cursor telemetry/reliability); [Plannotator × TIED](plannotator-review-inbox-vs-tied-agent-management.md) (human plan review inbox); [LangChain harness × TIED](langchain-harness-engineering-vs-tied-agent-management.md) (deep-agent trace bench); [Traefik harness × TIED](traefik-harness-platform-vs-tied-agent-management.md) (harness/platform seam) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [harness-trace-observation-loop.md](../../tied-bundle/docs/harness-trace-observation-loop.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [harness-platform-taxonomy.md](../../tied-project/vocab/harness-platform-taxonomy.md), [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md) |

---

## Executive summary

**LazyCodex** is a **Codex-first installer and marketplace wrapper** for **OmO (oh-my-openagent)**: one-line `npx lazycodex-ai install`, optional autonomous setup, **`doctor`** diagnostics, and an experimental **Codex plugin marketplace** path with **hook approval** on startup and background bootstrap. The harness advertises **project memory** (`$init-deep` → hierarchical **`AGENTS.md`**), **plan-before-code** (`$ulw-plan` → `plans/<slug>.md`), **durable execution** (`$start-work` with **Boulder progress**), and **evidence-driven completion** (`$ulw-loop` until **Oracle-verified** done, with iteration caps). A **skills** layer (`review-work`, LSP, AST-grep, programming discipline, UI polish, etc.) and **named sub-agent roles** (`explorer`, `librarian`, `plan`, `momus`, `metis`, reviewer) compose a “discipline agents” team on Codex’s native `spawn_agent` surface (**Vendor-reported** / **target-repo-observed**).

TIED’s center of gravity is **semantic traceability and proof during methodology-tracked change**: RESOLVE/RECORD vocabulary, CITDP, REQ → ARCH → IMPL **essence_pseudocode**, checklist **pre_implementation** gates, strict TDD and composition order, MCP-first **project** YAML, **`tied_validate_consistency`**, verification-gated **`tied_verify`**, LEAP, sponsor **consequence ladder**, and prompt-type skills from **`tied-install.sh`**. TIED is not an OmO SKU; it is methodology plus client **`tied-project/`** truth on whatever IDE the client uses (here, often **Cursor + TIED MCP**).

**Compose-don’t-replace:** Borrow **hierarchical AGENTS context**, **explicit plan files before implementation**, **durable progress checkpoints**, **tool-first verification loops**, and **role-scoped sub-agents** as harness-adjacent patterns. Keep **REQ/ARCH/IMPL authority**, **checklist gate receipts**, **MCP base path**, **token graph**, and **sponsor costly choices** on the TIED/checklist plane. **Oracle-verified completion** is not **`tied_verify`**.

| Center of gravity | LazyCodex / OmO (target repo) | TIED (this repo) |
| --- | --- | --- |
| Primary artifact | `plans/<slug>.md` + hierarchical `AGENTS.md` | **`[REQ-*]` / `[ARCH-*]` / `[IMPL-*]`** YAML + pseudo-code sidecars |
| Workflow spine | `$ulw-plan` → `$start-work` → optional `$ulw-loop` | Prompt-types + **[PROC-AGENT_REQ_CHECKLIST]** |
| Pre-code contract | Plan file; planner avoids product code | CITDP, pseudo-code validation, **pre_implementation** |
| Completion proof | Oracle-verified loop; Boulder checkboxes | Tests, gates, **`tied_verify`** when enrolled |
| Memory / context | `$init-deep` directory-scored AGENTS | Vocab PRELOAD, bundled docs, client **`tied-project/`** |
| Distribution | `npx` + Codex marketplace plugin | **`tied-install.sh`** linked/full + bundled skills |
| Multi-agent | Codex `spawn_agent` + `agent_type` roles | Cursor **Task** subagents + prompt-types |
| Runtime | **OpenAI Codex** | **Cursor** default in stdd; Codex **Defer** per client |
| Diagnostics | `lazycodex-ai doctor` | MCP validators, **`tied_project_lint`**, consistency tools |

TIED effectiveness vs LazyCodex “ultrawork” or Oracle completion claims: **`not_measured`**.

---

## Source summary (Vendor claims only)

Synthesizes [Wave 1 capture](lazycodex-agent-harness.md). Outcomes unless reproduced in stdd are **Vendor-reported** or **target-repo-observed** from read-only GitHub API **2026-11-22**.

- **Positioning:** “Agent harness for complex codebases”; LazyCodex = Codex packaging of OmO akin to LazyVim for lazy.nvim (**Vendor-reported**).
- **Install:** `npx lazycodex-ai install`; maps to `oh-my-openagent` `omo install --platform=codex`; autonomous flags documented (**Vendor-reported**).
- **Marketplace:** Add repo URL in Codex `/plugins`; install `omo@sisyphuslabs`; hooks require approval; bootstrap worker; upgrade re-approval (**Vendor-reported**).
- **Commands:** `$ulw-plan`, `$start-work`, `$ulw-loop` with completion-promise and strategy options; iteration caps 500 (ultrawork) / 100 (normal) (**Vendor-reported**).
- **Memory:** `$init-deep` scores complex directories and writes local `AGENTS.md` guidance (**Vendor-reported**).
- **Skills:** Table of specialist capabilities (review, programming languages, LSP, ast_grep MCP, rules ingestion, comment-checker) (**Vendor-reported**).
- **Roles:** Six agent role packs under `~/.codex/agents/`; `agent_type` on spawn when Codex exposes it (**Vendor-reported**).
- **Maintainer:** Upstream sync from oh-my-openagent; hand-owned `test/`, `bin/`, `packages/web/`; test authoring gate in repo `AGENTS.md` (**target-repo-observed**).
- **Package:** `lazycodex-ai` **0.2.2**; homepage **lazycodex.ai** (**target-repo-observed**).

---

## Relationship to sibling comparisons

| Sibling | What it owns | This document owns |
| --- | --- | --- |
| [AWS MCHC × TIED](aws-multi-coding-harness-compare-vs-tied-agent-management.md) | Compare **Claude + Codex + Kiro** with Strands judge | **Deep single harness** on Codex only (OmO) |
| [bdfinst × TIED](bdfinst-agentic-dev-team-vs-tied-agent-management.md) | Claude **`/specs`→`/pr`** + commit hook | Codex **`$` skills** + plan/Boulder/Oracle loop |
| [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md) | Cursor reliability / trace themes | **Codex plugin + hooks** install story |
| [Plannotator × TIED](plannotator-review-inbox-vs-tied-agent-management.md) | External human **plan review inbox** | **In-session** Prometheus planner + execution |
| [LangChain harness × TIED](langchain-harness-engineering-vs-tied-agent-management.md) | Harness engineering metrics narrative | **Shipped npx** distro + discipline-agent lore |
| [Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md) | Harness vs platform egress | **In-process Codex harness** vs TIED MCP core |

---

## Harness lessons → TIED agent management

### Plan → execute → verify loop vs checklist TDD

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| `$ulw-plan` writes `plans/<slug>.md` | Plan mode + `tied-project/working/` PLAN | **Composable** — file-based intent |
| Planner never writes product code | **pre_implementation** / pseudo-code first | **Align** epistemic order |
| `$start-work` until checkboxes done | **build-plan** + checklist implement | **Composable** execution spine |
| `$ulw-loop` + Oracle verification | **`tied_verify`** + test GREEN | **Tension** — different completion oracle |
| Iteration caps (100/500) | Turn budgets in agentstream **Defer** | **Defer** client runtime policy |

### Hierarchical AGENTS.md vs TIED bootstrap

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| `$init-deep` directory-scored context | Root **AGENTS.md** + vocab PRELOAD | **Tension** — two AGENTS authorities |
| Re-run when codebase shape changes | `tied-install --refresh` + vocab RECORD | **Composable** maintenance triggers |
| Local guidance near hot directories | IMPL sidecars + module boundaries | **Align** on locality of context |

### Skills and hooks vs bundled prompt-types

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| `$command` skills in Codex composer | `.cursor/skills/`, prompt-type skills | **Composable** progressive disclosure |
| Startup hook approval | Client hook policy **Defer** | Sponsor **costly choice** on automation |
| `comment-checker` after edits | Lint loops per AGENTS.md | **Align** on post-edit discipline |
| AST-grep MCP + pinned `sg` | Client MCP policy **Defer** | Not TIED MCP server |

### Sub-agent roles vs Task subagents

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| explorer / librarian / plan roles | Task **explore** / **generalPurpose** | **Composable** specialization |
| momus / metis critics | refine-plan; adversarial inquiry | **Composable** challenge-before-code |
| ultrawork reviewer role | Code review skills advisory | **Gap** for comparable defect proof |
| Fallback when `agent_type` missing | Explicit role in Task prompt | **Align** on portable instructions |

### Doctor / diagnostics vs TIED health tools

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| `lazycodex-ai doctor` | **`tied_config_get_base_path`**, **`tied_project_lint`** | **Composable** operator diagnostics |
| Plugin cache / hook state report | MCP config report themes | **Defer** unified receipt schema |
| Marketplace upgrade → re-approve hooks | Methodology refresh ≠ hook semver | **Tension** on upgrade friction |

---

## Touchpoint 1 — RESOLVE

| LazyCodex / OmO term | TIED preferred term / surface | Notes |
| --- | --- | --- |
| **`$ulw-plan`** | CITDP / linked PLAN in working folder | Markdown plan ≠ `[REQ-*]` |
| **`plans/<slug>.md`** | `tied-project/working/{REQ}/PLAN*.md` | **Composable** file shape |
| **`$start-work` Boulder progress** | Checklist step receipts | Harness progress ≠ gate JSON |
| **`$ulw-loop` Oracle verify** | Tests + **`tied_verify`** | Different completion authority |
| **`$init-deep` AGENTS** | **AGENTS.md** + vocab routing | Avoid dual conflicting roots |
| **Discipline agents (Sisyphus team)** | Prompt-type / Task routing | Lore ≠ YAML registry |
| **`spawn_agent` + `agent_type`** | **Task** subagent types | Platform-specific |
| **`lazycodex-ai doctor`** | **`tied_config_report`** family | Diagnostic only |
| **OmO plugin sync upstream** | **`tied-install --refresh`** | Different distribution |
| **Ultrawork mode** | Client performance tier **Defer** | **Vendor-reported** caps |

**RESOLVE charter (this comparison):** Names and mappings only; does not change sponsor intent authority or mint TIED tokens from prose.

### Disposition key

| Disposition | Meaning in this comparison |
| --- | --- |
| **Align** | TIED materially represents the external intent (scoped). |
| **Composable** | Combine without equivalence claims. |
| **Tension** | Partial overlap; proof boundary must be explicit. |
| **Gap** | External emphasis not in TIED core as-is. |
| **Defer** | Codex product, client infra, or sponsor-owned choice. |

### Claim labeling

| Label | Use when |
| --- | --- |
| **target-repo-observed** | Structure/themes from GitHub API during authoring |
| **Vendor-reported** | README/docs claims not re-run in stdd |
| **TIED-existing** | Committed stdd behavior cited |
| **Recommendation-only** | Suggestions not enforced by gates |
| **`not_measured`** | Whether adopting patterns improves TIED client outcomes |

---

## Primary capability matrix

| Concern | TIED COG | Disposition | One-line rationale |
| --- | --- | --- | --- |
| Plan-before-code (no product writes in plan phase) | CITDP + pseudo-code entry | **Align** | Same order as `$ulw-plan` |
| Durable plan execution checkpoints | Checklist + working trackers | **Composable** | Boulder ≠ gate receipts |
| Evidence-based completion loop | **`tied_verify`** + tests | **Tension** | Oracle ≠ checklist oracle |
| Hierarchical repo context | AGENTS + vocab PRELOAD | **Composable** | `$init-deep` is harness-specific |
| Multi-angle post-implementation review | Adversarial inquiry; review skills | **Composable** | `review-work` advisory |
| Tool-first structural edit (AST-grep) | Client MCP **Defer** | **Defer** | Optional harness tooling |
| Named critic personas (momus/metis) | refine-plan depth | **Composable** | Not authority over YAML |
| Strict language discipline skill | Lint loops [PROC-*] | **Align** intent | Shared engineering norm |
| Hook-gated startup behavior | Sponsor costly choice | **Defer** | Codex-specific |
| npx installer without global npm | `tied-install` client bootstrap | **Gap** | Different host (Codex vs Cursor) |
| Marketplace plugin upgrade cycle | Bundle refresh via install | **Tension** | Hook re-approval friction |
| Self-referential long loops | agentstream turn policy **Defer** | **Defer** | Vendor iteration caps |
| Project memory regen on reshape | vocab RECORD + LEAP doc sync | **Composable** | Maintenance trigger |
| Multi-harness benchmark | AWS MCHC sibling | **Gap** here | LazyCodex is not an arena |
| AI-slop cleanup pass | close-out hygiene | **Composable** | Cosmetic; not gate truth |
| Diagnostic doctor command | **`tied_project_lint`** compose | **Composable** | Health ≠ implement-complete |

---

## Authority boundary

```mermaid
flowchart TB
  subgraph lcxHarness [LazyCodex Codex harness]
    npx[npx lazycodex-ai install]
    cmds["$ulw-plan $start-work $ulw-loop"]
    skills[Skills and hooks]
    roles[spawn_agent roles]
    oracle[Oracle-verified loop]
  end
  subgraph tiedHarness [TIED harness-adjacent]
    ptypes[Prompt-type skills and PRELOAD]
    task[Task subagents]
    vocab[tied-project vocab]
    plans[tied-project/working PLAN files]
  end
  subgraph tiedCore [TIED platform-adjacent core]
    yaml[Project REQ ARCH IMPL YAML]
    gates[tied_checklist_gate_validate]
    verify[tied_verify pseudocode_validate]
    mcp[MCP tied_config_get_base_path]
    sponsor[Sponsor consequence ladder]
  end
  npx --> cmds --> skills --> roles --> oracle
  oracle -.->|compose only| tiedHarness
  ptypes --> vocab --> plans
  plans --> yaml
  gates --> verify
  mcp --> yaml
  sponsor --> gates
  oracle -.x|not YAML authority| yaml
  cmds -.x|not gate replacement| gates
```

Codex **hooks**, **marketplace bootstrap**, and **Oracle completion** stay **harness/product-adjacent**. TIED **token graph**, **checklist gates**, and **MCP writes** stay authoritative for methodology-tracked work in this repository.

---

## Anti-patterns

| Vendor lesson | TIED risk | Remedy |
| --- | --- | --- |
| `plans/*.md` as only spec | REQ drift; no merged methodology view | Mirror intent in **`tied-project/`** YAML or explicit bridge |
| Oracle loop pass = ship proof | Missing checklist / consistency receipts | Run **`tied_validate_consistency`** + gates on REQ tracks |
| `$init-deep` AGENTS overwrites client AGENTS | Bootstrap conflict with **AGENTS.md** loader | Charter which AGENTS is authoritative in client |
| Ultrawork 500-iteration default | Unbounded cost / silent sponsor bypass | Treat as **costly choice**; cap at client policy |
| Hook auto-approval fatigue | Security/compliance drift | Document re-approval after upgrade as sponsor-owned |
| Marketplace experimental path | Split install truth vs `npx` | Pick one operator golden path per client |
| **Pasting vendor article into repository paths** | License/no-source-copy violation | Wave 1 stub + paraphrase only ([skill forbidden list](../../tools/bundled-prompt-type-skills/external-service-comparison/SKILL.md)) |
| Dual authority (plan file + REQ) | Silent divergence | Pick authority order in client charter |

---

## Compose-don’t-replace

| Tune with LazyCodex-inspired practice (harness/process) | Keep **TIED** authority |
| --- | --- |
| Markdown plans in `tied-project/working/` before **build-plan** | IMPL **essence_pseudocode** for logic-heavy changes |
| Directory-local context notes (without replacing root AGENTS) | Vocab RECORD + canonical **AGENTS.md** via `tied-install` |
| Role-scoped Task prompts (explorer vs critic) | Checklist gates on REQ implement-complete |
| Post-implementation `review-work`-style pass | **`tied_verify`** when verification-gated |
| `doctor`-style preflight before long runs | **`tied_config_get_base_path`** before MCP writes |
| Tool-first AST/LSP checks before model judgment | MCP validators + tests per AGENTS.md |

---

## Bounded operator recommendations (Recommendation-only)

1. **Authority pick** — If using LazyCodex in a TIED client, document whether **`plans/<slug>.md`** or **`[REQ-*]`** records “ready for **build-plan**” — never both silently.
2. **Runtime clarity** — LazyCodex targets **OpenAI Codex**; stdd default is **Cursor + TIED MCP** — compose patterns; do not assume `$` skill parity in Cursor.
3. **Cross-link arena** — When comparing Codex vs Claude harnesses, read [AWS MCHC × TIED](aws-multi-coding-harness-compare-vs-tied-agent-management.md) for structured trials; LazyCodex is not a multi-harness judge.
4. **Completion literacy** — Cite **Oracle-verified** outcomes as **Vendor-reported** only; TIED ship proof remains tests + gates + **`tied_verify`** when enrolled.
5. **AGENTS hygiene** — Run `$init-deep` (or equivalent) only with a written rule for how it relates to methodology **AGENTS.md** and vocab PRELOAD — avoid duplicate conflicting instructions.
6. **Upgrade discipline** — Treat marketplace hook **re-approval** like methodology refresh: sponsor witnesses costly choice before autonomous ultrawork.

---

## Phased recommendations (doc-first)

| Phase | Action | Status |
| --- | --- | --- |
| **0** | Wave 1 stub + this analysis + `.gitignore` allowlist | **Done** (2026-11-22) |
| **1** | Client appendix: “Codex OmO + TIED” authority bridge (doc-only) | **Defer** |
| **2** | `methodology-composition-matrix.md` row “LazyCodex / OmO Codex” | **Defer** |
| **3** | Plan-file checkbox schema ↔ checklist adherence receipt | **Defer** — **add-feature** |
| **3** | Oracle-completion narrative ↔ **`tied_verify`** evidence mapping | **Defer** |
| **3** | `$init-deep` directory map ↔ vocab RECORD hook (read-only) | **Defer** |

---

## Explicit non-adoptions

- Replacing TIED **REQ/ARCH/IMPL** with `plans/*.md` or Oracle loop status as **authoritative** traceability in stdd
- Treating **Oracle-verified** or **ORCHESTRATION COMPLETE** console output as equivalent to **`tied_checklist_gate_validate`** on methodology REQ tracks
- Installing **lazycodex-ai** as mandatory **`tied-install.sh`** payload for all TIED clients
- Importing **Vendor-reported** ultrawork or star-count metrics as TIED methodology effectiveness proof
- Auto-minting `[REQ-*]` from comparison prose or Wave 1 stub
- Running untrusted Codex hook/bootstrap scripts inside stdd CI without separate security scope

---

## Proof boundary

- Target repository structure and workflow claims are **target-repo-observed** or **Vendor-reported** from read-only inspection **2026-11-22**. They are **not** stdd checklist results, **`tied_verify`** outcomes, or reproduced install/loop runs unless noted.
- TIED surfaces cited are **TIED-existing** at authoring time; composability does not imply LazyCodex is implemented inside stdd.
- Wave 3 behavior changes require normal TIED workflows (**add-feature**, **build-plan**, LEAP, tests)—not comparison markdown alone.
- stdd did **not** run `npx lazycodex-ai install`, execute `$ulw-loop`, or exercise Codex marketplace hooks during authoring.

---

## Related documents

- [Wave 1 capture](lazycodex-agent-harness.md)
- [External three-wave comparison template](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- [Traefik harness × TIED](traefik-harness-platform-vs-tied-agent-management.md)
- [AWS MCHC × TIED](aws-multi-coding-harness-compare-vs-tied-agent-management.md)
- [bdfinst Agentic Dev Team × TIED](bdfinst-agentic-dev-team-vs-tied-agent-management.md)
- [Plannotator × TIED](plannotator-review-inbox-vs-tied-agent-management.md)
- [Methodology composition matrix](methodology-composition-matrix.md)
- [Working plan](../../tied-project/working/DOC-LAZYCODEX-COMPARISON/PLAN-refine-pass1.md)
- [Agent req implementation checklist](../../tied-bundle/docs/agent-req-implementation-checklist.md)