---
name: project-overview
description: "Author docs/PROJECT_OVERVIEW.md with technical-writer structure, TIED mirror table, dom.* Mermaid palette, and six default figures; add README Project overview link only. Use after tied-install via /project-overview or @project-overview. Docs-only: no TIED writes, no src edits."
disable-model-invocation: true
---

# project-overview

**Audience:** sponsor or maintainer establishing an early **whole-repo** overview on a TIED client.

Explicit invocation only (`/project-overview`, `@project-overview`).

[REQ-TIED_CLIENT_PROJECT_OVERVIEW_SKILL] · [REQ-TIED_CLIENT_BOOTSTRAP_SKILLS]

## Boundaries

| Surface | Role |
|---------|------|
| **`@project-overview`** | Writes `docs/PROJECT_OVERVIEW.md` and minimal README link on the **target implementation repo** |
| **Guide** | [client-project-overview-writing.md](../../tied-bundle/docs/client-project-overview-writing.md) (inherited on client refresh) |
| **`@workflow-visualization`** | Workflow hub later; does not replace PROJECT_OVERVIEW |
| **`@readme-information-architecture`** | Store-only; not installed on disposable clients |

**Runtime prohibitions:** Do not mint REQ/ARCH/IMPL; do not edit `src/`; do not rewrite README beyond the **Project overview** link subsection; do not paste secrets or connection strings.

## Procedure

1. **Strip prefix** — Parse `output_path` (default `docs/PROJECT_OVERVIEW.md`), `assess_only`, `renderer: github`.
2. **Scope target repo** — implementation root; optional `tied_config_get_base_path` when MCP present (no YAML writes).
3. **Resolve inputs (read-only)** — sponsor paths; package manifests; optional `tied-project/working/*/evidence/edpc/` and reports (thinner than workflow-viz); bounded static read of product tree and `tied-project/` indexes.
4. **Compose** — Fill [project-overview.v1.template.md](../../tied-bundle/templates/project-overview.v1.template.md); frozen sections per [reference.md](./reference.md); **TIED mirror** table and six figures unless preservation report documents justified skip.
5. **README patch** — Insert or update **Project overview** subsection: one paragraph + link to `docs/PROJECT_OVERVIEW.md` only.
6. **Deliverables** — preservation report (semantic and content fidelity); list figures; suggest `@workflow-visualization` when workflow inventory is still thin.
7. **Summarize** — paths touched, verification commands cited.

## Mermaid

- `dom.*` palette from [visual-encoding-standards.md](../../docs/visual-encoding-standards.md); legend pairs domain id + label.
- camelCase node IDs; quoted edge labels when needed.

## Related

- **Procedure (full):** [reference.md](./reference.md)
- **Template:** `tied-bundle/templates/project-overview.v1.template.md`