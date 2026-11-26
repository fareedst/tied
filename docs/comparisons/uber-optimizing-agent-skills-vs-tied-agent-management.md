# Uber optimizing agent skills × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map Uber's **optimizing agent skills at marketplace scale** (progressive disclosure, spec-first authoring, trajectory evals, ablation, cost levers, papercut reporting) to TIED as implemented in this repository—with emphasis on **skill authoring and evaluation discipline** vs **platform-adjacent** proof; not adopting Uber's internal platforms as TIED core. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [Uber Engineering Blog](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/) (2026-11-23) |
| **Article capture (sibling)** | [uber-optimizing-agent-skills.md](uber-optimizing-agent-skills.md) — read-only; **reference only** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-26** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Record depth** | **`depth_tier: minimal`**, `gate_policy: outreach_doc_only`, evidence-chain `profile_depth: not_measured` |
| **Executable follow-up** | Wave 3 **Defer** unless sponsor scopes **add-feature** (error-recovery sections, golden eval cases for bundled skills) |
| **Distinct from** | [Google Agent Skills × TIED](google-agent-skills-vs-tied-agent-management.md) (release gates, semver, eval suites); [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md) (wiki spec skills); [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md) (harness telemetry) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [external-service-comparison SKILL](../../tools/bundled-prompt-type-skills/external-service-comparison/SKILL.md), [bundled prompt-type skills README](../../tools/bundled-prompt-type-skills/README.md) |

---

## Executive summary

Uber's article is an operator report on running a very large skills marketplace. Its center of gravity is **keeping skills good under change**: a short always-loaded description, a body kept small, a spec that generates the skill, eval suites that grade trajectories as well as outcomes, ablation to prove a skill helps, and a feedback loop that turns agent friction into fixes. Uber's figures are **Uber-reported**.

TIED's center of gravity is **tokenized intent and executable proof**: REQ→ARCH→IMPL, checklist gates, `tied_verify`, and evaluation charters that keep defect and cost claims in separate arms. The bundled prompt-type skills are explicit-only, document-producing workflows. They have procedure, forbidden lists, and a sibling-file layout, but no per-step verification table, no error-recovery table, and no golden or trajectory eval set.

**Compose-don't-replace:** Borrow the **authoring and evaluation discipline** (per-step checks, error recovery, golden cases, ablation-style comparison) for `tools/bundled-prompt-type-skills/`. Keep **gate authority**, **MCP project YAML writes**, and **methodology promotion** on the TIED checklist and sponsor plane. Do not import Uber's cost attribution or platform stack as TIED proof.

| Center of gravity | Uber agent skills (article) | TIED (this repo) |
| --- | --- | --- |
| Primary artifact | Skill directory plus a generated `SKILL.md` from a spec | Explicit prompt-type `SKILL.md` plus REQ/ARCH/IMPL YAML |
| Change unit | Skill edit, recompiled when a model changes | Behavior-changing REQ; doc-only skill edit otherwise |
| Quality signal (vendor) | Golden, real-prompt trajectory, and author-judged evals; ablation | Tests, checklist receipts, `tied_verify`, evaluation charters |
| Efficiency signal (vendor) | Cost per invocation from telemetry | `not_measured` unless an experiment exists |
| Friction loop | Papercut skill → triage → fix | `tied_feedback_capture_observation` and feedback tools (existing) |
| Human authority | Peer approval and platform review | Sponsor consequence ladder |

---

## Source summary (Uber claims only)

Synthesizes [Wave 1 capture](uber-optimizing-agent-skills.md). Metrics are **Uber-reported** unless **target-repo-observed** in this repository.

- Scale: 5,000+ skills and over one million invocations a month, growing from one skill in October 2025 (**Uber-reported**).
- Skills load in three stages: description always, body on run, scripts and references on demand (**Uber-reported**).
- Spec-first: a `spec.md` records goal, outputs, required and forbidden actions, and target agents; `SKILL.md` and test prompts are generated and recompiled per model change (**Uber-reported**).
- Lint rules: numbered steps with one objective each, a concrete command with a result check before the next step, and an error-recovery table (**Uber-reported**).
- Eval mix: about 5% golden, 80% real prompts graded on trajectory, 15% author-judged; 70–90% pass rates described as more useful than 100% (**Uber-reported**).
- Ablation: whole-skill with and without, blind judge, plus subset and word-level removal; a warehouse-query example reports fewer tool calls, fewer tool errors, and faster completion with the skill (**Uber-reported**).
- Cost levers: deterministic steps in scripts, cheaper worker subagents with bounded summaries, script output injected at load time, and polling moved out of the main session; reported reductions of 46% and 32% on two skills (**Uber-reported**).
- Code mode: preloaded tool definitions were a large fixed token cost; utility scripts replace them for high-volume flows; `.mcp.json` is blocked in skills and plugins (**Uber-reported**).
- Papercut skill: agents file structured friction reports; triage, root-cause, fix, and regression-check follow (**Uber-reported**).

