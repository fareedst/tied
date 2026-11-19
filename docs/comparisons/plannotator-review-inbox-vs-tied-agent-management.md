# Plannotator (review & Inbox) × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map **Plannotator**’s **local review UI**, **plan-hook approve/deny loop**, **diff/PR annotation**, **multi-agent Inbox**, and **harness plugin/MCP integration** to TIED as implemented in this repository—with emphasis on **sponsor agency** and **human-in-the-loop harness tuning**—not Plannotator product adoption or treating review UX as TIED implement-complete proof. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [backnotprop/plannotator](https://github.com/backnotprop/plannotator) (**Plannotator-reported** for product behavior themes) |
| **Article capture (sibling)** | [plannotator-review-inbox.md](plannotator-review-inbox.md) — metadata + TL;DR only; **full README off-repo** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-18** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Executable follow-up** | Wave 3 Phase 1 **Implemented** — [REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3](../../tied-project/requirements/REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3.yaml); compose [plannotator-sponsor-review-plane-compose.md](../../tied-bundle/docs/plannotator-sponsor-review-plane-compose.md) |
| **Distinct from** | [Traefik harness/platform × TIED](traefik-harness-platform-vs-tied-agent-management.md); [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md); [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md); [LangChain goal × TIED](langchain-goal-engineering-vs-tied-agent-management.md); [Farley executable spec × TIED](dave-farley-spec-must-be-executable-vs-tied-agent-management.md); [Claude team review × TIED](claude-code-team-code-review-vs-tied.md) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [fresh-client-prompt-activation-map.md](../../tied-bundle/docs/fresh-client-prompt-activation-map.md), [harness-trace-observation-loop.md](../../tied-bundle/docs/harness-trace-observation-loop.md), [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md) |

---

## Executive summary

**Plannotator-reported** positioning centers a **local, browser-first review layer** between sponsors and coding agents: when an agent proposes a **plan**, finishes work, or leaves a **question**, Plannotator opens an annotation surface; structured feedback returns to the agent as the next turn or message. The same product family covers **code review** (local diff and remote PR/MR URLs), **markdown/HTML annotation**, an **Inbox** that aggregates multi-agent threads without blocking sessions, and **installer-driven hooks** across many harnesses (Claude Code, Codex, Copilot CLI, Gemini, OpenCode, Pi, and others). Optional **MCP** exposes the Inbox to agents outside the plugin set.

TIED’s center of gravity is **durable intent and proof for methodology-driven implementation**: RESOLVE/RECORD vocabulary, CITDP, REQ→ARCH→IMPL with **essence_pseudocode**, checklist **pre_implementation** gates, MCP-first **`tied-project/`** YAML, **`tied_validate_consistency`**, **`tied_verify`** when enrolled, LEAP, and the sponsor **consequence ladder** for **costly choices**. In this repository, **Cursor/IDE plan mode**, **`refine-plan`**, **`tied_sponsor_questions`**, handoff skills, and sponsor review of linked **PLAN.md** files behave like **harness-adjacent human gates**; checklist gates and YAML truth behave like **platform-adjacent authority** (see [Traefik comparison](traefik-harness-platform-vs-tied-agent-management.md)).

**Compose-don’t-replace:** Use Plannotator (or similar) to improve **readability** and **annotation ergonomics** for plans, diffs, and inbox questions while agents work. Keep **REQ graph authority**, **`tied_checklist_gate_validate`**, **MCP base path**, **token traceability**, and implement-complete proof on the TIED/checklist plane. **Browser approve** is not **`tied_verify`**.

| Center of gravity | Plannotator (**Plannotator-reported**) | TIED (stdd) |
| --- | --- | --- |
| Primary artifact | Annotated plan/diff in review UI | REQ/ARCH/IMPL YAML + pseudo-code + tests |
| Human gate | Approve/deny + inline comments | Sponsor scope, checklist gates, costly-choice ladder |
| Multi-agent loop | Inbox threads, MCP | Task subagents, agentstream, working folders |
| Integration | Hooks, plugins, slash commands | Skills, rules, prompt-type router, TIED MCP |
| Durable record | Local archive, Obsidian/Notion export | Project YAML, gate receipts, git commits |
| Plan diff UX | Visual plan revision diff | LEAP + git diff on TIED artifacts |
| Effectiveness | Product UX (**Plannotator-reported**) | **`not_measured`** unless evaluation cohort |

