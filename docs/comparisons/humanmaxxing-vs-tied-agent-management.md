# HumanMaxxing × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map **HumanMaxxing**’s open **skill + shell gate** delivery loop (onboarding, plan review, code review sentinels, ship/PR merge, retro) to TIED as implemented in this repository — emphasis on **harness-adjacent team process** vs **REQ/ARCH/IMPL** platform truth; not adopting HumanMaxxing as default `tied-install` payload. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [github.com/pgartlan/humanmaxxing](https://github.com/pgartlan/humanmaxxing) (v0.1.0 public; captured 2026-11-19) |
| **Article capture (sibling)** | [humanmaxxing-agent-framework.md](humanmaxxing-agent-framework.md) — read-only; **reference only** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-19** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Record depth** | **`depth_tier: minimal`**, `gate_policy: advisory`, evidence-chain `profile_depth: not_measured` |
| **Executable follow-up** | Wave 3 **Defer** unless sponsor scopes client **`add-feature`** for HumanMaxxing install compose |
| **Distinct from** | [Google Agent Skills × TIED](google-agent-skills-vs-tied-agent-management.md) (catalog eval CI); [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md) (wiki spec skills); [Claude Code team review × TIED](claude-code-team-code-review-vs-tied.md) (Anthropic org layers); [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md) (harness telemetry); [Plannotator × TIED](plannotator-review-inbox-vs-tied-agent-management.md) (browser review UI); [Traefik harness/platform × TIED](traefik-harness-platform-vs-tied-agent-management.md) (seam vocabulary) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [quality-assurance.md](../../tied-project/vocab/quality-assurance.md), [working-artifact-placement.md](../../tied-bundle/docs/working-artifact-placement.md) |

---

## Executive summary

**HumanMaxxing** packages a **product-team AI loop** as copy-in skills, templates, Claude Code hooks, and **bash-orchestrated** `ship` gates: human-gated onboarding, issue-scoped planning with **review-plan**, **review-code** sentinels consumed by **ship**, worktrees, checkpoint commits, PR merge automation, and a read-only **retro**. Its center of gravity is **repeatable harness behavior** in the **application repo**, with install provenance (`hm-lock`) and optional feedback egress under explicit approval.

**TIED** centers **tokenized intent** (REQ/ARCH/IMPL), IMPL **essence_pseudocode**, MCP-scoped project YAML, checklist gates (`tied_checklist_gate_validate`, `tied_verify`, `tied_validate_consistency`), LEAP, and sponsor **consequence ladder** discipline for costly choices.

**Compose-don’t-replace:** HumanMaxxing is a strong **client-harness overlay** for teams that want shell-backed **plan → review → ship** without replacing TIED’s methodology graph. Borrow **human gates on install**, **review sentinels before ship**, **worktree isolation**, and **weekly retro literacy**; keep **MCP YAML authority**, **pseudo-code validation**, and **checklist implement-complete** on the TIED plane.

| Center of gravity | HumanMaxxing (target-repo-observed) | TIED (this repo) |
| --- | --- | --- |
| Primary artifact | Skill folders + templates + hooks in product repo | REQ/ARCH/IMPL YAML + tests + checklist receipts |
| Work unit | Issue → plan → code → PR merge | CITDP / REQ track → TDD → LEAP close-out |
| Pre-code review | `review-plan` multi-perspective | Pseudo-code validation, pre_implementation gate |
| Pre-ship proof | `review-code` sentinels + `ship` shell gates | Tests, validators, optional inquiry |
| Human authority | Interview + install approval; hook warn mode | Sponsor ladder; costly vs reversible choices |
| Versioning | `VERSION` / `CHANGELOG`; `hm-lock` per install | Methodology bundle via `tied-install` |
| Improvement loop | `retro` skill (read-only report) | LEAP, feedback, Kaizen, evaluation charter |

TIED effectiveness vs HumanMaxxing “receipts” narrative: **`not_measured`**.

---

## Source summary (HumanMaxxing claims only)

