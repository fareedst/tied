# RepoPact Core × TIED — refined plan (pass 1)

| Field | Value |
| --- | --- |
| **Working token** | `DOC-REPOPACT-CORE-COMPARISON` (outreach doc bundle; **no REQ mint**) |
| **Refined** | 2026-11-21 |
| **Source** | [ForgeWireLabs/repopact-core](https://github.com/ForgeWireLabs/repopact-core) — read-only GitHub API |
| **Evidence** | [evidence/url-fetch-receipt.md](./evidence/url-fetch-receipt.md) — themes only |
| **Process** | [@external-service-comparison](../../../tools/bundled-prompt-type-skills/external-service-comparison/SKILL.md) |
| **Tracker** | [checklist-tracker-refine.yaml](./checklist-tracker-refine.yaml) |

**Sibling pattern:** [persante-sdd-skills-vs-tied-agent-management.md](../../../docs/comparisons/persante-sdd-skills-vs-tied-agent-management.md) (repo-local SDD); [ai-sdlc-atdd-software-factory-vs-tied.md](../../../docs/comparisons/ai-sdlc-atdd-software-factory-vs-tied.md) (governed factory records); [open-governance-cannot-sense-vs-tied-agent-management.md](../../../docs/comparisons/open-governance-cannot-sense-vs-tied-agent-management.md) (repository governance sensing).

---

## Distinct from

| Sibling | Owns | This bundle owns |
| --- | --- | --- |
| Persante SDD × TIED | `wiki/specs/` FR/AC, ship PR | **Typed work items**, JSON lifecycle, `repopact validate` engine |
| AI-SDLC factory × TIED | Protected `spec/` tree, run records | **Governance charter + invariants + frozen surface** as first-class records |
| Farley × TIED | Executable acceptance tests essay | **Conformability corpus** + version-scoped Core semantics |
| Plannotator × TIED | Human review inbox for plans | **Work-item acceptance + evidence linkage** in-repo |
| Open governance × TILED | Cannot sense without hooks | **ROG derived index** + explicit derived-vs-source rule |
| TIED YAML MCP | `tied-project/` token graph | **RepoPact schemas** for any governed repo (not TIED-specific tokens) |
| Netflix / ontology observability × TIED | Client telemetry ontology | **Engineering governance** records, not runtime metrics graph |

**Wave 3:** **Defer** REQ unless sponsor scopes **`add-feature`** for cross-reference doc, optional client `repopact adopt` compose, or matrix row.

---

## Implement

| Artifact | Action |
| --- | --- |
| `docs/comparisons/repopact-core-repository-governance.md` | Wave 1 stub |
| `docs/comparisons/repopact-core-repository-governance-vs-tied-agent-management.md` | Wave 2 (14 sections) |
| `.gitignore` | Two `!docs/comparisons/…` lines |

**Verification:** claim labels, section parity, no REQ mint, no README paste, anti-pattern “paste vendor article” present.