---

## Source summary (Plannotator claims only)

From sibling [stub](plannotator-review-inbox.md) and [url-fetch receipt](../../tied-project/working/DOC-PLANNOTATOR-REVIEW-INBOX-COMPARISON/evidence/url-fetch-receipt.md) (**Plannotator-reported** / **target-repo-observed**; read README for wording).

- **Review workspace:** Annotate plans, specs, messages, HTML; review code; one-click feedback to agent (**Plannotator-reported**).
- **Plan hook flow:** Agent exits plan mode → hook → local server → browser → approve or structured deny (**target-repo-observed** diagram themes).
- **Non-blocking Claude mod:** Newer Claude flows end turn before decision; reply arrives as later message (**Plannotator-reported** `PLANNOTATOR_CLAUDE_MOD` themes).
- **Code review:** Git diff, PR URLs, GitButler/Jujutsu/Perforce; **guided review** chapters (**Plannotator-reported**).
- **Inbox:** `plannotator inbox`; plugins for Claude/Pi/OpenCode; MCP for other agents (**Plannotator-reported**).
- **Annotate commands:** Files, folders, URLs, last agent message; HTML live-site proxy (**Plannotator-reported**).
- **Install:** `curl` installer; per-agent table; `--minimal` binary-only (**Plannotator-reported**).
- **Sharing:** Encrypted upload option, expiry, `PLANNOTATOR_SHARE=disabled` (**Plannotator-reported**).
- **IDE / notes:** VS Code extension; Obsidian/Bear/Notion integrations (**Plannotator-reported**).
- **Contributor map:** Project `AGENTS.md` points to `docs/agent-guides/` with UX and test sandbox rules (**target-repo-observed** paraphrase).

No README tables, hook JSON, or agent-guide bodies are reproduced in-repo.

---

## Relationship to sibling comparisons

| Sibling | What it owns | This document owns |
| --- | --- | --- |
| [Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md) | Three-layer **seam** (harness vs platform) | **Human review surface** sitting on harness hooks |
| [Cursor × TIED](cursor-harness-engineering-vs-tied-agent-management.md) | Fleet metrics, Keep Rate, tool reliability | **Sponsor markup UX** for plans/diffs, not telemetry |
| [Persante × TIED](persante-sdd-skills-vs-tied-agent-management.md) | SDD skill bundles in agent context | **Interactive** plan/spec review product |
| [LangChain goal × TIED](langchain-goal-engineering-vs-tied-agent-management.md) | Goal state in harness | **Approve/deny** on plan artifacts |
| [Farley × TIED](dave-farley-spec-must-be-executable-vs-tied-agent-management.md) | Executable tests as living spec | **Pre-implementation human read** of plans |
| [Claude team review × TIED](claude-code-team-code-review-vs-tied.md) | Multi-reviewer PR patterns in Claude | **Cross-harness** review + Inbox product |
| [Tornhill × TIED](adamtornhill-ai-first-workflows-strategic-weapon-vs-tied-agent-management.md) | Codebase-centric AI workflow | **Review inbox** as operator tool |

Methodology composition matrix **§2 new row**: **Defer** (sponsor).

---

## Harness lessons → TIED agent management

### Plan review and sponsor agency

| Plannotator pattern | TIED surface | Notes |
| --- | --- | --- |
| Hook on `ExitPlanMode` | IDE plan mode; **`refine-plan`**; linked `PLAN.md` | **Composable** — different interception point |
| Approve / deny with annotations | Sponsor **reversible choice** / scope edits | **Align** intent ([sponsor-agent](../../tied-project/vocab/sponsor-agent-relationship.md)) |
| Plan diff on revision | LEAP when IMPL/REQ drift; git history on plans | **Align** literacy |
| Non-blocking decision delivery | Async sponsor review without freezing harness | **Composable** with Inbox narrative |

### Code review and pre-merge human read

| Plannotator pattern | TIED surface | Notes |
| --- | --- | --- |
| Local diff review before agent continues | **`traceable-commit`**; sponsor review of diff | **Align** |
| Remote PR/MR URL review | **`gh pr`** workflows; **`autopilot`** skill (defer product path) | **Defer** client |
| Guided review chapters | Task subagent summarizes diff scope | **Composable** pattern |
| “LGTM” approve string | Not TIED gate token | **Tension** — informal vs **`tied_checklist_gate_validate`** |

