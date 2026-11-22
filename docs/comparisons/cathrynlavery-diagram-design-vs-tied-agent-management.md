# Cathryn Lavery Diagram Design × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map **Diagram Design**'s **editorial HTML/SVG diagram skill** (multi-host install, brand onboarding, semantic-pattern routing, import/export commands) to TIED as implemented in this repository—with emphasis on **harness-adjacent communication artifacts** vs **REQ/ARCH/IMPL proof**—not adopting Diagram Design as TIED's methodology store or default diagram authority. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) (**Diagram-Design-reported**) |
| **Article capture (sibling)** | [cathrynlavery-diagram-design.md](cathrynlavery-diagram-design.md) — metadata + TL;DR only; **full README/SKILL off-repo** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-21** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Record depth** | **`depth_tier: minimal`**, `gate_policy: advisory`, evidence-chain `profile_depth: not_measured` |
| **Executable follow-up** | Wave 3 **Defer** unless sponsor scopes operator doc (diagram surface choice) or scoped **`add-feature`** |
| **Distinct from** | [Google Agent Skills × TIED](google-agent-skills-vs-tied-agent-management.md); [Meta Astryx × TIED](meta-astryx-design-system-vs-tied-agent-management.md); [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md); [Traefik harness/platform × TIED](traefik-harness-platform-vs-tied-agent-management.md); [external-service comparison template](../../tied-bundle/docs/external-service-three-wave-comparison-template.md) (process Mermaid only) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [methodology-diagrams.md](../../tied-bundle/docs/methodology-diagrams.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md) |

---

## Executive summary

**Diagram-Design-reported** positioning centers on **presentation-quality schematics**: the agent picks a visual type (or a semantic pattern first), states a plan, and writes **one self-contained `.html`** file with inline SVG—styled for editorial print/web, explicitly **not** default Mermaid aesthetics. Distribution spans Cursor and many other Agent Skills hosts via **`skills.sh`**, plus native plugin marketplaces with slash commands for import, export, profiling, and diagnostics.

TIED's center of gravity is **traceable implement intent**: vocabulary RESOLVE/RECORD, CITDP, REQ → ARCH → IMPL with **essence_pseudocode**, checklist gates, MCP **`tied-project/`** YAML, **`tied_validate_consistency`** / **`tied_verify`** when enrolled, LEAP, and the sponsor **consequence ladder**. TIED already ships **in-repo Mermaid** figures in [`methodology-diagrams.md`](../../tied-bundle/docs/methodology-diagrams.md) and comparison templates (**TIED-existing**); bundled **prompt-type skills** (including `external-service-comparison`) are install-managed via `tied-install`, not a global `npx skills` catalog (**TIED-existing**).

**Compose-don't-replace:** Diagram Design is strong vocabulary for **sponsor-facing architecture and process visuals**, **brand-consistent comms**, and **honest “is a diagram worth it?”** gates before drawing. Keep **token graph truth**, **MCP project YAML writes**, **`tied_checklist_gate_validate`**, and implement-complete proof on the TIED/checklist plane. A polished sequence diagram in HTML is not **`tied_verify`**.

| Center of gravity | Diagram Design | TIED (stdd) |
| --- | --- | --- |
| Primary artifact | Single-file HTML/SVG schematic | `[REQ-*]` / `[ARCH-*]` / `[IMPL-*]` YAML + pseudo-code |
| “Done” signal | Openable diagram file / gallery example | Tests + gates + consistency / verify tools |
| Visual grammar | 51 typed layouts + semantic patterns | Mermaid in bundle docs + operator choice in chat |
| Agent onboarding | `npx skills add`, style-guide gate | `tied-install`, AGENTS.md, bundled skills |
| Quality signal (vendor) | Maintainer gate suite, screenshot/catalog CI | Token validators, tests, checklist receipts |
| Traceability type | Includes “requirement traceability” **as a diagram genre** | REQ graph in YAML—not replaced by a figure |
| Effectiveness | High star count (**target-repo-observed**) | **`not_measured`** vs Diagram Design unless pilot |

TIED effectiveness vs Diagram Design install/render narrative: **`not_measured`**.

---

## Source summary (Diagram Design claims only)

