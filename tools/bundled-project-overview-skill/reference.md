# Project overview reference

Normative procedure for `@project-overview`. Version **1.0**.

## Mission

Produce **`docs/PROJECT_OVERVIEW.md`** that orients maintainers and sponsors: product, evidence, optional history, and TIED layout — with **shape, color, texture, and frequency** encoding per [client-project-overview-writing.md](../../tied-bundle/docs/client-project-overview-writing.md).

## Phases

1. **Discover** — README, manifests, product tree, `tied-project/` indexes (read-only), optional EDPC artifacts.
2. **Encode** — Choose diagram types (shape); assign `dom.*` classes (color); dashed vs solid (texture); six-figure default set (frequency).
3. **Draft** — Apply template sections 1–11 in order; do not reorder without sponsor refine.
4. **Visuals** — Paste palette comment; Fig 1–6 per inventory below.
5. **README link** — **Project overview** subsection only.
6. **Validate** — Self-check from writing guide; preservation report.

## Frozen section inventory

Sections 1–11 match the template (Preface through Appendix).

## Figure inventory

| ID | § | Type | Content |
| --- | --- | --- | --- |
| Fig 1 | 3 | `flowchart TB` | Modules + data/state paths |
| Fig 2 | 4 | `sequenceDiagram` | Primary operator journey |
| Fig 3 | 5 | `flowchart TD` | Domain rules or N/A prose |
| Fig 4 | 7 | `flowchart LR` | Optional before/after structure |
| Fig 5 | 7 | table + `flowchart TB` | Test counts |
| Fig 6 | 9 | `flowchart TB` | Product vs `tied-project/` vs `tied-bundle/` |

## README patch contract

Allowed:

- New or updated heading **Project overview** (`###` or `##` consistent with README depth).
- One short paragraph + markdown link `[Project overview](docs/PROJECT_OVERVIEW.md)`.

Forbidden:

- Removing or rewriting install, license, or usage sections.
- Changing modality (`must` → `should`) anywhere in README.

## Preservation report (output contract)

| Field | Content |
| --- | --- |
| `files_touched` | List paths |
| `figures_written` | Fig 1–6 status |
| `skipped_figures` | Id + justification |
| `readme_subsection` | line range or heading name |
| `semantic_changes` | none / list |

## vs workflow-visualization

PROJECT_OVERVIEW answers **what the repo is**; workflow hub answers **what runs**. Link from overview appendix to `docs/<project>-workflows.md` when it exists.