Synthesizes [Wave 1 capture](humanmaxxing-agent-framework.md). Marketing and site claims are **HumanMaxxing-reported**; repo layout is **target-repo-observed**.

- Framework targets **human judgment** on high-impact decisions and **trust** in what ships (**HumanMaxxing-reported** positioning).
- **Getting-started** path: one-time interview, repo verification, ordered install with **stop for approval**, resumable ledger (**target-repo-observed** flow).
- **Eleven skills** span discovery/plan review, code review with fix pass and external second opinion, peer PR review, git worktrees, checkpoint commit flow, **ship** (PR + merge + quality/E2E blocks), compaction (**trim**), and bootstrap helpers for agents and `CLAUDE.md` trees.
- **review-code** writes **sentinels** that **ship** checks before merge (**target-repo-observed** coupling).
- **Hooks** for Claude Code: protected paths, commit while checks fail, reprint pending question; onboarding installs in **warn** mode first (**HumanMaxxing-reported**).
- Portable skills for harnesses that read `SKILL.md`; missing capabilities **degrade visibly** (**HumanMaxxing-reported**).
- Shell test suite exercised in CI on Linux, macOS bash 3.2, Windows Git bash (**HumanMaxxing-reported**).
- Companion **humanmaxxing.ai** “receipts” and team scale narrative — **not measured** in stdd.

---

## Relationship to sibling comparisons

| Sibling | What it owns | This document owns |
| --- | --- | --- |
| [Google Agent Skills × TIED](google-agent-skills-vs-tied-agent-management.md) | Enterprise skill catalog semver + eval CI | **Team-installable** skill pack + **ship** shell gates |
| [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md) | Wiki `spec.md` / `tasks.json` SDD | **Issue-centric** plan templates without wiki contract |
| [Claude Code team review × TIED](claude-code-team-code-review-vs-tied.md) | Seven-layer org review + metrics | **Open repo** skills/hooks for a single product team |
| [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md) | Vendor harness telemetry | **Operator-owned** bash gates and install ledger |
| [Plannotator × TIED](plannotator-review-inbox-vs-tied-agent-management.md) | Browser plan/diff review | **In-harness** review skills + CLI sentinels |
| [Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md) | Harness vs platform seam terms | **Product-repo** standardization of AI process |

---

## Harness lessons → TIED agent management

### Human-gated onboarding

| HumanMaxxing pattern | TIED surface | Notes |
| --- | --- | --- |
| Interview → survey → install plan | `tied-install.sh`, session bootstrap in [AGENTS.md](../../AGENTS.md) | **Composable** — different audiences (methodology vs app repo) |
| Human approve each install artifact | Sponsor costly-choice on harness packs | **Align** intent |
| Resumable install ledger | Checklist tracker YAML per REQ | **Composable** shape |
| Keep copy outside git or in exclude | [working-artifact-placement.md](../../tied-bundle/docs/working-artifact-placement.md) | **Align** on not polluting token tree |

### Plan and code review before implementation

| HumanMaxxing pattern | TIED surface | Notes |
| --- | --- | --- |
| `start` + domain subagents | CITDP, `refine-plan`, impact discovery | **Composable** |
| `review-plan` multi-perspective | pre_implementation + pseudo-code validation | **Tension** — different artifacts |
| `review-code` + fix pass + second opinion | adversarial inquiry (depth-gated); Bugbot advisory | **Composable** |
| Review **sentinels** consumed by ship | Checklist gate receipts | **Tension** — parallel “may ship” signals |

### Ship pipeline and hooks

| HumanMaxxing pattern | TIED surface | Notes |
| --- | --- | --- |
| `checkpoint` commit-only discipline | `close-out`, git hygiene skills | **Composable** |
| `ship` blocking quality + E2E | `[PROC-TIED_DEV_CYCLE]` + client CI | **Align** intent; host **Defer** |
| Commit hooks refuse failing checks | Pre-commit in client repos | **Defer** client wiring |
| Protected-file guard | Sponsor approval on costly paths | **Align** intent |

### Worktrees, retro, and craft loop

