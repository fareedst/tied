# [REQ-TIED_VISUALIZATION_REPORT_BACKLOG] Visualization and report implementation backlog

| Field | Value |
| --- | --- |
| **request_token** | `REQ-TIED_VISUALIZATION_REPORT_BACKLOG` |
| **working_slug** | `tied-project/working/REQ-TIED_VISUALIZATION_REPORT_BACKLOG/` |
| **Linked Cursor plan** | `/Users/fareed/.cursor/plans/viz_report_catalog_backlog_5f19ed00.plan.md` |
| **CITDP** | [CITDP-REQ-TIED_VISUALIZATION_REPORT_BACKLOG.yaml](CITDP-REQ-TIED_VISUALIZATION_REPORT_BACKLOG.yaml) |
| **Tracker** | [checklist-tracker.yaml](checklist-tracker.yaml) |
| **Test strategy** | [test-strategy.md](test-strategy.md) |
| **depth_tier** | `minimal` |
| **gate_policy** | `advisory` |
| **profile_depth** | `not_measured` |
| **plan_phase** | `closed` (P1b shipped gate committed) |
| **refine_pass** | 2 (2026-12-04) |

---

## 1. Refine (Touchpoint 1 — RESOLVE)

### Intent authority

- **Sponsor intent:** Maintain a **prioritized implementation backlog** of visualizations and reports for the stdd reference client, **populated from existing artifacts**, without duplicating the closed non-TIED [CATALOG.md](../../non-tied-plans/code-understanding-presentation-catalog/CATALOG.md) inventory.
- **RESOLVE charter:** Backlog row ids (`VRB-*`), slice order, and validator shape may change; intent authority stays **operability over comprehension proof**.

### RESOLVE table

| Informal | Canonical surface |
| --- | --- |
| Visualization/report catalog | **CATALOG.md** (inventory, non-TIED) + **IMPLEMENTATION-BACKLOG.md** (queue, TIED-owned patch) |
| Suggestions | Backlog rows with `status: suggested` |
| Shipped vs partial | `evidence_path` resolves + sponsor doc coverage matrix |
| Workflow perspectives A–I | [reference.md](../../../tools/bundled-workflow-visualization-skill/reference.md) ids |

**PRELOAD:** [edpc-comprehension.md](../../vocab/edpc-comprehension.md), [project-operations-mcp.md](../../vocab/project-operations-mcp.md), [visual-encoding-domains.md](../../vocab/visual-encoding-domains.md).

### Dogfood reality check (refine pass 1)

| Artifact | Observed state | Backlog implication |
| --- | --- | --- |
| [docs/stdd-workflows.md](../../../docs/stdd-workflows.md) | Workflow inventory + **A1–A4, B3, B4, G1, F1, I1, I4**, W1–W6 | `@workflow-visualization` → **`partial`**, not greenfield |
| `docs/PROJECT_OVERVIEW.md` | **Absent** | `@project-overview` → **`suggested`** P1 |
| [CATALOG.md](../../non-tied-plans/code-understanding-presentation-catalog/CATALOG.md) | Closed 2026-12-04 | Stable inventory; link-only patch |
| [multi-language-client-implementation.md](../../../tied-bundle/docs/multi-language-client-implementation.md) | Tri-spine guide shipped; dogfood REQ **Implemented** | Polyglot **presentation** rows **`gap`** P3; compose with parent guide — no duplicate spine docs |

### Consequence ladder (refine locks)

| Choice | Ladder | Decision |
| --- | --- | --- |
| Canonical inventory home | Reversible | **Keep** non-TIED `CATALOG.md` (sponsor lock) |
| Backlog file beside catalog slug | Reversible | **`IMPLEMENTATION-BACKLOG.md`** same folder |
| Mint REQ for validator traceability | Costly | **Done** refine pass 2 |
| P1 completes all workflow perspectives | Costly | **Do not** — bounded gap closure (see §4) |
| Promote CATALOG to `tied-bundle/docs/` | Costly | **Defer** |
| MCP catalog browser | Costly | **Out of scope** v1 |

### Refine pass 2 (2026-12-04)

| Topic | Resolution |
| --- | --- |
| **TIED stack** | `REQ-TIED_VISUALIZATION_REPORT_BACKLOG`, `ARCH-TIED_VISUALIZATION_REPORT_BACKLOG`, `IMPL-TIED_VISUALIZATION_REPORT_BACKLOG` minted; pseudo-code sidecar validated |
| **Tracker / CITDP** | [checklist-tracker.yaml](checklist-tracker.yaml), [CITDP-REQ-TIED_VISUALIZATION_REPORT_BACKLOG.yaml](CITDP-REQ-TIED_VISUALIZATION_REPORT_BACKLOG.yaml) |
| **Backlog document tiers** | §3.1 — Machine/MCP, Sponsor/skills, Long-term waves (single file, three `##` sections) |
| **Index cross-link** | Insert Quick reads row after **EDPC methodology** in [client-development-index.md](../../../tied-bundle/docs/client-development-index.md) |
| **Slice 0 at build** | RED test only — token mint **done** at refine pass 2 |