From sibling [stub](cathrynlavery-diagram-design.md) and [url-fetch receipt](../../tied-project/working/DOC-DIAGRAM-DESIGN-COMPARISON/evidence/url-fetch-receipt.md) (**Diagram-Design-reported** / **target-repo-observed**; read SKILL at source for wording).

- **Output contract:** One **self-contained HTML** file with inline SVG; **no shadows**; editorial palette (**Diagram-Design-reported**).
- **Type catalog:** **51** visual types plus named variants; gallery on GitHub Pages (**Diagram-Design-reported**).
- **Semantic routing:** Load behavioral patterns (fan-in queues, policy-evaluation traces, secure paved road, lifecycle phase maps, **requirement traceability**, block decomposition) before picking layout (**target-repo-observed** SKILL).
- **Anti-slop stance:** Prefer deletion and density limits; decline diagramming when prose or tables suffice (**Diagram-Design-reported**).
- **Brand onboarding:** URL/site scrape, profiles, `.diagram-design` markers; **pause** if style guide still default (**Diagram-Design-reported**).
- **Interop:** Import Draw.io, Mermaid, Excalidraw, PlantUML; export PNG/SVG via commands (**Diagram-Design-reported**).
- **Multi-host:** `npx skills add cathrynlavery/diagram-design`; symlink vs copy; marketplace paths for Claude/Codex/Qoder/Factory (**Diagram-Design-reported**).
- **Maintainer gates:** Python verify scripts, plugin manifest sync, screenshot freshness; contributors follow **CONTRIBUTING** (**target-repo-observed**).
- **Privacy:** PRIVACY.md for network calls during onboarding (**Diagram-Design-reported**).
- **Not claimed:** Diagram files do not substitute for executable specs, legal sign-off, or formal verification (**inferred** from positioning; legal claims **Defer**).

No README, SKILL body, reference markdown, or gallery HTML reproduced in-repo.

---

## Relationship to sibling comparisons

| Sibling | What it owns | This document owns |
| --- | --- | --- |
| [Google Agent Skills × TIED](google-agent-skills-vs-tied-agent-management.md) | Catalog-wide eval + semver on **many** skills | **One** high-visibility skill’s **output artifact** and maintainer gate culture |
| [Meta Astryx × TIED](meta-astryx-design-system-vs-tied-agent-management.md) | UI component DS + vibe tests | **Schematic** diagrams for architecture/process comms |
| [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md) | Wiki-backed spec skills in **your** repo | **Visual** explanations; not wiki system of record |
| [Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md) | Harness vs platform seam | Optional **consumer skill** beside TIED YAML MCP |
| [Craft Anything × TIED](craft-anything-study-rebuild-vs-tied-agent-management.md) | External target inspection + rebuild | **Authoring** diagrams from **known** system descriptions |
| Cursor `/visualize` skill (**TIED-existing** harness) | In-transcript Mermaid/tables/canvas | **Durable `.html` files** for decks/docs |

Methodology composition matrix **§2 new row**: **Defer** (sponsor).

---

## Harness lessons → TIED agent management

### Editorial output vs methodology Mermaid

| Diagram Design pattern | TIED surface | Notes |
| --- | --- | --- |
| HTML/SVG single file | `methodology-diagrams.md` Mermaid | **Tension** — pick surface per audience |
| “No Mermaid slop” messaging | Mermaid in bundle + comparisons | **Composable** — quality bar, not ban |
| Mermaid **import** path | Existing Mermaid sources in docs | **Composable** upgrade path |
| Gallery / screenshot CI | Doc review for methodology figures | **Defer** — different CI owner |

### Semantic patterns × REQ traceability

| Diagram Design pattern | TIED surface | Notes |
| --- | --- | --- |
| “Requirement traceability” visual type | REQ→ARCH→IMPL indexes + MCP trace tools | **Tension** — figure illustrates, YAML proves |
| Traceable block decomposition tree | IMPL **essence_pseudocode** blocks | **Composable** for sponsors |
| Policy-evaluation paired traces | Checklist gates, adversarial inquiry | **Composable** literacy |
| Secure paved road pattern | Sponsor consequence ladder | **Align** narrative |

### Style-guide gate × project context

