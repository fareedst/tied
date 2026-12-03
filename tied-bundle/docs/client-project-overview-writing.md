# Client project overview writing guide

**Audience:** Sponsors, maintainers, and agents on a **TIED client** after `tied-install`.

**Purpose:** Author **`docs/PROJECT_OVERVIEW.md`** like a technical writer: multi-channel visuals, TIED facet coverage, and a **README** pointer only. Compose with [documentation-principles.md](documentation-principles.md); do not duplicate that file wholesale.

**Skill:** `@project-overview` (bundled). **Template:** [project-overview.v1.template.md](../templates/project-overview.v1.template.md).

**Related:** [visual-encoding-standards.md](../../docs/visual-encoding-standards.md) · [visual-encoding-domains.md](../../tied-project/vocab/visual-encoding-domains.md) · [client-development-index.md](client-development-index.md) · `@workflow-visualization` (workflow hub, not whole-repo overview).

---

## README vs PROJECT_OVERVIEW

| Document | Responsibility |
| --- | --- |
| **README.md** | Install, commands, configuration, day-to-day operator path |
| **docs/PROJECT_OVERVIEW.md** | Whole-system mental model: product, evidence, TIED layout, optional history |

Add a **Project overview** subsection on the README with one short paragraph and a relative link to `docs/PROJECT_OVERVIEW.md`. Do not relocate install steps into the overview.

---

## When to write

1. After **`tied-install`** and MCP base-path check (`tied_config_get_base_path`).
2. Before the first product **REQ** or large brownfield promotion.
3. After major structural change — refresh overview in the same pass as **user-facing-release-notes** when policy requires it.

Checklist slug **`client-project-overview`** is **advisory** — it does not block verification-gate.

---

## TIED facets to cover

Use the frozen section order in the template. At minimum explain:

| Facet | What to show |
| --- | --- |
| Product intent | Problem, user promises, trust boundaries |
| Structure | Modules, packages, on-disk or state paths (**Fig 1**) |
| Runtime | Primary operator journey (**Fig 2** sequence or flow) |
| Domain rules | Decision flow when applicable (**Fig 3**); else one honest N/A line |
| History (optional) | Layer A product arc; Layer B tests/TIED follow-on (**Fig 4–5**) |
| **TIED mirror** | Table: Intent / Structure / Behavior / Evidence / Meta → repo paths |
| TIED layout | **`tied-project/`** vs read-only **`tied-bundle/`** (**Fig 6**) |
| Verify | Commands and counts the maintainer can run today |

---

## Visual channels

Pair **domain id + label** in legends. Hue alone is never sufficient.

| Channel | Use in PROJECT_OVERVIEW |
| --- | --- |
| **Shape** | `flowchart TB` for topology; `sequenceDiagram` for timing; `flowchart LR` for before/after |
| **Color** | `dom.*` fills and strokes from [visual-encoding-standards.md](../../docs/visual-encoding-standards.md); include `%% palette:` comment in Mermaid blocks |
| **Texture** | Solid vs dashed edges (historical or unverified); table banding; monospace for paths and commands |
| **Frequency** | Default **six** Mermaid figures; numeric test pyramid table (**Fig 5**) |

**Accessibility:** Categories must remain separable without color (shape, stroke, or label). See informative-color-coding skill in the methodology store for the full gate.

**Mermaid:** No spaces in node IDs; quote edge labels when needed; no `click`; no custom theme CSS that breaks GitHub dark mode.

---

## vs workflow-visualization

| | `@project-overview` | `@workflow-visualization` |
| --- | --- | --- |
| File | `docs/PROJECT_OVERVIEW.md` | `docs/<project>-workflows.md` |
| Question | What is this repo? | What flows run? |
| When | Early repo setup | After EDPC or static workflow scan |

Run project overview first when both are needed.

---

## Self-check (before done)

Answer per [documentation-principles.md](documentation-principles.md) §10, plus:

1. README link subsection exists and install content is intact.
2. Six figures present or omissions documented in the skill preservation report.
3. Mirror table maps all five rows to real paths.
4. No secrets, connection strings, or unverified claims marked as fact.

---

## Invocation

```text
@project-overview
@project-overview assess_only
@project-overview docs/PROJECT_OVERVIEW.md
```

Read [tools/bundled-project-overview-skill/reference.md](../../tools/bundled-project-overview-skill/reference.md) in the methodology store for the full procedure.