### Jev / plan-process adjuncts

- **Jev plan-skills adjunct:** skipped — no credential surface.
- **Plan process tools adjunct:** skipped — read-only inventory sufficient for refine.

---

## 2. Problem and compose contract

[CATALOG.md](../../non-tied-plans/code-understanding-presentation-catalog/CATALOG.md) answers **what can be generated** and **proof boundaries**. Operators still lack one **prioritized queue** tying:

- Machine JSON families (§4.1)
- MCP live surfaces (§4.2)
- Sponsor Markdown/skills (§5)
- Harness catalogs and comparison viz siblings

**Compose-don’t-replace:** Backlog rows cite REQ tokens and paths; schema bodies stay indexed-only per catalog PLAN.

```mermaid
flowchart LR
  catalog[CATALOG inventory]
  backlog[IMPLEMENTATION_BACKLOG]
  validator[backlog validate script]
  skills[project_overview workflow_viz]
  catalog --> backlog
  backlog --> validator
  backlog --> skills
```

---

## 3. Deliverables

| Artifact | Path | Owner |
| --- | --- | --- |
| Implementation backlog | [IMPLEMENTATION-BACKLOG.md](../../non-tied-plans/code-understanding-presentation-catalog/IMPLEMENTATION-BACKLOG.md) | This REQ |
| Catalog navigation patch | `CATALOG.md` §1 + §8 | Minimal link paragraph |
| Validator | `tools/bootstrap/lib/visualization-report-backlog-validate.mjs` + unit test | IMPL slice |
| Methodology cross-link | `tied-bundle/docs/client-development-index.md` one bullet | Discoverability |

### 3.1 `IMPLEMENTATION-BACKLOG.md` section tiers

One committed file; validator scans **all** tables that use the frozen column header from §4.

| Section | Row sources | Typical `priority` |
| --- | --- | --- |
| **Machine and MCP** | CATALOG §4.1–4.3 | P0 populate |
| **Sponsor and skills** | CATALOG §5, workflow perspectives, harness catalogs | P1 dogfood |
| **Long-term waves** | CG-* gaps, comparison viz, polyglot P3 | P2–P3 |

Appendix: **Perspective coverage matrix** (stdd vs reference.md) — mirrors §4 table; not gate-blocking.

**Tokens:** REQ/ARCH/IMPL **minted** refine pass 2 (see [IMPL pseudo-code](../../../tied-project/implementation-decisions/IMPL-TIED_VISUALIZATION_REPORT_BACKLOG-pseudocode.md)).

**Related REQ:** `REQ-TIED_META_HUB_REPRESENTATION`, `REQ-TIED_WORKFLOW_VISUALIZATION_SKILL`, `REQ-TIED_CLIENT_PROJECT_OVERVIEW_SKILL`, `REQ-TIED_CORPUS_COMPREHENSION`, `REQ-TIED_SOURCE_GRAPH_COMPREHENSION`, `REQ-EVIDENCE_CHAIN_REPORT`, `REQ-TIED_EDPC_COMPREHENSION`, `REQ-TIED_MULTI_LANGUAGE_CLIENT` (P3 rows only).

---

## 4. Backlog row schema (frozen for validator)

Markdown table columns (exact header row for parser):

`id` · `title` · `class` · `status` · `priority` · `generator` · `evidence_path` · `owner` · `proof_note`

| `class` | Meaning |
| --- | --- |
| `machine_json` | Receipt/index under `tied-bundle/reports/` or working evidence |
| `mcp_live` | Tool output without committed path |
| `sponsor_markdown` | `docs/` or skill-generated hub |
| `harness_catalog` | Agent harness evaluation catalogs |
| `comparison_viz` | `docs/comparisons/` visual plans |

| `status` | Meaning |
| --- | --- |
| `shipped` | Evidence path exists and matches generator claim |
| `partial` | Generator exists; dogfood incomplete |
| `suggested` | Catalog/skill defines; not dogfooded on stdd |
| `gap` | Known limitation (CG-* or polyglot spine) |

### Population sources (build pass 1)