---

## Relationship to sibling comparisons

- **Google Agent Skills** owns release gates, semver, and an AI reviewer skill. This document does not repeat them; it covers runtime trajectory, ablation, and cost lessons.
- **Persante SDD** owns wiki spec skills. This document covers structure and eval mix for explicit-only workflows.
- **Cursor harness** owns harness telemetry narratives. This document covers per-invocation cost attribution and friction reports as a skill-level practice.

---

## Harness lessons → TIED agent management

### Skill structure and disclosure

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Short always-loaded description used for applicability | `SKILL.md` frontmatter `description` in `tools/bundled-prompt-type-skills/*` | Current descriptions are trigger-only; they do not name the output. **Gap** for output clarity. |
| Body under about 500 lines | Bundled skill bodies | `external-service-comparison` body is about 67 lines; length is well within the bound. **Align**. |
| Scripts and references loaded on demand | `reference.md` and `examples.md` beside `SKILL.md` | Already used. **Align**. |

### Authoring discipline

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Spec first, generated skill | REQ/ARCH/IMPL YAML for enforced behavior | TIED is spec-first at project level. Skill files are hand-authored. **Composable**; **Defer** for skills. |
| Numbered steps, one objective each, soft-verify each | External-service-comparison procedure (steps 1–10) | Only step 9 has an explicit verification check. **Gap**. |
| Error-recovery table with concrete fixes | None in bundled skills | Uber states "try again" does not count as recovery. **Gap**. |

### Evaluation

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Golden cases with fixed input and expected output | `examples.md` worked pairs (URL → Wave 1 → Wave 2) | Could seed golden cases. **Gap** as eval; **Defer**. |
| Trajectory grading (tools used, order, recovery) | Checklist gates and `tied_verify` grade outcomes and receipts | Trajectory of the agent is not graded. **Gap**; **Defer**. |
| Ablation with and without skill | Evaluation charter separate arms for defect and cost claims | Pattern exists for methodology claims, not for bundled skills. **Tension**; **Defer**. |
| Pass rate 70–90% over 100% | Not applicable as a rule | Uber's point is about eval sensitivity. **Recommendation-only** to consider. |
| LLM judge anchored to human labels | Sponsor review and checklist receipts | **Align** in principle; not applied to skill outputs. |

### Efficiency and cost

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Deterministic steps in scripts | TIED MCP tools and `tied-cli.sh` | **Composable**. |
| Cost per invocation from session snapshots | None for bundled skills | **Not_measured**. |
| Move polling out of main session | Not applicable to explicit-only document skills | **Defer**. |
| Large MCP tool definitions inflate every turn | Repo-root `.mcp.json` for TIED | Uber blocks `.mcp.json` in skills. **Tension**; no change proposed here. |

### Friction feedback

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Papercut report per friction event | `tied_feedback_capture_observation`, feedback add/review tools | **Composable** with existing tooling. |
| Triage and regression check after fix | Feedback review bridge; checklist gates | **Align** in principle. |

---

## Touchpoint 1 — RESOLVE

| Term | Disposition | Notes |
| --- | --- | --- |
| Progressive disclosure | Reuse | Already a common term in bundled skills. |
| Trajectory eval | Candidate vocabulary | Not yet defined in TIED vocab; add only if Wave 3 scopes it. |
| Error-recovery table | Candidate vocabulary | Same. |
| Cost per invocation | Defer | Uber-reported method; no TIED measurement exists. |

**Claim labels used:** `Uber-reported`, `TIED-existing`, `Recommendation-only`, `Defer`, `not_measured`.

---

## Primary capability matrix

| Concern | TIED current | Disposition | Rationale |
| --- | --- | --- | --- |
| Skill applicability via description | Trigger-only description | **Tension** | Works; output not named. |
| Body size discipline | About 67 lines | **Align** | Within Uber's guidance. |
| Reference files on demand | `reference.md`, `examples.md` | **Align** | Existing layout. |
| Per-step verification | Only step 9 | **Gap** | Uber lint rule. |
| Error-recovery table | Absent | **Gap** | Uber lint rule. |
| Spec-first generation | REQ/ARCH/IMPL for behavior | **Composable** | Project-level, not skill-level. |
| Golden eval cases | Worked examples, not graded | **Gap** | Could seed a small set. |
| Trajectory grading | Absent | **Gap** | Defer. |
| Ablation with and without | Charter arms for claims | **Tension** | Not applied to skills. |
| Cost per invocation | Absent | **Defer** | Not measured. |
| Friction reporting | Feedback tools | **Composable** | Existing. |
| Script-first deterministic steps | MCP and CLI | **Composable** | Existing. |
| Distribution tiers and peer approval | Bundle install and sponsor review | **Defer** | Not in scope for this repo. |