### Inbox and multi-agent coordination

| Plannotator pattern | TIED surface | Notes |
| --- | --- | --- |
| Multi-agent question queue | **`tied_sponsor_questions`**; working folders | **Composable** |
| MCP `inbox` for agents | TIED YAML MCP (**different plane**) | **Tension** — two MCP namespaces |
| Linked machines sync (**AGENTS.md** rule) | Multi-machine ops outside TIED core | **Gap** in TIED |
| Personal assistants + coding agents | Prompt-type router; separate threads | **Defer** harness mix |

### Annotation, sharing, and knowledge export

| Plannotator pattern | TIED surface | Notes |
| --- | --- | --- |
| Annotate markdown plans | CITDP `PLAN.md`, comparison stubs | **Composable** |
| Obsidian/Bear/Notion export | Client note-taking; not TIED core | **Defer** |
| Encrypted share links | Working artifact placement policy | **Tension** — sponsor data handling |
| HTML / live localhost annotate | E2E and UI review in client repos | **Defer** client |

### Installer, hooks, and contributor AGENTS.md

| Plannotator pattern | TIED surface | Notes |
| --- | --- | --- |
| One installer, many harnesses | **`tied-install.sh`** for methodology only | **Explicit non-adoption** |
| Per-agent hook tables | `.cursor/mcp.json`, skills under `.cursor/` | **Composable** literacy |
| Vendor `AGENTS.md` map to guides | Canonical repo **AGENTS.md** → methodology | **Tension** — loader precedence |
| Test rules (no real `~/.plannotator`) | Module validation, sandbox tests | **Align** discipline metaphor |

---

## Touchpoint 1 — RESOLVE

| Plannotator term | TIED preferred term / surface | Disposition |
| --- | --- | --- |
| **Plan review** | **`refine-plan`**, CITDP plan, sponsor approve scope | **Composable** |
| **Approve / deny** | Sponsor decision; checklist pre-gates | **Align** |
| **Inbox** | Sponsor questions queue; async handoff | **Composable** |
| **Annotate** | Inline review comments; **`tied_feedback_capture_observation`** | **Composable** |
| **Guided review** | Scoped Task / subagent chaptering | **Composable** |
| **Hook** | Harness integration; not MCP YAML writes | **Tension** |
| **LGTM** | Gate receipts; **`tied_verify`** | **Gap** — informal label |
| **Plugin marketplace** | Cursor skills/MCP config | **Defer** product |

### Disposition key

| Disposition | Meaning |
| --- | --- |
| **Align** | TIED already encodes similar **sponsor gate** intent. |
| **Composable** | Optional client harness UX without equivalence. |
| **Tension** | Overlap risks confusing review pass with methodology proof. |
| **Gap** | Plannotator product features outside TIED core. |
| **Defer** | Client installs Plannotator; REQ via **`add-feature`**. |

### Claim labeling

- Plannotator claims: **Plannotator-reported** / **target-repo-observed**
- TIED behavior cited: **TIED-existing**
- Suggestions below: **Recommendation-only**
- Unscoped experiments: **`not_measured`**

---

## Primary capability matrix

| Concern | Plannotator COG | TIED COG | Disposition | Rationale |
| --- | --- | --- | --- | --- |
| Human plan gate | Browser approve/deny on hook | Sponsor + **`refine-plan`** + checklist | **Composable** |
| Structured feedback to agent | Annotation payload to session | Chat + PLAN edits + LEAP | **Align** outcome |
| Code review UX | Diff viewer + comments | Git + sponsor review; tests | **Composable** |
| Multi-agent inbox | Local aggregation UI | Working folders; Task delegation | **Gap** / **Composable** |
| REQ traceability | — | REQ→ARCH→IMPL tokens | **Gap** in Plannotator |
| Implement-complete proof | UX approve | **`tied_checklist_gate_validate`**, tests | **Tension** |
| MCP integration | Inbox MCP | TIED YAML MCP | **Composable** separate planes |
| Plan artifact storage | Local archive + note exports | `tied-project/` YAML + git | **Tension** |
| Non-blocking review | Inbox / Claude mod | Sponsor async in long sessions | **Composable** |
| Cross-harness install | Installer matrix | **`tied-install.sh`** methodology | **Defer** |
| Sharing / encryption | Product share links | Sponsor **costly choice** on data egress | **Tension** |
| Guided diff chapters | Built-in AI sort | Subagent Task pattern | **Composable** |
| Contributor agent rules | `AGENTS.md` + guides | Methodology **AGENTS.md** | **Composable** |
| Effectiveness proof | Product UX | Evaluation charter | **not_measured** |