1. CATALOG §4.1–4.3 → machine/MCP rows (`shipped` when tool + schema id in repo).
2. CATALOG §5 + file check → `PROJECT_OVERVIEW` **suggested**; `stdd-workflows` **partial**.
3. Workflow [reference.md](../../../tools/bundled-workflow-visualization-skill/reference.md) → one row per perspective id; mark **partial** when section exists in `stdd-workflows.md` (see coverage matrix below).
4. [comprehension-gap-backlog.md](../REQ-TIED_META_HUB_REPRESENTATION/evidence/reports/comprehension-gap-backlog.md) CG-1..4 → `gap`.
5. Harness catalogs under `docs/agent-harness-evaluation/catalogs/` → `shipped`.
6. EDPC exemplar maps under `DOC-STDD-TIED-PROJECT-BROWNFIELD` → `partial` until refresh.
7. Non-TIED [tied-vs-external-services-visual-comparison](../../non-tied-plans/tied-vs-external-services-visual-comparison/PLAN.md) → `suggested` P2.
8. Evidence chain templates (REQ-EVIDENCE_CHAIN_REPORT) → `shipped`/`partial` per template path audit.

**Target row count:** ~60–90 rows.

### stdd workflow perspective coverage matrix (refine)

| Reference id | In `stdd-workflows.md`? | Initial backlog `status` |
| --- | --- | --- |
| A1–A4 | Yes | `partial` (hub exists) |
| B3, B4 | Yes | `partial` |
| B1, B2 | No | `suggested` P1 (B1 declared deployment) |
| G1 | Yes (config plane) | `partial` |
| G2, G3 | No | `suggested` P2 |
| F1 | Yes | `partial` |
| F2–F4 | No | `suggested` P2 |
| D1–D6 | Partial via W* flows only | `suggested` P1–P2 (D1 MCP plane) |
| E1–E4 | No | `suggested` P2 |
| H1, H2 | No | `suggested` P3 (no product UI) |
| I1, I4 | Yes | `partial` |
| I2, I3 | No | `suggested` P1 |

---

## 5. Phased slices (`@build-plan`)

### Slice 0 — RED scaffold

- ~~Mint REQ/ARCH/IMPL~~ (done refine pass 2).
- Add failing `visualization-report-backlog-validate.test.mjs` referencing missing `IMPLEMENTATION-BACKLOG.md`.

### Slice P0 — Populate and wire

| VRB id | Action |
| --- | --- |
| VRB-P0-01 | Author `IMPLEMENTATION-BACKLOG.md` (full population + coverage matrix appendix) |
| VRB-P0-02 | Patch `CATALOG.md` links |
| VRB-P0-03 | `visualization-report-backlog-validate.mjs` + unit test |
| VRB-P0-04 | `client-development-index.md` Quick reads row: **Comprehension presentation backlog** → `IMPLEMENTATION-BACKLOG.md` + CATALOG (after EDPC methodology row) |

### Slice P1 — Bounded dogfood (first close-out target)

| VRB id | Action |
| --- | --- |
| VRB-P1-01 | `@project-overview` → `docs/PROJECT_OVERVIEW.md` |
| VRB-P1-02 | Expand `stdd-workflows.md`: **B1**, **D1**, **I2**, **I3**; one-line omissions for H* |
| VRB-P1-03 | Refresh corpus-map exemplar row; update statuses |

**Out of P1:** Full D*/E* suite; comparison scatter (P2); polyglot source-graph viz (P3).

### Slice P1b — P1 backlog shipped gate (`@build-plan` 2026-12-04)

| VRB id | Action |
| --- | --- |
| VRB-P1b-01 | `assertSponsorSkillsP1Shipped` + test **P1-S3** |
| VRB-P1b-02 | EDPC exemplar baseline sync (corpus-map, code-to-token, stdd-workflows hub) |
| VRB-P1b-03 | Promote all **Sponsor and skills** `priority: P1` rows to `shipped`; close-out |

### Slice P2+ — Long-term waves

| Wave | Items |
| --- | --- |
| P2 | `@non-tied-build` external-services visual comparison; optional perspective-diff script; PROGRAM rows for CG-* |
| P3 | Polyglot presentation rows per [multi-language-client-implementation.md](../../../tied-bundle/docs/multi-language-client-implementation.md); machine registry YAML only if PROGRAM needs import |

---

## 6. Test strategy

See [test-strategy.md](test-strategy.md).

---

## 7. Handoff

**plan_phase:** `closed`

**Do next:** P2+ waves optional. P1 Sponsor/skills rows enforced by P1-S3.

**Build evidence:** `tools/bootstrap/lib/visualization-report-backlog-validate.test.mjs` green; gates under `gates/`.