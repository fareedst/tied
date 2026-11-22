# ForgeWire RepoPact Core × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map **RepoPact Core**’s **repository-native governance** (work items, invariants, evidence linkage, Rust validate engine, optional ROG) to TIED as implemented in this repository—with emphasis on **durable handoff state** vs **REQ/ARCH/IMPL token proof**—not adopting RepoPact as TIED’s methodology store. |
| **Audience** | Sponsors, harness authors, brownfield adopters, prompt-type operators, methodology owners |
| **Source URL** | [ForgeWireLabs/repopact-core](https://github.com/ForgeWireLabs/repopact-core) (**RepoPact-reported** / **ForgeWire-reported** for product behavior) |
| **Article capture (sibling)** | [repopact-core-repository-governance.md](repopact-core-repository-governance.md) — metadata + TL;DR only; **full README off-repo** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-21** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Record depth** | **`depth_tier: minimal`**, `gate_policy: advisory`, evidence-chain `profile_depth: not_measured` |
| **Executable follow-up** | Wave 3 **Defer** unless sponsor scopes client doc for **`repopact adopt` + TIED** dual authority or scoped **`add-feature`** |
| **Distinct from** | [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md); [AI-SDLC factory × TIED](ai-sdlc-atdd-software-factory-vs-tied.md); [Farley executable spec × TIED](dave-farley-spec-must-be-executable-vs-tied-agent-management.md); [Plannotator × TIED](plannotator-review-inbox-vs-tied-agent-management.md); [Open governance cannot sense × TIED](open-governance-cannot-sense-vs-tied-agent-management.md); [Traefik harness/platform × TIED](traefik-harness-platform-vs-tied-agent-management.md) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [working-artifact-placement.md](../../tied-bundle/docs/working-artifact-placement.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md) |

---

## Executive summary

**RepoPact-reported** positioning treats **governance discontinuity** as the core failure mode of agent-assisted engineering: code clones cleanly, but **authorization, constraints, open work, and evidence** often do not. Core responds with typed, version-controlled **governance**, **work items**, **decisions**, and **evidence** beside source; a **Rust** canonical validator; `repopact validate` / `adopt` / optional **ROG** queries; and an **`AGENTS.md` contract** (invariants, frozen surface, role-scoped writes) that any coding agent may read.

TIED’s center of gravity is **methodology traceability and implement proof** for clients that inherit **`tied-bundle/`**: RESOLVE/RECORD vocabulary, CITDP-scoped change, REQ → ARCH → IMPL with **essence_pseudocode**, checklist **pre_implementation** gates, MCP-first **`tied-project/`** YAML, **`tied_validate_consistency`** / **`tied_verify`** when enrolled, LEAP on divergence, and the sponsor **consequence ladder**. TIED **AGENTS.md** loads methodology obligations; RepoPact **AGENTS.md** is a **per-repo pact**—both names collide in English but serve different authority planes.

**Compose-don’t-replace:** RepoPact is strong vocabulary for **brownfield adoption**, **work-item lifecycle with linked evidence**, **frozen-surface discipline**, and **explicit derived-vs-authoritative views**. Keep **token graph truth**, **MCP project YAML writes**, **`tied_checklist_gate_validate`**, and implement-complete proof on the TIED/checklist plane. A green `repopact validate` on a client tree is not **`tied_verify`**.

| Center of gravity | RepoPact Core | TIED (stdd) |
| --- | --- | --- |
| Primary artifact | Work items + governance JSON + decisions | `[REQ-*]` / `[ARCH-*]` / `[IMPL-*]` YAML + pseudo-code |
| “Done” signal | Acceptance criteria + linked evidence records | Tests + gates + consistency / verify tools |
| Authority split | Source records vs derived ROG/dashboards | `tied-project/` writes vs read-only `tied-bundle/` |
| Validation engine | Rust semantic Core + conformance corpus | MCP YAML tools + `lint_yaml` + checklist machinery |
| Agent handoff | `AGENTS.md` stack + active work item | AGENTS.md loader + vocab PRELOAD + tracker YAML |
| Scope | Any governed repository | Methodology + client REQ enforcement |
| Effectiveness | Research + conformance contract | **`not_measured`** vs RepoPact unless cohort enrolled |

TIED effectiveness vs RepoPact “resume from repository state” narrative: **`not_measured`**.

---

## Source summary (RepoPact claims only)

From sibling [stub](repopact-core-repository-governance.md) and [url-fetch receipt](../../tied-project/working/DOC-REPOPACT-CORE-COMPARISON/evidence/url-fetch-receipt.md) (**RepoPact-reported** / **target-repo-observed**; read README at source for wording).

- **Continuity thesis:** Records travel with the clone; they should not depend on one chat session or private memory (**RepoPact-reported**).
- **Work organization:** Scoped authority, non-overlapping owner scopes, work items with dependencies and lifecycle transitions (**RepoPact-reported**).
- **Provenance honesty:** Records may be `concrete`, `provisional`, or `inferred`; adoption must not launder uncertainty into fact (**RepoPact-reported**).
- **Repository is authority:** Graph, dashboards, and Workbench are navigational projections (**RepoPact-reported**).
- **Completion bar:** Work not complete until acceptance criteria have **linked evidence**; audits surface drift without rewriting history (**RepoPact-reported** / **AGENTS.md** themes).
- **Frozen surface:** Protected paths require explicit operator approval and `check-frozen` discipline (**RepoPact-reported**).
- **Engine split:** Rust owns semantics; Python CLI is the stable distribution surface (**RepoPact-reported**).
- **Conformance ≠ science:** Version-scoped fixture corpus tests compatibility claims, not research hypotheses (**RepoPact-reported**).
- **Admission boundary:** Optional pre-action checks are not arbitrary OS confinement unless independently proven (**RepoPact-reported**).
- **Host neutrality:** No mandatory model vendor, CI cloud, or sandbox product (**RepoPact-reported**).
- **Not claimed:** RepoPact is not an agent, issue tracker, or OS sandbox (**RepoPact-reported**).

No README diagrams, SPEC excerpts, or conformance fixture bodies are reproduced in-repo.

---

## Relationship to sibling comparisons

| Sibling | What it owns | This document owns |
| --- | --- | --- |
| [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md) | Wiki `spec.md` / `tasks.json`, ship PR | **JSON work-item lifecycle** + `repopact validate` as repo law |
| [AI-SDLC factory × TIED](ai-sdlc-atdd-software-factory-vs-tied.md) | Factory `spec/` protection, run-all evidence | **Charter + invariants + frozen surface** as durable governance files |
| [Farley × TIED](dave-farley-spec-must-be-executable-vs-tied-agent-management.md) | Executable acceptance test narrative | **Evidence linkage** to work items + conformance **contract** |
| [Plannotator × TIED](plannotator-review-inbox-vs-tied-agent-management.md) | External human review inbox UX | **In-repo** coordinator/evidence roles and audit dashboards |
| [Open governance × TIED](open-governance-cannot-sense-vs-tied-agent-management.md) | Sensing limits without instrumentation | **ROG** as optional deterministic index over records |
| [Traefik harness/platform × TIED](traefik-harness-platform-vs-tied-agent-management.md) | In-process harness vs fleet platform seam | **Repository records** as cross-session platform-adjacent state |
| [JUXT Allium × TIED](juxt-allium-specification-language-vs-tied-agent-management.md) | Product behavioural `.allium` DSL | **Governance schemas** for engineering authority, not behaviour rules |

Methodology composition matrix **§2 new row**: **Defer** (sponsor).

---

## Harness lessons → TIED agent management

### Durable handoff and session continuity

| RepoPact pattern | TIED surface | Notes |
| --- | --- | --- |
| Active work item + governance load | Checklist **tracker** YAML, `tied-project/working/` | **Composable** — both fight session amnesia |
| `AGENTS.md` path stack | AGENTS.md → methodology PRELOAD | **Tension** — same filename, different contracts |
| Derived views must reconcile | Merged YAML read vs write paths | **Align** “source wins” discipline |

### Authority, scopes, and costly choices

| RepoPact pattern | TIED surface | Notes |
| --- | --- | --- |
| Role writable scopes | Sponsor **consequence ladder** | **Align** intent |
| Frozen surface + `check-frozen` | Costly choice escalation | **Composable** |
| Invariants vs principles | IMPL PRE/POST vs guidance docs | **Align** vocabulary |

### Evidence and completion claims

| RepoPact pattern | TIED surface | Notes |
| --- | --- | --- |
| Linked evidence on work items | Test artifacts + gate receipts | **Composable** |
| `provisional` / `inferred` provenance | Working-folder honesty, CITDP depth | **Align** |
| Local verification profiles | `tied_verify`, client CI (**Defer** host) | **Tension** — proof definitions differ |

### Validation and graphs

| RepoPact pattern | TIED surface | Notes |
| --- | --- | --- |
| `repopact validate` | `tied_validate_consistency`, `lint_yaml` | **Tension** — different schemas |
| ROG orient/search | `tied_source_graph_*`, corpus graph MCP | **Composable** literacy |
| Conformance corpus | Token validation scripts | **Gap** — RepoPact ships cross-vendor contract |

### Adoption and brownfield

| RepoPact pattern | TIED surface | Notes |
| --- | --- | --- |
| `adopt --dry-run` | `tied-install.sh` linked mode | **Composable** — different targets |
| Preserve uncertainty on adopt | Brownfield intent evidence tools | **Align** |
| Optional Workbench UI | Cursor IDE harness | **Defer** product choice |

---

## Touchpoint 1 — RESOLVE

| RepoPact term | TIED preferred term / surface | Disposition |
| --- | --- | --- |
| **Work item** | CITDP working folder + checklist steps | **Tension** |
| **Governance / invariants** | REQ constraints, sponsor invariants in practice | **Composable** |
| **Decision record** | ARCH-* decision detail files | **Composable** |
| **Evidence record** | Test logs, gate receipts, adversarial inquiry artifacts | **Composable** |
| **ROG** | Source/corpus graph MCP (when enabled) | **Composable** |
| **`repopact validate`** | `tied_validate_consistency` | **Tension** |
| **`AGENTS.md` pact** | AGENTS.md methodology loader | **Tension** |
| **Conformance suite** | Methodology inheritance + project token graph | **Gap** (RepoPact product) |
| **IMPL essence_pseudocode** | — | **Gap** in RepoPact core story |
| **Frozen surface** | Protected path discipline (project-specific) | **Composable** |

### Disposition key

| Disposition | Meaning |
| --- | --- |
| **Align** | TIED already encodes similar handoff or proof intent (different mechanics). |
| **Composable** | Side-by-side in a client repo without equivalence claims. |
| **Tension** | Both claim “authority”; operator must pick order. |
| **Gap** | RepoPact emphasizes machinery TIED core does not ship. |
| **Defer** | Workbench UI, PyPI install, client adopt path — sponsor-owned. |

### Claim labeling

- RepoPact claims: **RepoPact-reported** / **target-repo-observed** / **ForgeWire-reported**
- TIED behavior cited: **TIED-existing**
- Suggestions below: **Recommendation-only**
- Unscoped experiments: **`not_measured`**

---

## Primary capability matrix

| Concern | RepoPact COG | TIED COG | Disposition | Rationale |
| --- | --- | --- | --- | --- |
| Handoff continuity | Work items + governance JSON | TIED YAML + working trackers | **Composable** |
| Intent registry | Decisions + charter | REQ/ARCH/IMPL indexes | **Tension** |
| Implementation contract | Acceptance criteria + evidence | IMPL **essence_pseudocode** | **Tension** |
| Agent-readable contract | `AGENTS.md` stack | AGENTS.md + skills | **Tension** (name collision) |
| Validate command | `repopact validate` (Rust) | MCP + `tied_validate_consistency` | **Tension** |
| Cross-version contract | Conformance corpus | Methodology semver + install refresh | **Composable** |
| Derived navigation | ROG | Source/corpus graph tools | **Composable** |
| Brownfield adopt | `repopact adopt` | `tied-install.sh` | **Composable** |
| Role/scoped writes | `governance/owners.json` | MCP write scope `tied-project/` | **Tension** |
| Checklist implement-complete | Work-item completion rules | **`tied_checklist_gate_validate`** | **Tension** |
| Methodology inheritance | Repo-local templates | Read-only `tied-bundle/` | **Gap** each direction |
| LEAP on drift | Audit + reconcile views | IMPL→ARCH→REQ stack | **Composable** |
| Sandbox enforcement | Bounded admission claims | Harness/tools (**Defer** OS) | **Defer** |
| Formal research track | Protocols + formal model | Adversarial inquiry when REQ applies | **Defer** compare |
| Sponsor costly choice | Adopt + frozen ack | Consequence ladder | **Align** |
| Effectiveness proof | Research/conformance scope | Evaluation charter | **not_measured** |
| Token mint from comparison | — | **`add-feature`** only | **Align** policy |

---

## Authority boundary

```mermaid
flowchart TB
  subgraph repopactPlane [RepoPact governed repo RepoPact-reported]
    wi[work items JSON]
    gov[governance invariants owners]
    dec[decisions evidence]
    cli[repopact validate Rust Core]
    rog[ROG derived index]
  end
  subgraph harnessAdj [TIED harness adjacent]
    cursorSkills[Cursor skills tied-install]
    agentAg[AGENTS.md methodology loader]
    trackers[checklist trackers working folders]
  end
  subgraph tiedCore [TIED platform adjacent core]
    yamlMcp[TIED YAML MCP tied-project]
    bundle[tied-bundle read-only]
    gates[checklist gates tied_verify]
    pseudo[IMPL essence_pseudocode]
    sponsor[sponsor consequence ladder]
  end
  operator[Sponsor reviewer agent]
  operator --> wi
  operator --> gov
  cli --> wi
  cli --> gov
  rog -.->|derived| wi
  operator --> cursorSkills
  operator --> agentAg
  operator --> yamlMcp
  wi -.->|not REQ truth| yamlMcp
  yamlMcp --> gates
  bundle --> agentAg
  gates --> pseudo
  pseudo --> sponsor
```

**RepoPact** governs **product-repo engineering state** (who may change what, what work is open, what evidence exists). TIED **REQ graph truth**, **MCP project writes**, and **checklist gates** remain authoritative for methodology implement-complete in this repository.

---

## Anti-patterns (RepoPact lessons → TIED risk)

| Risk | Symptom | TIED-oriented remedy |
| --- | --- | --- |
| Work item = REQ graph | Agent closes RepoPact WI, YAML stale | **`tied_validate_consistency`** on TIED changes |
| `repopact validate` = gate pass | Green validate, no checklist receipts | **`tied_checklist_gate_validate`** unchanged |
| Dual `AGENTS.md` confusion | Agent follows wrong contract layer | Declare **authority order** per session (costly choice) |
| ROG / graph = source of truth | Query graph instead of YAML detail | Read authoritative detail files |
| Adopt overwrites TIED layout | `repopact adopt` collides with `tied-project/` | **Defer** adopt — plan merge with sponsor |
| Conformance = effectiveness | Fixture pass claimed as methodology proof | Label **RepoPact-reported**; TIED **`not_measured`** |
| Pasting vendor README into repo | Full repopact-core in `docs/` | Wave 1 stub + TL;DR only |
| Comparison mints REQ | Tokens in markdown | **`add-feature`** only |
| Workbench metrics as TIED proof | UI convenience mistaken for verify | **`tied_verify`** when enrolled |
| Evidence record without tests | Linked JSON, no failing RED history | [PROC-TIED_DEV_CYCLE](../../tied-bundle/docs/processes.md) ordering |

---

## Compose-don’t-replace table

| Tune with RepoPact-inspired practice | Keep TIED authority |
| --- | --- |
| Optional **`repopact adopt`** on **client product** repos for work-item discipline | **`tied-project/`** writes only via tied-yaml MCP |
| Mirror **frozen surface** idea for client protected paths | TIED tokens + LEAP unchanged |
| Use **provisional/inferred** labels in working evidence | CITDP honesty without weakening REQ status rules |
| Teach **derived vs authoritative** via ROG analogy | MCP merged view is read/validate, not blind writeback |
| Pair RepoPact evidence linkage narrative with checklist receipts | IMPL **essence_pseudocode** remains logic contract |
| Document dual-stack operator guide (Wave 3 **Defer**) | No bundling `repopact` in default `tied-install` |

---

## Bounded operator recommendations (Recommendation-only)

1. **Name the authority plane** — RepoPact work items govern **product-repo execution**; TIED YAML/pseudo-code govern **methodology REQ work**; state which is in play before edits.
2. **Do not waive gates** — `repopact validate` does not replace **`tied_checklist_gate_validate`** or **`tied_validate_consistency`** on TIED-tracked work.
3. **Adopt is costly** — Running `repopact adopt` on a TIED client requires sponsor review of `tied-project/` collisions; default **Defer** until mapped.
4. **Read siblings** — [Persante × TIED](persante-sdd-skills-vs-tied-agent-management.md) for wiki SDD; [AI-SDLC factory × TIED](ai-sdlc-atdd-software-factory-vs-tied.md) for protected spec trees; [Open governance × TIED](open-governance-cannot-sense-vs-tied-agent-management.md) for sensing limits.
5. **Graph literacy** — ROG queries are **RepoPact-reported** navigation; TIED source/corpus graph MCP tools serve methodology trace, not work-item lifecycle.
6. **Capture method** — Off-repo fetch only; store [receipt](../../tied-project/working/DOC-REPOPACT-CORE-COMPARISON/evidence/url-fetch-receipt.md) themes.

---

## Phased recommendations (doc-first)

| Phase | Action | Status |
| --- | --- | --- |
| **0** | Wave 1 stub + this analysis + git allowlist + DOC working folder | **Done** (2026-11-21) |
| **1** | Client appendix: “TIED client + RepoPact dual authority” operator checklist | **Defer** |
| **2** | [methodology-composition-matrix.md](methodology-composition-matrix.md) row: RepoPact governance vs TIED YAML | **Defer** |
| **3** | Pilot `repopact validate` on isolated fixture repo with evaluation charter | **OutOfScope** unless sponsor scopes |
| **4** | Cross-link from [working-artifact-placement.md](../../tied-bundle/docs/working-artifact-placement.md) to RepoPact evidence vs committed rationale | **Defer** |

### Wave 3 handoff (no YAML from this skill)

| Initiative | Change class | Promotion path |
| --- | --- | --- |
| Dual-authority operator appendix | Doc compose | Doc PR / `non-tied-plan` |
| Matrix §2 row | Costly inventory | Sponsor approval → doc edit |
| Client adopt automation | Behavior + layout | **`add-feature`** scoped REQ |
| Bundle `repopact` CLI | Infrastructure | **Defer** — not default install |

---

## Explicit non-adoptions

- **RepoPact as TIED system of record** — does not replace **`tied-project/`** REQ/ARCH/IMPL YAML (**Align** policy).
- **Workbench as mandatory harness** — IDE choice **Defer**.
- **Conformance corpus** substituting **`tied_validate_consistency`** — different contracts (**Tension**).
- **RepoPact research findings** as TIED effectiveness proof — **`not_measured`**.
- **Pre-action admission** replacing Jev/tool gates or MCP write policy — **Defer** / **Tension**.
- **Minting REQ/ARCH/IMPL from this comparison** — forbidden; use **`add-feature`** only.

---

## Proof boundary

- Wave 1–2 artifacts are **outreach / reference** only; they do not assert implement-complete for any TIED REQ.
- RepoPact conformance, research protocols, and README narratives are **RepoPact-reported**; stdd has **not** run Core against this methodology repo (**not_measured**).
- TIED checklist gates, **`tied_verify`**, and adversarial inquiry (when enrolled) remain the implement-complete authority for TIED-tracked changes (**TIED-existing**).
- Vendor star/fork counts and PyPI download metrics are **not** TIED effectiveness evidence.

---

## Related documents

- Wave 1 stub: [repopact-core-repository-governance.md](repopact-core-repository-governance.md)
- Working plan: [PLAN-refine-pass1.md](../../tied-project/working/DOC-REPOPACT-CORE-COMPARISON/PLAN-refine-pass1.md)
- Template: [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- Seam reference: [traefik-harness-platform-vs-tied-agent-management.md](traefik-harness-platform-vs-tied-agent-management.md)
- Repo-local SDD sibling: [persante-sdd-skills-vs-tied-agent-management.md](persante-sdd-skills-vs-tied-agent-management.md)