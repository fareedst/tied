# [REQ-TIED_CLIENT_PROJECT_OVERVIEW_SKILL] Client project overview — refined plan

**Status:** Refined (2026-12-03, pass 1). **Source:** add-feature intake → `@refine-plan`.

**Canonical skill body (target):** [`tools/bundled-project-overview-skill/SKILL.md`](../../../tools/bundled-project-overview-skill/SKILL.md)

**Methodology guide (target):** [`tied-bundle/docs/client-project-overview-writing.md`](../../../tied-bundle/docs/client-project-overview-writing.md)

**Template (target):** [`tied-bundle/templates/project-overview.v1.template.md`](../../../tied-bundle/templates/project-overview.v1.template.md)

**Sponsor invoke name:** **`project-overview`** (`/project-overview`, `@project-overview`).

**User-facing output (when skill runs on a client repo):**

- **`docs/PROJECT_OVERVIEW.md`** — maintainer/sponsor whole-repo brief (default path; override via invocation remainder).
- **Root `README.md`** — add or refresh a **`### Project overview`** (or `## Project overview` when no `###` siblings exist) subsection containing **only** a one-paragraph pointer + relative link to `docs/PROJECT_OVERVIEW.md`. No other README edits.

**Pattern reference:** spotlightd [`docs/DEVELOPER_MIRROR.md`](file:///Users/fareed/Documents/dev/rust/spotlightd-be-gone/docs/DEVELOPER_MIRROR.md) and [`original-developer-mirror/PLAN.md`](file:///Users/fareed/Documents/dev/rust/spotlightd-be-gone/tied-project/non-tied-plans/original-developer-mirror/PLAN.md) — generalized naming and TIED-wide facet catalog.

**Runtime boundary:** Docs-only on the **target implementation repo** — no REQ/ARCH/IMPL mint, no `src/` edits, no secrets or connection-string literals, no modality weakening in existing prose.

---

## Refine — RESOLVE and depth

| Field | Value |
| --- | --- |
| `profile_depth` / `depth_tier` | **minimal** |
| `gate_policy` | **advisory** |
| Adversarial inquiry | **not_applicable** at store build — bootstrap + static contracts (parity with [REQ-TIED_WORKFLOW_VISUALIZATION_SKILL](../REQ-TIED_WORKFLOW_VISUALIZATION_SKILL/)) |
| Sponsor intent | After `tied-install`, every client can author a **technical-writer-grade** whole-repo overview using **shape, color, texture, frequency** (multi-channel encoding) plus **`dom.*`** diagram palette; inherited guide + seventh standalone skill |
| **Reversible defaults** | Output file `docs/PROJECT_OVERVIEW.md`; README subsection title **Project overview** |
| **Costly choice (defer unless sponsor opts in)** | Checklist slug blocking `verification-gate`; promoting `@readme-information-architecture` to clients; automated doc quality linter CLI |

### Jev / plan-process adjuncts

- **Jev plan-skills adjunct:** skipped — no credential or high-risk MCP surface in store build.
- **Plan process tools adjunct:** skipped — scope is manifest + docs + skill static contract.

### RESOLVE charter (names only)

| Term | Meaning |
| --- | --- |
| **project overview skill** | Bundled install at `.cursor/skills/project-overview`; store source `tools/bundled-project-overview-skill/` |
| **PROJECT_OVERVIEW document** | Client-repo `docs/PROJECT_OVERVIEW.md` — whole-system maintainer brief, not operator install steps |
| **README spine** | Root `README.md` install/usage/commands unchanged except **Project overview** link subsection |
| **TIED mirror table** | Five-row map: Intent / Structure / Behavior / Evidence / Meta → repo paths (spotlightd §8 pattern) |
| **visual channel** | Encoding dimension: **shape** (diagram topology), **color** (`dom.*` fills/strokes), **texture** (stroke style, table banding, monospace blocks), **frequency** (count/rhythm of figures and tables) |
| **Layer A / Layer B** | Optional brownfield timeline: sponsor-shipped product arc vs follow-on test/TIED/maintainability work |

### vs workflow-visualization

| Dimension | `@workflow-visualization` | `@project-overview` |
| --- | --- | --- |
| Primary file | `docs/<project>-workflows.md` | `docs/PROJECT_OVERVIEW.md` |
| Question answered | What **flows** run (inventory, integrations) | What **is** the repo (product + TIED layout + evidence) |
| When | After EDPC comprehension or static workflow scan | Early repo setup — post-install, pre-first REQ |
| TIED topology | Cited in workflow prose | **Fig 6** mandatory: `crates/` or product root vs `tied-project/` vs `tied-bundle/` |
| README | May create `docs/README.md` | **Only** link subsection on root README |

---

## Intent

Register a **seventh** standalone client skill (after xlate, unblock, handoff, clear-workspace, feedback, workflow-visualization) plus an inherited methodology guide and template so agents and sponsors produce **`docs/PROJECT_OVERVIEW.md`** with six default Mermaid figures, mirror table, and visual-encoding legend — complementing [documentation-principles](../../../tied-bundle/docs/documentation-principles.md) and [visual-encoding-standards](../../../docs/visual-encoding-standards.md) without replacing them.

```mermaid
flowchart TB
  subgraph inherit [MethodologyInherit]
    Guide[client_project_overview_writing_md]
    Template[project_overview_v1_template_md]
  end
  subgraph runtime [ClientRepoRuntime]
    Skill[projectOverviewSkill]
    Overview[docs_PROJECT_OVERVIEW_md]
    Readme[README_link_subsection]
  end
  Install[tied_install] --> inherit
  Sponsor["@project-overview"] --> Skill
  Guide --> Sponsor
  Template --> Skill
  Skill --> Overview
  Skill --> Readme
```

---

## TIED stack (mint at build-plan)

| Layer | Token |
| --- | --- |
| REQ | **REQ-TIED_CLIENT_PROJECT_OVERVIEW_SKILL** |
| ARCH | **ARCH-TIED_CLIENT_PROJECT_OVERVIEW_SKILL_BOUNDARY** — vs workflow-viz, vs readme-IA skill, vs TIED writes |
| IMPL | **IMPL-TIED_CLIENT_PROJECT_OVERVIEW_SKILL** — manifest, guide, template, `SKILL.md`, `reference.md`, tests |
| PROC | **PROC-TIED_CLIENT_PROJECT_OVERVIEW** — checklist cross-link only (single paragraph in `processes.md`; no separate PROC detail file unless gate demands) |

**Manifest rows (target):**

```json
{ "skillName": "project-overview", "storeDir": "tools/bundled-project-overview-skill" }
```

`DOCS_TO_COPY`: `client-project-overview-writing.md`

`METHODOLOGY_TEMPLATES_TO_COPY`: `project-overview.v1.template.md`

**Cross-refs:** [REQ-TIED_CLIENT_BOOTSTRAP_SKILLS], [REQ-PROMPT_TYPE_GLOBAL_SKILLS], [REQ-TIED_BROWNFIELD_INTENT_ELEVATION] (consumer-only), [REQ-TIED_WORKFLOW_VISUALIZATION_SKILL] (sibling skill).

---

## Frozen outline — `docs/PROJECT_OVERVIEW.md`

Section order is **frozen** for `@build-plan` skill/reference unless another `@refine-plan` pass reopens it.

| § | Heading | Purpose |
| --- | --- | --- |
| 1 | Preface | Audience, what this doc is / is not, relation to README |
| 2 | What this project does | Problem, user promises, trust boundaries (product intent) |
| 3 | Project map | **Fig 1** — modules/packages + on-disk or config/state paths |
| 4 | Primary runtime path | **Fig 2** — sequence or flow for the main operator journey |
| 5 | Classification or domain rules | **Fig 3** — decision flow when applicable; else “not applicable” one line + skip figure only if truly N/A (skill must justify in preservation report) |
| 6 | Product timeline (optional) | **Layer A** — shipped arc; omit with explicit line if greenfield |
| 7 | Engineering follow-on (optional) | **Fig 4** — structural refactor arc; **Fig 5** — test/evidence pyramid; **Layer B** |
| 8 | TIED mirror | Table: Intent / Structure / Behavior / Evidence / Meta → repo paths |
| 9 | What lives under `tied-project/` | **Fig 6** — product vs client YAML vs read-only `tied-bundle/` |
| 10 | Verify today | Commands the maintainer can run now (honest counts) |
| 11 | Appendix | File map, glossary, links to plans/EDPC (no secrets) |

---

## Frozen glossary (use in guide + template)

| Term | Meaning |
| --- | --- |
| **PROJECT_OVERVIEW** | Canonical filename `docs/PROJECT_OVERVIEW.md` on client repos |
| **Mirror row** | One of Intent, Structure, Behavior, Evidence, Meta |
| **dom.*** | Semantic fill/stroke domain from [visual-encoding-domains.md](../../../tied-project/vocab/visual-encoding-domains.md) |
| **Palette block** | Copy-paste Mermaid `classDef` from [visual-encoding-standards](../../../docs/visual-encoding-standards.md) |
| **Preservation mode** | Default **strict** — skill must not remove README sections or weaken modality |

---

## Mermaid inventory (six figures default)

| ID | § | Type | Visual channels | Content |
| --- | --- | --- | --- | --- |
| Fig 1 | 3 | `flowchart TB` | shape + color (`dom.tiedCorpus` / product hue) | Product modules and data stores |
| Fig 2 | 4 | `sequenceDiagram` | shape + frequency (one primary path) | Main request/command lifecycle |
| Fig 3 | 5 | `flowchart TD` | shape + texture (stroke for branches) | Domain rule or state machine; or N/A |
| Fig 4 | 7 | `flowchart LR` | shape + texture (dashed = historical) | Before/after structural change when Layer B exists |
| Fig 5 | 7 | `flowchart TB` + table | frequency (counts) | Test pyramid with numeric row |
| Fig 6 | 9 | `flowchart TB` | color (`dom.*` regions) | `src` or product tree, `tied-project/`, `tied-bundle/` |

**Mermaid rules:** no spaces in node IDs; quote edge labels when needed; no `click`; no custom theme CSS; include `%% palette: client-project-overview-writing.md` comment and legend sentence pairing **domain id + label**.

**Color gate:** When GitHub rendering is default, use light fills from `visual-encoding-standards.md`; never hue-only meaning ([informative-color-coding](../../../.cursor/skills/informative-color-coding/SKILL.md) accessibility gate).

---

## Methodology guide sections (target)

1. README vs PROJECT_OVERVIEW split
2. Technical writing checklist (points to documentation-principles §1–§10)
3. TIED facet coverage checklist (§ frozen outline)
4. Visual channel matrix (shape / color / texture / frequency) with examples
5. When to invoke `@project-overview` vs read guide only
6. Relationship to `@workflow-visualization`, brownfield intent elevation, EDPC
7. Self-check before marking overview “done”

---

## Skill procedure (target SKILL.md outline)

1. **Strip prefix** — parse `output_path` (default `docs/PROJECT_OVERVIEW.md`), `assess_only`, `renderer: github`.
2. **Scope target repo** — implementation root; optional `tied_config_get_base_path` when MCP present (no YAML writes).
3. **Resolve inputs (read-only)** — sponsor paths; `package.json` / `Cargo.toml` / `pyproject.toml` name; optional `tied-project/working/*/evidence/edpc/` and reports (same order as workflow-viz, thinner).
4. **Bounded static read** — `src/`, `crates/`, root manifests, existing `tied-project/` indexes (read-only), test layout; record baseline note (**no automatic git** unless sponsor pasted context).
5. **Compose** — fill template; apply facet checklist; ensure six figures or document justified omissions in preservation report.
6. **README patch** — insert or update **Project overview** subsection only; preserve all other bytes where possible.
7. **Deliverables** — preservation report, list of figures, suggest `@workflow-visualization` if workflow inventory still thin.
8. **Summarize** — paths touched, verification commands cited.

Full steps in `reference.md` (Phases 1–6: discover → encode → draft → visuals → README link → validate).

---

## Process hooks (build-plan)

| Hook | Action |
| --- | --- |
| [client-development-index.md](../../../tied-bundle/docs/client-development-index.md) | Scenario **Initial repo overview** |
| [routing.md](../../../tied-project/vocab/routing.md) | Row: project overview, PROJECT_OVERVIEW, technical writing, dom palette |
| [project-operations-mcp.md](../../../tied-project/vocab/project-operations-mcp.md) | `/project-overview` preferred terms |
| Checklist | New advisory slug **`client-project-overview`** — goals: `docs/PROJECT_OVERVIEW.md` + README link after `tied-install`; `start_at` optional branch from session-bootstrap; **not** blocking verification-gate |
| [README.md](../../../README.md) | **Getting started with a new client project** — step 4 bullet |
| [bundled-session-handoff-skill/SKILL.md](../../../tools/bundled-session-handoff-skill/SKILL.md) | Optional Do next after install |
| [brownfield-client-doc-stack-contract.test.ts](../../../mcp-server/src/e2e/brownfield-client-doc-stack-contract.test.ts) | Assert `client-project-overview-writing.md` in `DOCS_TO_COPY` |

---

## Build-plan execution order

1. RED: extend `client-skills-catalog.test.mjs` (expect **7** skills); add `project-overview-skill.test.ts`; update `feedback-skill.test.ts` name array if present.
2. GREEN: guide, template, skill bundle, manifest, vocab, checklist slug, README bullet.
3. Mint REQ/ARCH/IMPL (+ optional PROC paragraph); pseudocode sidecar for IMPL.
4. `tied_validate_consistency`; persist CITDP to `tied-project/citdp/` on close-out.

---

## Risks

| ID | Risk | Tier | Mitigation |
| --- | --- | --- | --- |
| R-001 | Skill rewrites README beyond link subsection | Costly | Reference invariants; contract test greps forbidden patterns |
| R-002 | Palette drift vs `dom.*` registry | Reversible | Guide cites visual-encoding-standards; template embeds palette comment |
| R-003 | Confusion with DEVELOPER_MIRROR naming | Reversible | Glossary: PROJECT_OVERVIEW is canonical; mirror table is a section name |
| R-004 | Figure count pressure on tiny repos | Reversible | Preservation report allows justified Fig 3/4 skip |
| R-005 | Checklist bloat | Reversible | Advisory slug only |

---

## Handoff

**plan_phase:** `pre-implementation`

**Do next:** `@build-plan` on this working folder.