---

## Authority boundary

```mermaid
flowchart TB
  subgraph plannotatorPlane [Plannotator local review Plannotator-reported]
    hook[Harness hooks ExitPlanMode etc]
    server[Local Bun review server]
    browser[Browser / VS Code webview]
    inbox[Inbox + MCP inbox]
  end
  subgraph harnessAdj [TIED harness adjacent]
    planMode[IDE plan mode refine-plan]
    skills[Skills handoff sponsor questions]
    feedback[tied_feedback_capture_observation]
  end
  subgraph tiedCore [TIED platform adjacent core]
    yamlMcp[TIED YAML MCP tied-project]
    gates[checklist gates tied_verify]
    pseudo[IMPL essence_pseudocode]
    tests[Unit composition E2E TDD]
    sponsor[sponsor consequence ladder]
  end
  operator[Sponsor reviewer agent]
  operator --> browser
  operator --> inbox
  hook --> server --> browser
  operator --> planMode
  operator --> skills
  operator --> feedback
  planMode -.-> hook
  browser -.->|feedback not YAML truth| planMode
  operator --> yamlMcp
  yamlMcp --> gates
  gates --> tests
  pseudo --> tests
  tests --> sponsor
```

**Plannotator approve** sits on the **harness-adjacent human review plane**. TIED **REQ graph truth**, **MCP writes**, and **checklist gates** remain authoritative for methodology implement-complete in this repository.

---

## Anti-patterns (Plannotator lessons → TIED risk)

| Risk | Symptom | TIED-oriented remedy |
| --- | --- | --- |
| UI approve = ship | LGTM in browser, no REQ/tests | Keep **TDD + gates**; label proof class |
| Review without tokens | Annotated plan only, no YAML | LEAP + MCP when scope locks |
| Inbox replaces sponsor ladder | Queue triage without costly-choice call | [sponsor-agent-relationship](../../tied-project/vocab/sponsor-agent-relationship.md) |
| Hook MCP confused with TIED MCP | Wrong writes under bad base path | **`tied_config_get_base_path`** |
| Pasting vendor README into repo | Full plannotator README in `docs/` | Wave 1 stub + TL;DR only |
| Plannotator waives checklist | “Reviewed in browser” skips gates | **`tied_checklist_gate_validate`** |
| Share links leak scope | Encrypted share of full plans | Sponsor **costly choice** on egress |
| Comparison mints REQ | Tokens in markdown | **`add-feature`** only |
| Vendor AGENTS.md replaces TIED loader | Plannotator stanza over methodology | **Compose**; keep TIED **AGENTS.md** |
| Inbox metrics as TIED proof | UX satisfaction → effectiveness | **`not_measured`** |

---

## Compose-don’t-replace table

| Tune with Plannotator-inspired practice | Keep TIED authority |
| --- | --- |
| Hook plan review in client harness for readability | **`refine-plan`** + CITDP still owns scope narrative |
| Use Inbox for multi-agent sponsor questions | **`tied_sponsor_questions`** + YAML when decision locks |
| Annotate linked `PLAN.md` before **build-plan** | Checklist **pre_implementation** unchanged |
| Export approved plans to Obsidian for sponsor notes | **`tied-project/`** remains canonical for tokens |
| Guided review chapters via Task subagent | Token graph + tests for implement-complete |
| Document Plannotator in client README | Root methodology **AGENTS.md** + MCP path |

---

## Bounded operator recommendations (Recommendation-only)

