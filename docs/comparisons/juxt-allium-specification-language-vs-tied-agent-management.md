# JUXT Allium × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map **JUXT Allium**’s **behavioural `.allium` specification**, harness skills (`/elicit` … `/weed`), and optional **`allium-cli`** structural verification to TIED as implemented in this repository—with emphasis on **executable behavioural intent** vs **REQ/ARCH/IMPL token proof**—not adopting Allium as TIED’s system of record. |
| **Audience** | Sponsors, harness authors, BDD/SDD practitioners, prompt-type operators, methodology owners |
| **Source URL** | [juxt/allium](https://github.com/juxt/allium) · [allium-lang.org](https://allium-lang.org/) (**Allium-reported** / **JUXT-reported** for product behavior) |
| **Article capture (sibling)** | [juxt-allium-specification-language.md](juxt-allium-specification-language.md) — metadata + TL;DR only; **full README off-repo** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-21** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Record depth** | **`depth_tier: minimal`**, `gate_policy: advisory`, evidence-chain `profile_depth: not_measured` |
| **Executable follow-up** | Wave 3 **Defer** unless sponsor scopes client doc compose for optional `.allium` beside product code or scoped **`add-feature`** |
| **Distinct from** | [Farley executable spec × TIED](dave-farley-spec-must-be-executable-vs-tied-agent-management.md); [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md); [Google EGM × TIED](google-egm-elephant-goldfish-vs-tied-agent-management.md); [AI-SDLC factory × TIED](ai-sdlc-atdd-software-factory-vs-tied.md); [Google Agent Skills × TIED](google-agent-skills-vs-tied-agent-management.md); [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [pseudocode-writing-and-validation.md](../../tied-bundle/docs/pseudocode-writing-and-validation.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [harness-platform-taxonomy.md](../../tied-project/vocab/harness-platform-taxonomy.md), [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md) |

---

## Executive summary

**Allium-reported** positioning treats **behavioural specification** as the durable context layer for agentic coding: a `.allium` file encodes entities and event rules (`when` / `requires` / `ensures`), six harness **skills** drive elicitation, distillation, propagation to tests, tending, and weeding drift, and an optional **CLI** performs structural checks language models cannot reliably do alone (data flow, lifecycle termination, dead ends). The **agent loop** is explicit: gather context into the spec, act via `/propagate` and implementation, verify with tests + `/weed` + CLI, repeat until spec, tests, and code converge.

TIED’s center of gravity is **methodology and client intent proof**: RESOLVE/RECORD vocabulary, CITDP-scoped change, REQ → ARCH → IMPL with **essence_pseudocode** block contracts, strict unit-then-composition TDD, checklist **pre_implementation** gates, MCP-first **`tied-project/`** YAML, **`tied_validate_consistency`** / **`tied_verify`** when enrolled, LEAP on divergence, and the sponsor **consequence ladder**. TIED pseudo-code is authoritative for **TIED-tracked implementation**; it is not a drop-in replacement for Allium’s product-behaviour DSL.

**Compose-don’t-replace:** Allium is strong vocabulary for **behavioural contracts beside application code**, **spec↔test generation**, and **harness loop literacy** on Cursor (`npx skills add juxt/allium`). Keep **token graph truth**, **MCP project YAML writes**, **`tied_checklist_gate_validate`**, and implement-complete proof on the TIED/checklist plane. Green generated tests or `allium check` clean on a feature branch is not **`tied_verify`**.

| Center of gravity | Allium (juxt) | TIED (stdd) |
| --- | --- | --- |
| Primary artifact | `.allium` behavioural spec + generated tests | `[REQ-*]` / `[ARCH-*]` / `[IMPL-*]` + pseudo-code + tests |
| “Spec” medium | Formal behavioural rules | YAML detail + IMP **essence_pseudocode** |
| Verification signal | Tests + weed + CLI structure | Checklist gates + TDD + consistency tools |
| Session durability | Spec file in product repo | TIED indexes + vocab + working folders |
| Harness delivery | Skills + optional hooks/LSP | `tied-install`, bundled skills, MCP |
| Traceability | Spec↔code↔tests loop | Token comments + **`tied_validate_consistency`** |
| Scope | Application behaviour | Methodology + client REQ enforcement |
| Effectiveness | README / harness anecdotes | **`not_measured`** unless evaluation cohort |

TIED effectiveness vs Allium “verification at behaviour level” narrative: **`not_measured`**.

---

## Source summary (Allium claims only)

From sibling [stub](juxt-allium-specification-language.md) and [url-fetch receipt](../../tied-project/working/DOC-JUXT-ALLIUM-COMPARISON/evidence/url-fetch-receipt.md) (**Allium-reported** / **target-repo-observed**; read README at source for wording).

- **Dual representation:** Code and `.allium` spec describe the same system—implementation vs observable behaviour (**Allium-reported**).
- **Rule shape:** Events trigger rules with preconditions and ensured outcomes; structured syntax exposes incompatible rules (**Allium-reported**).
- **CLI value:** Traces data flow, checks entity lifecycles reach terminals, finds dead ends; feeds conversation (**Allium-reported**).
- **Skills:** `/allium` router; `/elicit` conversation forward; `/distill` from code; `/propagate` tests; `/tend` targeted edits; `/weed` reconcile drift; tend/weed also as **subagents** where harness supports (**Allium-reported**).
- **Loops:** Spec-first and code-first recommended paths with exit conditions in skill references (**Allium-reported**).
- **Harness layers:** Skills (universal), autonomous agents, auto `allium check` hooks, `allium-lsp`—capability varies by editor (**README** table themes).
- **Cursor path:** `npx skills add juxt/allium`; verification via shipped **recipe** (not full hook stack like Claude Code reference) (**Allium-reported**).
- **Anti-markdown:** Prose requirements hide contradictions; Allium structure makes conflicts visible (**Allium-reported** pedagogy).
- **Anti-code-only:** Models conflate accidental and intentional behaviour across long sessions (**Allium-reported**).
- **Install size:** MIT; JavaScript-primary repo; CLI in sibling **allium-tools** (**target-repo-observed**).

No README mermaid blocks, long `.allium` fences, or skill bodies are reproduced in-repo.

---

## Relationship to sibling comparisons

| Sibling | What it owns | This document owns |
| --- | --- | --- |
| [Farley × TIED](dave-farley-spec-must-be-executable-vs-tied-agent-management.md) | Essay-level ATDD; markdown SDD critique | **Structured behavioural DSL** + CLI + named skill loop |
| [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md) | Wiki `spec.md`, `tasks.json`, ship PR | **`.allium` rules** and `/propagate` test synthesis |
| [Google EGM × TIED](google-egm-elephant-goldfish-vs-tied-agent-management.md) | Elephant/goldfish review isolation | **Weed/tend** reconciling spec and code |
| [AI-SDLC factory × TIED](ai-sdlc-atdd-software-factory-vs-tied.md) | Protected `spec/`, run-all evidence | **Portable skills** without factory CTL/OBS tree |
| [Google Agent Skills × TIED](google-agent-skills-vs-tied-agent-management.md) | Skill catalog product patterns | **Domain-specific** spec language + CLI |
| [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md) | IDE telemetry and tool reliability | **Cursor recipe** for Allium auto-verify |

Methodology composition matrix **§2 new row**: **Defer** (sponsor).

---

## Harness lessons → TIED agent management

### Behavioural contract beside code

| Allium pattern | TIED surface | Notes |
| --- | --- | --- |
| `.allium` beside source | IMPL **essence_pseudocode** sidecars | **Tension** — different authority per work type |
| Rule contradictions surface structurally | YAML + pseudo-code validation | **Composable** literacy |
| Omit implementation detail in spec | IMPL contracts PRE/POST at logic blocks | **Align** intent |

### Verification loop and agentic gather–act–verify

| Allium pattern | TIED surface | Notes |
| --- | --- | --- |
| `/propagate` then implement | [PROC-TIED_DEV_CYCLE](../../tied-bundle/docs/processes.md) RED first | **Align** |
| Fail generated test before code | Unit tests before production code | **Align** |
| `/weed` after test pass | LEAP when tests/IMPL diverge | **Composable** |
| “Behaviour right” vs unit green | Checklist gates + composition tests | **Tension** — definitions differ |

### CLI structural checks vs model-only edit

| Allium pattern | TIED surface | Notes |
| --- | --- | --- |
| `allium check` post-edit hook | `lint_yaml`, `pseudocode_validate`, language lint | **Composable** — different substrates |
| Data-flow across rules | Binding inventory / composition evidence | **Composable** |
| Dead-end lifecycle detection | TERMINATION in active blocks | **Align** vocabulary |

### Harness portability (Cursor)

| Allium pattern | TIED surface | Notes |
| --- | --- | --- |
| `npx skills add juxt/allium` | `tied-install` bundled skills | **Composable** |
| Recipe hook vs full plugin | `.cursor/skills` layout | **Defer** client wiring |
| Skills without CLI | `tied-cli` when Node MCP absent | **Composable** fallback story |

### Spec-first vs code-first / distillation

| Allium pattern | TIED surface | Notes |
| --- | --- | --- |
| `/distill` from legacy code | EASAR / EDPC recovery paths | **Composable** — different evidence tiers |
| `/elicit` stakeholder conversation | CITDP + sponsor RESOLVE | **Align** intent |
| Elicit vs distill divergence = signal | Three-way alignment drift | **Composable** |

---

## Touchpoint 1 — RESOLVE

| Allium term | TIED preferred term / surface | Disposition |
| --- | --- | --- |
| **`.allium` spec** | Product behavioural contract; not `requirements.yaml` | **Tension** |
| **Rule** (`when`/`requires`/`ensures`) | IMPL procedure block contract | **Composable** |
| **`/propagate`** | Test generation from spec | **Composable** |
| **`/weed`** | Drift reconciliation | **Composable** |
| **`allium check`** | Static validation tools | **Composable** |
| **Allium loop** | CITDP + TIED dev cycle | **Align** metaphor |
| **Skill** (`/elicit`, etc.) | `.cursor/skills` prompt types | **Composable** |
| **Formal methods** (topic tag) | Pseudo-code validation layers | **Tension** — proof planes differ |
| **BDD/SDD** (topics) | Gherkin **Composable** per matrix | **Defer** product choice |

### Disposition key

| Disposition | Meaning |
| --- | --- |
| **Align** | TIED already encodes similar verification or intent discipline (different mechanics). |
| **Composable** | Optional product-repo overlay without equivalence claims. |
| **Tension** | Both claim “the spec”; operator must pick authority order. |
| **Gap** | Allium product mechanics outside TIED methodology core. |
| **Defer** | Client installs Allium CLI/skills; not default `tied-install` payload. |

### Claim labeling

- Allium claims: **Allium-reported** / **target-repo-observed** / **JUXT-reported**
- TIED behavior cited: **TIED-existing**
- Suggestions below: **Recommendation-only**
- Unscoped experiments: **`not_measured`**

---

## Primary capability matrix

| Concern | Allium COG | TIED COG | Disposition | Rationale |
| --- | --- | --- | --- | --- |
| Behavioural spec medium | `.allium` rules | REQ/IMPL pseudo-code | **Tension** | Different system-of-record |
| Executable verification | Generated tests + CLI | TDD + gates + `tied_verify` | **Composable** |
| Contradiction detection | Structural rule clash | Consistency + pseudo-code validate | **Composable** |
| Cross-session context | Spec file in repo | TIED YAML + vocab | **Gap** for product-only teams |
| REQ traceability | — | REQ→ARCH→IMPL tokens | **Gap** in Allium |
| Implement-complete proof | Loop convergence narrative | **`tied_checklist_gate_validate`** | **Tension** |
| Harness skills | Six workflows | Prompt-type router + bundled skills | **Composable** |
| Cursor install | `npx skills add` | `tied-install` | **Composable** |
| Methodology MCP writes | — | `tied-project/` via tied-yaml MCP | **Gap** |
| Code-first distillation | `/distill` | EASAR/EDPC when scoped | **Defer** path |
| Markdown FR/AC folders | Contrasted in README | Persante wiki pattern | **Composable** sibling |
| LEAP on drift | `/tend` revises spec | IMPL→ARCH→REQ stack | **Composable** |
| Sponsor costly choice | Optional CLI in loop | Consequence ladder | **Align** |
| Effectiveness proof | Harness anecdotes | Evaluation charter | **not_measured** |
| Token mint from comparison | — | **`add-feature`** only | **Align** policy |

---

## Authority boundary

```mermaid
flowchart TB
  subgraph alliumPlane [Allium product plane Allium-reported]
    dotAllium[.allium behavioural spec]
    skills[Skills elicit distill propagate weed]
    cli[allium-cli check tests]
    appCode[Application source code]
  end
  subgraph harnessAdj [TIED harness adjacent]
    cursorSkills[Cursor skills tied-install bundles]
    dynamicMcp[Dynamic MCP namespaces]
    promptRouter[prompt-type router skills]
  end
  subgraph tiedCore [TIED platform adjacent core]
    yamlMcp[TIED YAML MCP tied-project]
    gates[checklist gates tied_verify]
    pseudo[IMPL essence_pseudocode]
    tests[Unit composition E2E TDD]
    sponsor[sponsor consequence ladder]
  end
  operator[Sponsor reviewer agent]
  operator --> skills
  skills --> dotAllium
  skills --> cli
  cli --> appCode
  dotAllium --> appCode
  operator --> cursorSkills
  operator --> dynamicMcp
  operator --> promptRouter
  operator --> yamlMcp
  dotAllium -.->|not REQ truth| yamlMcp
  yamlMcp --> gates
  gates --> tests
  pseudo --> tests
  tests --> sponsor
```

**Allium** governs **product behaviour** beside application code. TIED **REQ graph truth**, **MCP project writes**, and **checklist gates** remain authoritative for methodology implement-complete in this repository.

---

## Anti-patterns (Allium lessons → TIED risk)

| Risk | Symptom | TIED-oriented remedy |
| --- | --- | --- |
| `.allium` = REQ graph | Agent edits spec instead of `tied-project/` YAML | **`tied_config_get_base_path`**; separate product vs methodology repos |
| `allium check` = gate pass | CLI clean, no checklist receipts | **`tied_checklist_gate_validate`** unchanged |
| Generated tests = TDD complete | Green propagated tests, no composition layer | [PROC-TIED_DEV_CYCLE](../../tied-bundle/docs/processes.md) ordering |
| `/distill` overwrites IMPL | Code-derived behaviour replaces token comments | LEAP + pseudo-code authority for TIED work |
| Skill loop = implement-complete | Loop converged on feature, YAML stale | **`tied_validate_consistency`** on TIED changes |
| Pasting vendor README into repo | Full juxt/allium in `docs/` | Wave 1 stub + TL;DR only |
| Comparison mints REQ | Tokens in markdown | **`add-feature`** only |
| Allium metrics as TIED proof | Star count, “behaviour-level verify” | **`not_measured`** |
| Markdown spec + `.allium` + TIED triple-write | Three divergent “specs” | Sponsor **authority order** costly choice |
| Autocomplete Copilot ≠ agent | Skills never load | **Allium-reported** scope boundary |

---

## Compose-don’t-replace table

| Tune with Allium-inspired practice | Keep TIED authority |
| --- | --- |
| Optional `.allium` in **client product** repos for feature behaviour | **`tied-project/`** writes only via tied-yaml MCP |
| Use `/propagate` literacy when explaining RED test generation | IMPL **essence_pseudocode** remains logic contract for TIED REQ work |
| Pair **Farley** executable-spec compose with Allium structural checks | Token graph + LEAP unchanged |
| Document harness **recipe** for Cursor + Allium beside `tied-install` skills | No default bundling of `allium-cli` in methodology repo |
| Treat elicit/distill divergence as review signal | CITDP + adversarial inquiry when depth tier warrants |

---

## Bounded operator recommendations (Recommendation-only)

1. **Split authorities** — Allium for **application behaviour**; TIED YAML/pseudo-code for **methodology and REQ enforcement**; state which is in play per session.
2. **Do not waive gates** — Allium loop convergence does not replace **`tied_checklist_gate_validate`** or **`tied_validate_consistency`** on TIED-tracked work.
3. **CLI is costly choice** — Installing `allium-cli` and git hooks is sponsor-owned; not implied by `tied-install.sh`.
4. **Read siblings** — [Farley × TIED](dave-farley-spec-must-be-executable-vs-tied-agent-management.md) for executable-spec essay; [Persante × TIED](persante-sdd-skills-vs-tied-agent-management.md) for wiki SDD; [AI-SDLC factory × TIED](ai-sdlc-atdd-software-factory-vs-tied.md) for protected spec trees.
5. **Cursor recipe** — If using Allium in stdd sessions, enable shipped verification recipe or run `allium check` manually; do not assume parity with Claude Code reference harness (**Allium-reported**).
6. **Capture method** — Off-repo fetch only; store [receipt](../../tied-project/working/DOC-JUXT-ALLIUM-COMPARISON/evidence/url-fetch-receipt.md) themes.

---

## Phased recommendations (doc-first)

| Phase | Action | Status |
| --- | --- | --- |
| **0** | Wave 1 stub + this analysis + git allowlist + DOC working folder | **Done** (2026-11-21) |
| **1** | Cross-link from [farley-executable-spec-compose.md](../../tied-bundle/docs/farley-executable-spec-compose.md) to Allium as **Composable** product pattern | **Defer** |
| **2** | [methodology-composition-matrix.md](methodology-composition-matrix.md) row: Allium behavioural DSL vs IMPL pseudo-code | **Defer** |
| **3** | Client non-tied plan: optional Allium in product repo README | **Defer** — `non-tied-plan` |
| **4** | Pilot `allium check` on isolated client module with evaluation charter | **OutOfScope** unless sponsor scopes |

### Wave 3 handoff (no YAML from this skill)

| Initiative | Change class | Promotion path |
| --- | --- | --- |
| Bundle doc: “product behavioural spec ≠ TIED pseudo-code” one-pager | doc-only | **Defer** — `non-tied-plan` or bundle doc PR |
| Optional `external-service-comparison` note in client onboarding | doc-only | **Defer** |
| Enforce gate blocking YAML when Allium skill active | REQ-behavior | **`add-feature`** only if sponsor scopes |

---

## Explicit non-adoptions

- Default **`tied-install.sh`** shipping **juxt/allium** skills or `allium-cli`
- Replacing **IMPL `essence_pseudocode`** with `.allium` for TIED REQ implementation
- Minting REQ tokens from this comparison markdown
- Allium GitHub stars or harness table checkmarks as **TIED effectiveness** proof
- Running untrusted **allium-tools** binaries in methodology CI without sponsor scope
- Treating **Allium-reported** “formal methods” as Rocq/Verus-class proof in TIED QA plane
- Auto LEAP from `/weed` skill output without human confirmation

---

## Proof boundary

This document is **outreach / reference** at **`depth_tier: minimal`**. It does **not** demonstrate that Allium improves TIED implement-complete rates, reduces spec drift in `tied-project/`, or replaces checklist gates. **`tied_validate_consistency`** was not required (no project YAML changed). Allium verification and CLI claims remain **Allium-reported** / **`not_measured`** in stdd unless a sponsor runs a scoped evaluation charter.

---

## Related documents

- [juxt-allium-specification-language.md](juxt-allium-specification-language.md) — Wave 1 stub
- [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- [PLAN-refine-pass1.md](../../tied-project/working/DOC-JUXT-ALLIUM-COMPARISON/PLAN-refine-pass1.md)
- [dave-farley-spec-must-be-executable-vs-tied-agent-management.md](dave-farley-spec-must-be-executable-vs-tied-agent-management.md)
- [persante-sdd-skills-vs-tied-agent-management.md](persante-sdd-skills-vs-tied-agent-management.md)
- [Traefik harness/platform × TIED](traefik-harness-platform-vs-tied-agent-management.md)
- [juxt/allium](https://github.com/juxt/allium) (off-repo)