| HumanMaxxing pattern | TIED surface | Notes |
| --- | --- | --- |
| `worktree` per branch / issue | Factory patterns; module isolation mandate | **Composable** |
| `retro` weekly read-only report | LEAP proposals, `tied_feedback_*` | **Composable** |
| `trim` before ship of unreviewed code | Context discipline in harness | **Composable** |
| `hm-lock` release provenance | `tied-install` bundle version | **Gap** for per-skill client lockfiles |

---

## Touchpoint 1 — RESOLVE

| External term | TIED analogue | Notes |
| --- | --- | --- |
| `getting-started.claude.md` | Session bootstrap + `tied-install` | Methodology vs product onboarding |
| `review-plan` | **refine-plan** / PLAN working artifacts | Not IMPL pseudo-code substitute |
| `review-code` sentinels | Gate receipts + test GREEN | Separate proof classes |
| `ship` gate scripts | Client CI + `tied_verify` | Host and product-owned |
| `CLAUDE.template.md` | AGENTS.md / client rules | **Compose**; TIED loader stays canonical in TIED clients |
| `hm-lock.sh` | Methodology snapshot id on install | Per-harness lock **Gap** |
| HumanMaxxing **receipts** | Quality manifest / evaluation charter arms | **not_measured** |
| `skills/ship/bin/*.sh` | Deterministic tooling plane | **Align** with MCP/`tied-cli` split |

### Disposition key

| Disposition | Meaning |
| --- | --- |
| **Align** | TIED already covers the intent in scoped form. |
| **Composable** | Client may combine without equivalence claims. |
| **Tension** | Parallel “ready to ship” signals; label authority. |
| **Gap** | External emphasis not in TIED core today. |
| **Defer** | Vendor hooks, client CI, or sponsor-owned host. |

---

## Primary capability matrix

| Concern | HumanMaxxing COG | TIED (this repo) | Disposition | Rationale |
| --- | --- | --- | --- | --- |
| Intent record | Templates + plan skills | REQ/ARCH/IMPL YAML + pseudo-code | **Tension** | Different authorities |
| Pre-code alignment | `review-plan` | Pseudo-code validate + pre_implementation | **Composable** | Both block silent drift |
| Pre-merge proof | `review-code` + `ship` scripts | Tests + checklist + optional inquiry | **Tension** | Sentinel ≠ `tied_verify` |
| Human gate density | Install + hook warn mode | Sponsor consequence ladder | **Align** intent |
| Parallelism | Worktrees per issue | Module validation before integration | **Composable** |
| Delivery automation | `ship` PR merge | Client host + `build-plan` / close-out | **Defer** (host) |
| Review independence | Multi-lens + peer-review skill | Depth-gated adversarial inquiry | **Composable** |
| Context hygiene | `trim` + review check | Harness operator discipline | **Composable** |
| Process learning | `retro` report | LEAP + feedback store | **Composable** |
| Install provenance | `hm-lock` | `tied-bundle` refresh | **Gap** per client skill copy |
| Skill portability | SKILL.md multi-harness | Bundled prompt-type skills + install | **Align** pattern |
| Deterministic gate plane | Shell `bin/` in skills | `tied-cli`, MCP JSON tools | **Align** |
| Team standardization | Marketing “scale” row | Methodology inheritance via install | **Defer** org model |
| Effectiveness proof | humanmaxxing.ai receipts | Evaluation charter enrollment | **Gap** / **not_measured** |
| Feedback egress | `hm-feedback.sh` approved bytes | `tied_feedback_*` pipelines | **Composable** |

---

## Authority boundary