1. **Label proof class** — Distinguish **Plannotator-reported** “approved in UI” from **TIED-existing** gate receipts and test GREEN.
2. **Pair hook review with PLAN linkage** — When using plan hooks, keep TIED working **`PLAN.md`** and comparison stubs cross-linked; do not let browser-only state drift from git.
3. **Do not waive gates** — Plannotator deny/approve does not replace **`tied_checklist_gate_validate`** or **`tied_validate_consistency`**.
4. **Separate MCP planes** — Configure Plannotator Inbox MCP and TIED YAML MCP with explicit operator docs; verify **`tied_config_get_base_path`** before any project YAML write in the same session.
5. **Read siblings** — [Cursor × TIED](cursor-harness-engineering-vs-tied-agent-management.md) for harness ops; [Persante × TIED](persante-sdd-skills-vs-tied-agent-management.md) for SDD skills; [Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md) for seam vocabulary.
6. **Capture method** — Repo read-only; store [receipt](../../tied-project/working/DOC-PLANNOTATOR-REVIEW-INBOX-COMPARISON/evidence/url-fetch-receipt.md) themes only.

---

## Phased recommendations (doc-first)

| Phase | Action | Status |
| --- | --- | --- |
| **0** | Wave 1 stub + this analysis + git allowlist + DOC working folder | **Done** (2026-11-18) |
| **1** | Sponsor review plane compose + [harness-platform-taxonomy](../../tied-project/vocab/harness-platform-taxonomy.md) cross-link | **Implemented** ([REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3](../../tied-project/requirements/REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3.yaml)) |
| **2** | [methodology-composition-matrix.md](methodology-composition-matrix.md) row: plan-review inbox vs TIED sponsor plane | **Defer** |
| **3** | Client REQ: Plannotator hook + `tied_sponsor_questions` bridge | **OutOfScope** unless **`add-feature`** in client |
| **4** | Pilot: Plannotator on **`refine-plan`** linked plans only | **Defer** |

### Wave 3 handoff (no YAML from this skill)

| Initiative | Change class | Promotion path |
| --- | --- | --- |
| Sponsor review plane literacy in vocab | doc-only | `non-tied-plan` / vocab RECORD |
| Plannotator install in client monorepo | harness integration | **`add-feature`** in **client** repo |
| Bundle Plannotator into **`tied-install.sh`** | — | **Explicit non-adoption** (below) |

---

## Explicit non-adoptions

- Plannotator UX or star counts as **TIED effectiveness** proof
- Browser **approve** as substitute for **`tied_verify`** or checklist implement-complete
- Replacing **REQ/ARCH/IMPL** traceability with annotated plans only
- Mandatory Plannotator install in methodology **`tied-install.sh`**
- Minting `[REQ-*]` / `[ARCH-*]` / `[IMPL-*]` from this comparison prose
- Pasting plannotator README or `docs/agent-guides/` bodies into repository paths
- Treating Inbox throughput as **`tied_checklist_gate_validate`** evidence
- Conflating Plannotator share encryption with TIED evidence provenance defaults

---

## Proof boundary

- Plannotator claims are **Plannotator-reported**; review UX quality **`not_measured`** in stdd.
- TIED surfaces cited describe **TIED-existing** behavior at authoring time; composability does not ship Plannotator in stdd.
- Wave 3 behavior changes require normal TIED workflows (**add-feature**, **build-plan**, LEAP, tests)—not comparison markdown alone.
- Full README copy is **not** stored in-repo; analysis from off-repo read (receipt in working folder). No Plannotator runtime experiments (**`static_only`**).
- **`tied_validate_consistency`** skipped for this pass — **no project YAML changed**.

---

## Related documents

- [Article capture (sibling)](plannotator-review-inbox.md)
- [External three-wave comparison template](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- [Working plan](../../tied-project/working/DOC-PLANNOTATOR-REVIEW-INBOX-COMPARISON/PLAN-refine-pass1.md)
- [URL fetch receipt (themes only)](../../tied-project/working/DOC-PLANNOTATOR-REVIEW-INBOX-COMPARISON/evidence/url-fetch-receipt.md)
- [Traefik harness/platform × TIED (sibling)](traefik-harness-platform-vs-tied-agent-management.md)
- [Cursor harness × TIED (sibling)](cursor-harness-engineering-vs-tied-agent-management.md)
- [Persante SDD × TIED (sibling)](persante-sdd-skills-vs-tied-agent-management.md)
- [Claude team review × TIED (sibling)](claude-code-team-code-review-vs-tied.md)
- [Agent req implementation checklist](../../tied-bundle/docs/agent-req-implementation-checklist.md)