| Diagram Design pattern | TIED surface | Notes |
| --- | --- | --- |
| First-diagram customization pause | Session bootstrap / PRELOAD | **Composable** habit |
| Website URL onboarding | Client brand in product repos | **Defer** — sponsor-owned |
| Saved profiles | `tied-project/vocab/` durable terms | **Gap** — no diagram profile standard |
| Default tokens vs branded | stdd repo is methodology, not product UI | **Align** honesty |

### Multi-host skill install × tied-install

| Diagram Design pattern | TIED surface | Notes |
| --- | --- | --- |
| `npx skills add` global catalog | `tied-install` bundled skills | **Tension** — two install stories |
| Symlink across host roots | Linked vs full install mode | **Composable** pattern literacy |
| Plugin marketplace auto-update | `tied-install --refresh` methodology | **Align** on drift control |
| Version in SKILL frontmatter | Methodology bundle semver via MCP `server_info` | **Tension** — per-skill vs bundle |

### Maintainer gate suite × bundled skill tests

| Diagram Design pattern | TIED surface | Notes |
| --- | --- | --- |
| `gates.local_commands` before push | `prompt-type-skills.test.ts` frontmatter bounds | **Align** partial |
| Screenshot / catalog freshness | Comparison stub policy (no paste) | **Align** on evidence hygiene |
| ADR-amended type count | Token registry discipline | **Composable** |
| Star/badge social proof | **`not_measured`** TIED effectiveness | **Tension** if mistaken for gates |

---

## Touchpoint 1 — RESOLVE

| Diagram Design term | TIED preferred term / surface | Disposition |
| --- | --- | --- |
| **Visual type** | Methodology figure / comparison diagram | **Composable** |
| **Semantic pattern** | PROC token / checklist step behavior | **Tension** |
| **Style guide** | Sponsor brand / client UI tokens | **Defer** |
| **Requirement traceability (diagram)** | REQ graph + `get_decisions_for_requirement` | **Tension** |
| **SKILL.md** instruction | Bundled prompt-type skill / AGENTS.md | **Align** filename collision risk |
| **Gallery example** | Outreach comparison stub | **Gap** each direction |
| **IMPL essence_pseudocode** | — | **Gap** in Diagram Design story |
| **`tied_verify`** | — | **Gap** in Diagram Design story |

### Disposition key

| Disposition | Meaning |
| --- | --- |
| **Align** | TIED already encodes similar handoff or proof intent (different mechanics). |
| **Composable** | Side-by-side in operator workflow without equivalence claims. |
| **Tension** | Both claim “authority” or “done”; operator must pick order. |
| **Gap** | External emphasis not in TIED core (or vice versa). |
| **Defer** | Install paths, brand onboarding, matrix row — sponsor-owned. |

### Claim labeling

- Diagram Design claims: **Diagram-Design-reported** / **target-repo-observed**
- TIED behavior cited: **TIED-existing**
- Suggestions below: **Recommendation-only**
- Unscoped experiments: **`not_measured`**

---

## Primary capability matrix

| Concern | Diagram Design COG | TIED COG | Disposition | Rationale |
| --- | --- | --- | --- | --- |
| Sponsor-facing visuals | HTML/SVG skill output | Mermaid in bundle + chat | **Composable** |
| REQ traceability proof | Diagram **genre** only | YAML + tests + gates | **Tension** |
| Architecture narrative | Typed architecture layouts | ARCH decisions + pseudo-code | **Composable** |
| Brand consistency | Style guide + profiles | Client vocab / product repos | **Defer** |
| Skill distribution | skills.sh + marketplaces | `tied-install` bundled skills | **Tension** |
| Import Mermaid | Upgrade path to editorial SVG | Native Mermaid in docs | **Composable** |
| Anti-density discipline | 4/10 node budget | IMPL block granularity | **Align** intent |
| Comparison outreach | Operator uses skill externally | Stub + Wave 2 markdown | **Composable** |
| Token graph truth | — | `tied-project/` MCP writes | **Gap** Diagram Design |
| Implement-complete gates | Gallery merge = skill release | **`tied_checklist_gate_validate`** | **Tension** |
| Network/onboarding privacy | PRIVACY.md | Sponsor costly choices | **Composable** |
| Dual skills in Cursor | Diagram Design + agent MCPs | TIED YAML MCP + many skills | **Tension** |
| Formal conformance | Maintainer Python gate suite | Token consistency validators | **Composable** |
| Effectiveness proof | Stars/badges (**target-repo-observed**) | Evaluation charter | **not_measured** |
| Token mint from comparison | — | **`add-feature`** only | **Align** policy |