```mermaid
flowchart TB
  subgraph hmHarness [HumanMaxxing harness external]
    onboard[Interview install ledger]
    rplan[review-plan]
    rcode[review-code sentinels]
    ship[ship shell gates E2E]
    hooks[Claude Code hooks]
    retro[retro read-only]
  end
  subgraph tiedHarness [TIED harness adjacent]
    skills[Bundled prompt-type skills]
    plan[refine-plan build-plan close-out]
    obs[tied_feedback_capture_observation]
  end
  subgraph tiedCore [TIED platform adjacent core]
    yaml[Project REQ ARCH IMPL YAML]
    gates[tied_checklist_gate_validate]
    verify[tied_verify pseudocode_validate]
    consistency[tied_validate_consistency]
    sponsor[Sponsor consequence ladder]
  end
  onboard --> rplan --> rcode --> ship
  hooks --> ship
  retro -.->|suggestions only| rplan
  ship -.->|compose ideas only| tiedHarness
  tiedHarness --> tiedCore
  ship -.x|not implement-complete| gates
  rcode -.x|not YAML truth| yaml
```

**HumanMaxxing ship green** sits on the **product-repo harness plane**. TIED **token graph**, **MCP writes**, and **checklist gates** remain authoritative for methodology implement-complete in TIED clients.

---

## Anti-patterns

| Vendor lesson | TIED risk | Remedy |
| --- | --- | --- |
| **Ship sentinel** = methodology complete | Missing REQ/tests/LEAP | Label proof class; run checklist close-out |
| Pasting HumanMaxxing README into `docs/` | Vendor body in repo | Wave 1 stub + TL;DR only |
| `CLAUDE.template.md` overwrites TIED loader | Methodology drift | **Compose**; keep [AGENTS.md](../../AGENTS.md) canonical |
| Hook **warn mode** left on forever | False sense of protection | Sponsor choice to enforce hooks |
| **receipts** site metrics as TIED proof | Q1/Q4 overclaim | **`not_measured`**; charter arms |
| Installing skills inside git without exclude | Harness pollution | working-artifact / exclude guidance |
| `ship` merge without `tied_config_get_base_path` session | Wrong YAML tree in same session | Separate MCP plane docs |
| Comparison prose mints REQ | Unauthorized behavior change | **`add-feature`** only |
| Skipping `review-plan` on TIED REQ tracks | Pre_implementation bypass | Pseudo-code + gates |

---

## Compose-don’t-replace table

| Tune with HumanMaxxing-inspired practice | Keep TIED authority |
| --- | --- |
| Human-gated skill install in **client** repos | `tied-project/` YAML via MCP only with base-path check |
| Require **review-code** sentinels before client **ship** | **`tied_checklist_gate_validate`** on REQ work |
| Pair `worktree` skills with feature branches | IMPL pseudo-code + TDD order |
| Use `retro` output as Kaizen **observations** | LEAP / REQ promotion paths |
| Document `hm-lock` pattern for client skill copies | Methodology **`tied-install`** bundle version |
| Adopt hook **protected-file** lists for sensitive paths | Sponsor **costly choice** on path lists |

---

## Bounded operator recommendations (Recommendation-only)

1. **Label proof class** — Distinguish HumanMaxxing **ship gate pass** from TIED **gate receipts** and **`tied_verify`** when verification-gated.
2. **Client-only install** — Treat HumanMaxxing as a **product-repo harness pack**, not a `tied-install.sh` default; keep methodology under `tied-bundle/`.
3. **Plan authority** — Use `review-plan` / HumanMaxxing templates alongside TIED **PLAN.md** and CITDP; do not replace REQ/ARCH/IMPL.
4. **Sentinel literacy** — If adopting review sentinels, document that they do not satisfy **pre_implementation** or pseudo-code validation alone.
5. **Hooks** — Escalate from warn to enforce only via sponsor decision; hooks are **Defer** to client repo config.
6. **Read siblings** — [Persante × TIED](persante-sdd-skills-vs-tied-agent-management.md) for wiki SDD; [Google Agent Skills × TIED](google-agent-skills-vs-tied-agent-management.md) for catalog CI; [Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md) for seam vocabulary.
7. **Capture method** — Off-repo read; [receipt](../../tied-project/working/DOC-HUMANMAXXING-COMPARISON/evidence/url-fetch-receipt.md) themes only.

---

## Phased recommendations (doc-first)

