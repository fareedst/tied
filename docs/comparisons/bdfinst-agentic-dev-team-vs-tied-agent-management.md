# Agentic Dev Team (bdfinst) × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map **bdfinst/agentic-dev-team** (Claude Code plugin marketplace: persona dev team, four-command workflow, commit review hook, security pipeline) to TIED as implemented in this repository—with emphasis on **harness-adjacent** Claude orchestration vs **platform-adjacent** intent proof; not adopting the marketplace as TIED core or certifying benchmark outcomes. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [GitHub — bdfinst/agentic-dev-team](https://github.com/bdfinst/agentic-dev-team) (read-only inspection **2026-11-22**) |
| **Article capture (sibling)** | [bdfinst-agentic-dev-team.md](bdfinst-agentic-dev-team.md) — read-only; **reference only** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-22** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Record depth** | **`depth_tier: minimal`**, `gate_policy: advisory`, evidence-chain `profile_depth: not_measured` |
| **Executable follow-up** | Wave 3 **Defer** unless sponsor scopes **add-feature** / **build-plan** |
| **Distinct from** | [Claude Code team review × TIED](claude-code-team-code-review-vs-tied.md) (Anthropic org PR review); [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md) (wiki specs); [Google Agent Skills × TIED](google-agent-skills-vs-tied-agent-management.md) (skill catalog CI); [AI-SDLC Factory × TIED](ai-sdlc-atdd-software-factory-vs-tied.md) (protected spec factory); [Farley executable spec × TIED](dave-farley-spec-must-be-executable-vs-tied-agent-management.md) (ATDD pedagogy); [Traefik harness × TIED](traefik-harness-platform-vs-tied-agent-management.md) (harness/platform seam) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [processes.md](../../tied-bundle/docs/processes.md), [pseudocode-writing-and-validation.md](../../tied-bundle/docs/pseudocode-writing-and-validation.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [quality-assurance.md](../../tied-project/vocab/quality-assurance.md), [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md) |

---

## Executive summary

**Agentic Dev Team** is a **Claude Code plugin marketplace** centering on **`dev-team`**: an Orchestrator, specialist **persona agents**, reusable **skills**, and a four-command spine **`/specs` → `/plan` → `/build` → `/pr`**. Humans approve between phases. Plans carry **Gherkin** behavioral contracts per vertical slice; **build** follows RED-GREEN-REFACTOR with **inline review checkpoints**. A **PreToolUse hook** can block `git commit` until **`/code-review`** records a pass. Companion plugins add a **tool-first security-assessment** pipeline (recon, SAST, false-positive filter, exec report) and **marketplace-dev** scaffolding. Install and `/setup` detect stack and pull linters, test runners, and optional `gh` / semgrep / Playwright (**target-repo-observed** / **Vendor-reported**).

TIED’s center of gravity is **semantic traceability and proof during change in TIED clients**: RESOLVE/RECORD vocabulary, CITDP, REQ → ARCH → IMPL **essence_pseudocode**, checklist **pre_implementation** gates, strict TDD and composition order, MCP-first **project** YAML, **`tied_validate_consistency`**, verification-gated **`tied_verify`**, LEAP, sponsor **consequence ladder**, and prompt-type skills installed by **`tied-install.sh`**. TIED is not a Claude marketplace SKU; it is methodology plus client **`tied-project/`** truth.

**Compose-don’t-replace:** Borrow **phase handoffs**, **Gherkin-at-plan** discipline, **deterministic-tools-first** maintainer culture, **pre-commit review receipts**, and **security tool-before-judgment** ordering as harness-adjacent patterns. Keep **REQ/ARCH/IMPL authority**, **checklist gate receipts**, **MCP base path**, **token graph**, and **sponsor costly choices** on the TIED/checklist plane.

| Center of gravity | Agentic Dev Team (target repo) | TIED (this repo) |
| --- | --- | --- |
| Primary artifact | GitHub **issues** (epic + slices) or fallback `docs/specs/`; plan Gherkin | **`[REQ-*]` / `[ARCH-*]` / `[IMPL-*]`** YAML + pseudo-code sidecars |
| Workflow spine | `/specs` → `/plan` → `/build` → `/pr` commands | Prompt-types (`add-feature`, `build-plan`, …) + **[PROC-AGENT_REQ_CHECKLIST]** |
| Pre-code contract | Spec consistency gate; plan critics | CITDP, pseudo-code validation, **pre_implementation** |
| Implementation proof | RED-GREEN-REFACTOR in `/build`; `/pr` runs detected CI | **[PROC-TIED_DEV_CYCLE]**; **`tied_verify`** when gated |
| Review / block ship | `/code-review` + commit hook; `/pr` gates | Checklist gates, adversarial inquiry (depth-gated), sponsor review |
| Security evidence | Unified findings + `ACCEPTED-RISKS.md` + exec report | Evidence chain, assurance profiles; not vendor SARIF as gate truth |
| Distribution | Claude **marketplace** plugins | **`tied-install.sh`** linked/full + bundled skills |
| Determinism norm | Run compilers/tests/linters before model judgment | MCP validators, tests, lint loops per AGENTS.md |

TIED effectiveness vs Agentic Dev Team benchmark or security pipeline scores: **`not_measured`**.

---

## Source summary (Vendor claims only)

Synthesizes [Wave 1 capture](bdfinst-agentic-dev-team.md). Outcomes unless reproduced in stdd are **Vendor-reported** or **target-repo-observed** from read-only GitHub API **2026-11-22**.

- **Marketplace:** Three plugins — `dev-team`, `security-assessment`, `marketplace-dev`; `dev-team` is foundation for shared recon and risk acceptance artifacts (**target-repo-observed**).
- **Install:** `claude plugin marketplace add bdfinst/agentic-dev-team`; `claude plugin install dev-team@bfinster`; project **`/setup`** for toolchain and `CLAUDE.md` (**Vendor-reported**).
- **Workflow:** Human-gated **spec → plan (Gherkin + critics) → TDD build → PR**; skip `/specs` for trivial fixes (**Vendor-reported**).
- **Commit gate:** Hook intercepts commit; requires review pass file; `--no-verify` documented (**Vendor-reported**).
- **Supporting commands:** `/code-review` (iterative agent review), `/continue`, `/test-improve` (phased with human gates), `/triage`, `/browse`, safety modes (**Vendor-reported**).
- **Security:** Six-phase assessment; deterministic scanners then agent judgment; suppression via **`ACCEPTED-RISKS.md`**; optional cross-repo and red-team model probes (**Vendor-reported**).
- **Maintainer CLAUDE.md:** Deterministic tools over inference; specs/plans as **GitHub issues by default**; mechanical findings become Python **`repo_invariants`** checks; rich **hooks** catalog (**target-repo-observed**).
- **Evaluation:** Code-review benchmark vs Defects4J/BugsJS — local dataset install required for full sweep (**Vendor-reported**).
- **Docs site:** devteam.bryanfinster.com with ADRs and architecture (**Vendor-reported**).

---

## Relationship to sibling comparisons

| Sibling | What it owns | This document owns |
| --- | --- | --- |
| [Claude Code team review × TIED](claude-code-team-code-review-vs-tied.md) | Anthropic **seven-layer org PR review** + compose snapshot | **Open plugin** workflow, hooks, marketplace, security companion |
| [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md) | Wiki `specs/` + `tasks.json` + `persante-validate` | **Issue-centric** spec/plan + Claude commands + commit hook |
| [Google Agent Skills × TIED](google-agent-skills-vs-tied-agent-management.md) | Per-skill semver + six PR gates on catalog | **End-to-end dev commands** and persona team, not skill-registry CI |
| [AI-SDLC Factory × TIED](ai-sdlc-atdd-software-factory-vs-tied.md) | Protected `spec/` + run-record tree hash | **Claude harness plugins**; less multi-tenant factory product story |
| [Farley executable spec × TIED](dave-farley-spec-must-be-executable-vs-tied-agent-management.md) | Essay on executable acceptance | **Shipped** Gherkin-in-plan + TDD build implementation |
| [Traefik harness × TIED](traefik-harness-platform-vs-tied-agent-management.md) | Harness vs platform egress seam | **In-process** Claude hooks/skills as harness; TIED MCP as platform-adjacent |

---

## Harness lessons → TIED agent management

### Four-command feature spine vs prompt-type checklist

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| `/specs` intent + AC consistency gate | CITDP + **REQ** capture; sponsor intent | **Composable** — same “no silent build” intent |
| `/plan` Gherkin slices + critics | Plan mode + pseudo-code entry; optional adversarial pass | **Tension** — Gherkin ≠ IMPL **essence_pseudocode** |
| `/build` RED-GREEN-REFACTOR + inline reviewers | **[PROC-TIED_DEV_CYCLE]** | **Align** on TDD ordering |
| `/pr` detected lint/test/typecheck + `gh` | Client CI **Defer**; **`tied_git_hygiene`**, close-out | **Composable** at handoff |

### Persona orchestrator vs Task subagents

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Orchestrator routes to specialist agents | Cursor **Task** subagents + prompt-type skills | Both bound harness profiles ([Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md)) |
| Skills encode reusable knowledge | `.cursor/skills/`, `tied-bundle/docs/` | **Align** on progressive disclosure |
| Plan-review personas (scaled by tier) | Plan critics in **refine-plan**; depth-gated inquiry | **Composable** challenge-before-code |

### GitHub issues as spec system vs TIED YAML

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Epic + sub-issues default | Working folders + optional host integration appendix | **Tension** — pick one authority for “ready to build” |
| Fallback `docs/specs/` files | `tied-project/working/` committed rationale | **Composable** file fallback |
| `Closes #N` / epic-auto-close workflow | Client PR policy **Defer** | **Defer** host automation |

### Pre-commit `/code-review` hook vs TIED gates

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| PreToolUse blocks commit until review pass | Checklist **traceable-commit**; optional git hooks in clients | **Composable** — different receipt shape |
| `--no-verify` bypass documented | Sponsor **costly choice** on skipping gates | **Align** on explicit bypass ethics |
| `/code-review` benchmark (Defects4J) | Review skills advisory; **not_measured** as TIED Q1 | **Gap** for comparable-arms defect proof |

### Security-assessment pipeline vs TIED assurance

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Tool-first then agent judgment | Adversarial inquiry + quality evidence collect (when enrolled) | **Composable** ordering |
| `ACCEPTED-RISKS.md` deterministic suppression | Sponsor-recorded accepted risks / costly choices | **Align** intent |
| Unified finding format + exec report | Request evidence envelope, obligation reports | **Partial align** — schema bridge **Defer** |
| `/redteam-model` on owned endpoints | Scoped security engagements **Defer** | Not TIED core |

### Deterministic-tools-first maintainer culture

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| “Never dispatch model for mechanical question” | Tests, linters, MCP validators before prose | **Align** with AGENTS.md lint loops |
| Mechanical finding → `repo_invariants` check | Kaizen → checklist/tooling promotion | **Composable** improvement loop |
| Impact-selected pytest (`impact_tests.py`) | Scoped test strategy in CITDP | **Composable** CI optimization |

---

## Touchpoint 1 — RESOLVE

| Agentic Dev Team term | TIED preferred term / surface | Notes |
| --- | --- | --- |
| **`/specs`** | CITDP / **REQ** detail + sponsor intent | Issue body ≠ `[REQ-*]` registry |
| **Plan slice Gherkin** | Composition/E2E behavior spec | Harness-adjacent; not REQ substitute |
| **`/build` TDD loop** | **[PROC-TIED_DEV_CYCLE]** | **Align** intent |
| **Orchestrator** | Prompt-type or Task routing | Not an authority over YAML |
| **`codebase-recon`** | Impact discovery / brownfield evidence | **Composable** recon artifact |
| **`ACCEPTED-RISKS.md`** | Sponsor **reversible vs costly** risk record | Person branch accountability |
| **Unified finding (security)** | Inquiry finding ledger / assurance tags | **Defer** schema import |
| **`.review-passed` gate file** | Gate receipt / adherence artifact | Client-local; not MCP truth |
| **Marketplace plugin** | **`tied-install.sh`** bundle refresh | Different distribution model |
| **`/setup` stack detect** | Client bootstrap docs | **Defer** per client stack |

**RESOLVE charter (this comparison):** Names and mappings only; does not change sponsor intent authority or mint TIED tokens from prose.

### Disposition key

| Disposition | Meaning in this comparison |
| --- | --- |
| **Align** | TIED materially represents the external intent (scoped). |
| **Composable** | Combine without equivalence claims. |
| **Tension** | Partial overlap; proof boundary must be explicit. |
| **Gap** | External emphasis not in TIED core as-is. |
| **Defer** | Claude product, client infra, or sponsor-owned choice. |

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
| Human-gated spec before code | REQ + CITDP + pre_implementation | **Align** | Same epistemic order as `/specs` gate |
| Executable acceptance (Gherkin) | Composition/E2E when justified | **Composable** | Plan slices ≠ token graph |
| IMPL logic contract before tests | IMPL **essence_pseudocode** | **Tension** | Stronger in TIED than Gherkin alone |
| Strict TDD build order | **[PROC-TIED_DEV_CYCLE]** | **Align** | `/build` mirrors RED/GREEN discipline |
| Multi-persona plan challenge | refine-plan; adversarial inquiry | **Composable** | Critics ≠ checklist receipts |
| Pre-commit AI review block | Client hook policy **Defer** | **Composable** | Receipt ≠ `tied_checklist_gate_validate` |
| PR-phase quality gates | Client CI + close-out hygiene | **Defer** + **Composable** | Host-owned execution |
| Tool-first security scan | Quality evidence collect (opt-in) | **Composable** | Vendor SARIF not gate authority |
| Risk acceptance file | Sponsor costly-choice record | **Align** intent | Different file shape |
| Issue epic/sub-issue trace | REQ tokens + working plans | **Tension** | Dual systems need bridge |
| Claude marketplace install | `tied-install` linked skills | **Gap** | Different runtime (Claude vs Cursor) |
| Deterministic over LLM for mechanics | Lint/test/MCP validators | **Align** | Shared engineering norm |
| Code-review defect benchmark | Evaluation cohort **not_measured** | **Gap** | Vendor harness ≠ TIED Q1 proof |
| Independent reviewer agents | Adversarial inquiry; Bugbot advisory | **Composable** | Optional vs plugin-default |
| Plugin authoring (`marketplace-dev`) | `create-skill` / bundled prompt-type skills | **Composable** | Parallel maintainer tooling |

---

## Authority boundary

```mermaid
flowchart TB
  subgraph adtHarness [Agentic Dev Team Claude harness]
    cmds["/specs /plan /build /pr"]
    orch[Orchestrator and persona agents]
    hooks[PreToolUse hooks and skills]
    review[code-review and commit gate file]
  end
  subgraph tiedHarness [TIED harness-adjacent]
    ptypes[Prompt-type skills and AGENTS PRELOAD]
    task[Task subagents]
    vocab[tied-project vocab]
  end
  subgraph tiedCore [TIED platform-adjacent core]
    yaml[Project REQ ARCH IMPL YAML]
    gates[tied_checklist_gate_validate]
    verify[tied_verify pseudocode_validate]
    mcp[MCP tied_config_get_base_path]
    sponsor[Sponsor consequence ladder]
  end
  cmds --> orch --> hooks --> review
  review -.->|compose only| tiedHarness
  ptypes --> vocab
  vocab --> yaml
  gates --> verify
  mcp --> yaml
  sponsor --> gates
  review -.x|not YAML authority| yaml
  orch -.x|not gate replacement| gates
```

Claude **marketplace** behavior (install, hook enforcement, security SARIF) stays **harness/product-adjacent**. TIED **token graph**, **checklist gates**, and **MCP writes** stay authoritative for methodology-tracked work in this repository.

---

## Anti-patterns

| Vendor lesson | TIED risk | Remedy |
| --- | --- | --- |
| GitHub issue body as only spec | REQ drift; no merged methodology view | Mirror intent in **`tied-project/`** YAML or explicit bridge REQ |
| Gherkin replaces IMPL pseudo-code | Untestable logic gaps | Keep **[PROC-IMPL_PSEUDOCODE_TOKENS]** on behavior changes |
| Commit hook pass = ship proof | Missing checklist / consistency receipts | Run **`tied_validate_consistency`** + gates on REQ tracks |
| Security exec report as gate truth | Vendor narrative over sponsor ladder | Treat as **evidence input**, not **`tied_verify`** |
| `--no-verify` as default | Costly bypass of review discipline | Document as **costly choice** |
| Benchmark leaderboard without arms | False superiority claims | Label **Vendor-reported**; **`not_measured`** for TIED |
| **Pasting vendor article into repository paths** | License/no-source-copy violation | Wave 1 stub + paraphrase only ([skill forbidden list](../../tools/bundled-prompt-type-skills/external-service-comparison/SKILL.md)) |
| Dual authority (issues + REQ) | Silent divergence | Pick authority order in client charter |

---

## Compose-don’t-replace

| Tune with Agentic Dev Team–inspired practice (harness/process) | Keep **TIED** authority |
| --- | --- |
| Phase handoffs with explicit human approval | Sponsor **consequence ladder** on costly choices |
| Gherkin slices at plan time for vertical features | IMPL **essence_pseudocode** for logic-heavy changes |
| Pre-commit review receipt before local commit | Checklist **traceable-commit** + gate receipts on REQ work |
| Tool-first security before agent narrative | Adversarial inquiry depth when REQ applies |
| `impact_tests.py`-style scoped CI | CITDP scoped test strategy — not substitute for composition tests |
| Deterministic maintainer checks (`repo_invariants` pattern) | Kaizen → LEAP only via scoped workflows |

---

## Bounded operator recommendations (Recommendation-only)

1. **Authority pick** — If using **dev-team** in a TIED client, document whether **GitHub issues** or **`[REQ-*]`** records “ready for `/build`/`build-plan`” — never both silently.
2. **Cross-link review compose** — Pair this analysis with [Claude Code team review × TIED](claude-code-team-code-review-vs-tied.md) for org-scale PR layers vs **local commit hook** behavior.
3. **Gherkin bridge** — Map plan Gherkin scenarios to composition test names with token comments; do not import scenarios as REQ replacements.
4. **Security compose** — Treat **`ACCEPTED-RISKS.md`** as client policy cousin to sponsor-recorded deferrals; do not auto-sync into project YAML without MCP workflow.
5. **Benchmark literacy** — Cite Defects4J harness results as **Vendor-reported** only; TIED review effectiveness remains **`not_measured`** until enrolled cohort exists.
6. **Runtime clarity** — Agentic Dev Team targets **Claude Code**; stdd default operator path is **Cursor + TIED MCP** — compose patterns, do not assume plugin parity.

---

## Phased recommendations (doc-first)

| Phase | Action | Status |
| --- | --- | --- |
| **0** | Wave 1 stub + this analysis + `.gitignore` allowlist | **Done** (2026-11-22) |
| **1** | Client appendix: “Claude marketplace + TIED” authority bridge (doc-only) | **Defer** |
| **2** | `methodology-composition-matrix.md` row “Agentic Dev Team marketplace” | **Defer** |
| **3** | Optional receipt schema: `.review-passed` ↔ checklist adherence | **Defer** — **add-feature** |
| **3** | Issue epic ↔ CITDP token mirror tool (read-only) | **Defer** |
| **3** | Security unified-finding → envelope field mapping | **Defer** |

---

## Explicit non-adoptions

- Replacing TIED **REQ/ARCH/IMPL** with GitHub issues as the **authoritative** traceability graph in stdd
- Treating **`/code-review` hook pass** as equivalent to **`tied_checklist_gate_validate`** on methodology REQ tracks
- Installing **bdfinst/agentic-dev-team** as mandatory **`tied-install.sh`** payload
- Importing **Vendor-reported** benchmark or security pipeline scores as TIED methodology effectiveness proof
- Auto-minting `[REQ-*]` from comparison prose or Wave 1 stub
- Running untrusted plugin hook scripts inside stdd CI without separate security scope

---

## Proof boundary

- Target repository structure and workflow claims are **target-repo-observed** or **Vendor-reported** from read-only inspection **2026-11-22**. They are **not** stdd checklist results, **`tied_verify`** outcomes, or reproduced benchmark/security runs unless noted.
- TIED surfaces cited are **TIED-existing** at authoring time; composability does not imply plugins are implemented inside stdd.
- Wave 3 behavior changes require normal TIED workflows (**add-feature**, **build-plan**, LEAP, tests)—not comparison markdown alone.
- stdd did **not** install plugins, execute hooks, or run `evals/code-review-benchmark` during authoring.

---

## Related documents

- [Wave 1 capture](bdfinst-agentic-dev-team.md)
- [External three-wave comparison template](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- [Traefik harness × TIED](traefik-harness-platform-vs-tied-agent-management.md)
- [Claude Code team review × TIED](claude-code-team-code-review-vs-tied.md)
- [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md)
- [Methodology composition matrix](methodology-composition-matrix.md)
- [Working plan](../../tied-project/working/DOC-BDFINST-AGENTIC-DEV-TEAM-COMPARISON/PLAN-refine-pass1.md)
- [Agent req implementation checklist](../../tied-bundle/docs/agent-req-implementation-checklist.md)