---

## Authority boundary

```mermaid
flowchart TB
  subgraph ddPlane [Diagram Design product Diagram-Design-reported]
    pick[Semantic pattern or visual type]
    style[Style guide and profiles]
    html[Single-file HTML SVG output]
    import[Import Mermaid drawio etc]
    gatesDD[Maintainer gate suite on skill repo]
  end
  subgraph harnessAdj [TIED harness adjacent]
    npxSkills[Optional npx skills add]
    vizSkill[Cursor visualize skill]
    extComp[external-service-comparison skill]
    methFig[methodology-diagrams Mermaid]
  end
  subgraph tiedCore [TIED platform-adjacent core]
    yamlMcp[TIED YAML MCP tied-project]
    bundle[tied-bundle read-only]
    checklistGates[checklist gates tied_verify]
    pseudo[IMPL essence_pseudocode]
    sponsor[sponsor consequence ladder]
  end
  operator[Sponsor reviewer agent]
  operator --> pick
  pick --> html
  style --> html
  import --> html
  operator --> npxSkills
  operator --> extComp
  operator --> vizSkill
  operator --> methFig
  operator --> yamlMcp
  html -.->|not REQ truth| yamlMcp
  yamlMcp --> checklistGates
  bundle --> checklistGates
  checklistGates --> pseudo
  pseudo --> sponsor
  gatesDD -.->|skill repo only| npxSkills
```

**Diagram Design** governs **how agents draw communication artifacts** for humans. TIED **REQ graph truth**, **MCP project writes**, and **checklist gates** remain authoritative for methodology implement-complete in this repository.

---

## Anti-patterns (Diagram Design lessons → TIED risk)

| Risk | Symptom | TIED-oriented remedy |
| --- | --- | --- |
| Diagram = implement-complete | Beautiful HTML, stale YAML/tests | **`tied_validate_consistency`** on TIED changes |
| Traceability figure = REQ proof | Pasted diagram in REQ detail | LEAP only via **`add-feature`** |
| “No Mermaid” dogma | Rip bundle Mermaid without replacement | Keep **methodology-diagrams** authoritative until sponsor migrates |
| Global skill overrides AGENTS.md | Diagram skill edits `tied-project/` | Declare **authority plane**; YAML via tied-yaml MCP only |
| Star count = gate pass | Social proof mistaken for verify | **`tied_verify`** when enrolled; stars **`not_measured`** |
| Pasting vendor README/SKILL into repo | Full diagram-design in `docs/` | Wave 1 stub + TL;DR only |
| Comparison mints REQ | Tokens in markdown | **`add-feature`** only |
| Onboarding URL exfiltration | Unreviewed site fetch | Read **PRIVACY.md**; sponsor **costly choice** |
| Dual install drift | Marketplace vs `npx skills` copy | Document refresh path per host (**Defer**) |
| Import poisons repo | Untrusted `.drawio` in committed paths | Working folder only; git allowlist discipline |

---

## Compose-don't-replace table

| Tune with Diagram Design-inspired practice | Keep TIED authority |
| --- | --- |
| Use skill for **sponsor decks** and **architecture briefings** off methodology text | **`tied-project/`** writes only via tied-yaml MCP |
| Apply **density / deletion** discipline when adding methodology figures | IMPL **essence_pseudocode** remains logic contract |
| Run **style-guide gate** before client-facing diagrams in product repos | Checklist gates unchanged in methodology repo |
| Import existing Mermaid from comparisons, then redraw for print quality | Wave 1–2 **stub policy** — no vendor paste |
| Label “requirement traceability” diagrams as **illustration** beside token links | MCP trace tools for **proof** |

---

## Bounded operator recommendations (Recommendation-only)