| Phase | Action | Status |
| --- | --- | --- |
| **0** | Wave 1 stub + this analysis + git allowlist + DOC working folder | **Done** (2026-11-19) |
| **1** | Client devops appendix cross-link: optional HumanMaxxing ship compose | **Defer** |
| **2** | Methodology composition matrix §2 row: shell ship gates vs checklist | **Defer** |
| **3** | Skill: “compose HumanMaxxing in client repo” operator note | **Defer** (`non-tied-plan`) |
| **4** | Pilot: `review-code` sentinel + TIED close-out in one client | **Defer** (sponsor-owned) |
| **5** | Bundle HumanMaxxing into `tied-install.sh` | **Explicit non-adoption** |

### Wave 3 handoff (no YAML from this skill)

| Initiative | Change class | Promotion path |
| --- | --- | --- |
| Sponsor review + ship proof literacy in QA vocab | doc-only | vocab RECORD / bundle doc |
| HumanMaxxing install in application monorepo | harness integration | **`add-feature`** in **client** repo |
| Default methodology ship skill | — | **Non-adoption** (below) |

---

## Explicit non-adoptions

- HumanMaxxing **receipts** or site metrics as **TIED methodology effectiveness** proof
- **`ship` shell green** replacing **`tied_checklist_gate_validate`** or **`tied_validate_consistency`**
- Replacing REQ/ARCH/IMPL with plan templates or review sentinels alone
- Mandatory HumanMaxxing install in methodology **`tied-install.sh`**
- Minting `[REQ-*]` / `[ARCH-*]` / `[IMPL-*]` from this comparison prose
- Pasting HumanMaxxing README, skill bodies, or hook scripts into stdd repository paths
- Treating **peer-review** skill verdicts as adversarial inquiry **integrated** activation evidence
- Conflating Claude Code hook packs with TIED MCP gate authority

---

## Proof boundary

| Claim type | Boundary |
| --- | --- |
| Repo layout, skill names, hook pack | **target-repo-observed** (2026-11-19 API read) |
| humanmaxxing.ai receipts / team scale | **HumanMaxxing-reported**; **`not_measured`** in stdd |
| TIED surfaces cited | **TIED-existing** at authoring time |
| Compose recommendations | **Recommendation-only** |
| This document | Outreach **reference only**; no REQ/ARCH/IMPL minted in body |
| Wave 3 behavior | Scoped checklist + tests via normal TIED workflows |
| **`tied_validate_consistency`** | Skipped — no project YAML changed this pass |

---

## Related documents

- [humanmaxxing-agent-framework.md](humanmaxxing-agent-framework.md) — Wave 1 capture
- [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- [persante-sdd-skills-vs-tied-agent-management.md](persante-sdd-skills-vs-tied-agent-management.md) — Product-repo SDD skills
- [google-agent-skills-vs-tied-agent-management.md](google-agent-skills-vs-tied-agent-management.md) — Catalog CI discipline
- [claude-code-team-code-review-vs-tied.md](claude-code-team-code-review-vs-tied.md) — Org review layers
- [DOC-HUMANMAXXING-COMPARISON/PLAN-refine-pass1.md](../../tied-project/working/DOC-HUMANMAXXING-COMPARISON/PLAN-refine-pass1.md) — Working plan

---

## Wave 1+2 exit record (default depth)

**Recorded depth:** `depth_tier: minimal`, `gate_policy: advisory`, `profile_depth: not_measured`, CITDP **skipped** — non-executable documentation.

### Wave 1

- [x] Capture metadata + TL;DR + Notes for stdd readers
- [x] Vendor claims labeled **HumanMaxxing-reported** / **target-repo-observed**
- [x] Sibling analysis link in metadata
- [x] Git allowlist pending (this pass)

### Wave 2

- [x] Required template sections 1–14 present
- [x] No REQ/ARCH/IMPL tokens minted in body
- [x] TIED effectiveness **`not_measured`**
- [x] Matrix §2 row **not** added
- [x] Wave 3 **Defer** unless sponsor **`add-feature`** in client