---

## Authority boundary

```mermaid
flowchart LR
  ext[External skill practice - Uber article]
  harness[Harness-adjacent skill files - SKILL.md and references]
  core[TIED core - REQ ARCH IMPL, gates, tied_verify, MCP YAML writes]
  ext -->|compose lessons only| harness
  harness -->|enforced behavior requires add-feature| core
```

---

## Anti-patterns

| Vendor lesson | TIED risk | Remedy |
| --- | --- | --- |
| Skills can break silently when models or harnesses change | Bundled skills have no regression check beyond e2e frontmatter and length bounds | Add a golden case per skill before changing procedure (Wave 3, if scoped) |
| 100% pass rate can mask eval weakness | Checklist "pass" could hide thin evidence | Keep receipts explicit; do not treat a clean gate as proof of skill quality |
| Dependence on author laptop paths and tools | Skills assume repo paths and local CLIs | Run skill steps from a clean checkout before claiming reuse |
| Polling in the main session dominates cost | Not observed in TIED skills | Not applicable now; revisit if long-running skills are added |
| Pasting vendor article into repository paths | Copying article prose into comparison docs or working evidence | Wave 1 stub only; themes-only receipts |
| Oversized MCP definitions inflate every turn | Repo-root `.mcp.json` loads TIED tools for every session | Keep the tool surface small; no change proposed here |

---

## Compose-don't-replace table

| Tune harness-adjacent surface | Keep TIED platform authority |
| --- | --- |
| Skill step checks and error-recovery tables | Checklist gates and `tied_checklist_gate_validate` |
| Golden cases for bundled skills | `tied_verify` and test receipts |
| Description clarity about output | MCP project YAML writes after `tied_config_get_base_path` |
| Friction reporting via existing feedback tools | Sponsor consequence ladder for costly choices |

---

## Bounded operator recommendations (Recommendation-only)

1. **Recommendation-only:** Add a short error-recovery table to `external-service-comparison/SKILL.md` covering blocked or paywalled sources, private repositories, ambiguous slugs, and missing `tied-project/` folders.
2. **Recommendation-only:** Add a one-line verification check to procedure steps 3, 6, and 8 (for example, folder and files exist; section count is 14; allowlist line present).
3. **Recommendation-only:** Seed three golden cases from `examples.md` (fixed input, expected Wave 1 file set, expected Wave 2 section count and claim labels) as a regression check, without running them in CI.
4. **Recommendation-only:** Name the output in each bundled skill description (for example, "produces a Wave 1 stub and Wave 2 analysis under docs/comparisons/").
5. **Recommendation-only:** Record ablation-style comparison (with and without the skill) only when a sponsor asks a skill-value question; do not add it to routine runs.

---

## Phased recommendations (doc-first)

| Phase | Scope | Status |
| --- | --- | --- |
| **0** | This document and the Wave 1 stub | **Done** with this bundle |
| **1** | Doc-only edits to bundled skill descriptions and procedure checks (recommendations 1, 2, 4) | **Defer** until sponsor scopes |
| **2** | Golden cases for bundled skills (recommendation 3) | **Defer**; `add-feature` if enforced |
| **3** | Trajectory grading or ablation for skills (recommendation 5) | **Defer**; open problem even for Uber |

---

## Explicit non-adoptions

- Uber's internal platforms: Minion background agents, AES managed sandboxes, and devpods as TIED infrastructure.
- Uber's code-mode gateway and the claim that code mode improves success rate and cost; not measured here.
- Uber's per-invocation cost attribution as a TIED metric.
- Uber's marketplace distribution tiers and the `aifx` installer.
- Uber's papercut dashboard as a TIED product; TIED already has feedback tools.

---

## Proof boundary

- All Uber percentages, call counts, and scale figures are **Uber-reported**.
- TIED effectiveness for bundled skills is **not_measured**.
- This document does not mint REQ, ARCH, or IMPL tokens. Any change to enforced behavior routes through **`add-feature`**.

---

## Related documents

- [Uber article capture](uber-optimizing-agent-skills.md)
- [Google Agent Skills × TIED](google-agent-skills-vs-tied-agent-management.md)
- [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md)
- [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md)
- [external-service-comparison skill](../../tools/bundled-prompt-type-skills/external-service-comparison/SKILL.md)
- [Bundled prompt-type skills README](../../tools/bundled-prompt-type-skills/README.md)