1. **Pick the surface** — Bundle **Mermaid** for maintainer docs; **Diagram Design** for branded external comms; **/visualize** for quick in-chat explanations—state which is active.
2. **Do not waive gates** — A finished gallery screenshot does not replace **`tied_checklist_gate_validate`** or **`tied_validate_consistency`** on TIED-tracked work.
3. **Illustration ≠ YAML** — Use the traceability **diagram type** only with links to real REQ/ARCH/IMPL tokens (**TIED-existing** MCP reads).
4. **Install hygiene** — If using `npx skills add`, confirm it does not shadow **`tied-install`** skills paths; refresh via documented host update commands (**Defer** details).
5. **Privacy** — Review **PRIVACY.md** before URL onboarding on sensitive environments (**costly choice**).
6. **Capture method** — Off-repo fetch only; store [receipt](../../tied-project/working/DOC-DIAGRAM-DESIGN-COMPARISON/evidence/url-fetch-receipt.md) themes.

---

## Phased recommendations (doc-first)

| Phase | Action | Status |
| --- | --- | --- |
| **0** | Wave 1 stub + this analysis + git allowlist + DOC working folder | **Done** (2026-11-21) |
| **1** | Operator note: when to use Diagram Design vs `methodology-diagrams.md` vs `/visualize` | **Defer** |
| **2** | [methodology-composition-matrix.md](methodology-composition-matrix.md) row: external diagram skills | **Defer** |
| **3** | Pilot: redraw one **outreach** comparison authority diagram as HTML for sponsor review | **OutOfScope** unless sponsor scopes |
| **4** | Cross-link [Google Agent Skills × TIED](google-agent-skills-vs-tied-agent-management.md) maintainer-gate patterns | **Defer** |

### Wave 3 handoff (no YAML from this skill)

| Initiative | Change class | Promotion path |
| --- | --- | --- |
| Diagram surface operator guide | Doc compose | Doc PR / `non-tied-plan` |
| Matrix §2 row | Costly inventory | Sponsor approval → doc edit |
| Bundle Diagram Design via `tied-install` | Infrastructure | **Defer** |
| REQ for traceability **figure** templates linked to tokens | Behavior | **`add-feature`** scoped |

---

## Explicit non-adoptions

- **Diagram Design as TIED system of record** — does not replace **`tied-project/`** YAML (**Align** policy).
- **Requirement traceability diagrams** substituting MCP trace or **`tied_verify`** — different contracts (**Tension**).
- **Default `npx skills add`** for all TIED clients — install policy remains **`tied-install`** (**Defer** sponsor).
- **Removing bundle Mermaid** because of anti-Mermaid messaging — **non-adoption** unless sponsor migrates figures with proof review.
- **Minting REQ/ARCH/IMPL from this comparison** — forbidden; use **`add-feature`** only.
- **GitHub stars / skills.sh badges** as TIED effectiveness proof — **`not_measured`**.

---

## Proof boundary

- Wave 1–2 artifacts are **outreach / reference** only; they do not assert implement-complete for any TIED REQ.
- Diagram rendering quality, onboarding accuracy, and star narratives are **Diagram-Design-reported** / **target-repo-observed**; stdd has **not** run Diagram Design in this repository (**not_measured**).
- TIED checklist gates, **`tied_verify`**, and adversarial inquiry (when enrolled) remain implement-complete authority for TIED-tracked changes (**TIED-existing**).
- Social proof metrics are **not** TIED effectiveness evidence.

---

## Related documents

- Wave 1 stub: [cathrynlavery-diagram-design.md](cathrynlavery-diagram-design.md)
- Working plan: [PLAN-refine-pass1.md](../../tied-project/working/DOC-DIAGRAM-DESIGN-COMPARISON/PLAN-refine-pass1.md)
- Template: [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- Methodology figures: [methodology-diagrams.md](../../tied-bundle/docs/methodology-diagrams.md)
- Skill product CI sibling: [google-agent-skills-vs-tied-agent-management.md](google-agent-skills-vs-tied-agent-management.md)
- Visual DS sibling: [meta-astryx-design-system-vs-tied-agent-management.md](meta-astryx-design-system-vs-tied-agent-management.md)
- Seam reference: [traefik-harness-platform-vs-tied-agent-management.md](traefik-harness-platform-vs-tied-agent-management.md)