# Diagram Design × TIED — refined plan (pass 1)

| Field | Value |
| --- | --- |
| **Working token** | `DOC-DIAGRAM-DESIGN-COMPARISON` (outreach doc bundle; **no REQ mint**) |
| **Refined** | 2026-11-21 |
| **Source** | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) — read-only GitHub API |
| **Evidence** | [evidence/url-fetch-receipt.md](./evidence/url-fetch-receipt.md) — themes only |
| **Process** | [@external-service-comparison](../../../tools/bundled-prompt-type-skills/external-service-comparison/SKILL.md) |
| **Tracker** | [checklist-tracker-refine.yaml](./checklist-tracker-refine.yaml) |

**Sibling pattern:** [google-agent-skills-vs-tied-agent-management.md](../../../docs/comparisons/google-agent-skills-vs-tied-agent-management.md) (skill product CI); [meta-astryx-design-system-vs-tied-agent-management.md](../../../docs/comparisons/meta-astryx-design-system-vs-tied-agent-management.md) (visual brand + agent init).

---

## Distinct from

| Sibling | Owns | This bundle owns |
| --- | --- | --- |
| Google Agent Skills × TIED | Multi-org skill catalog eval gates | **Single-skill** editorial diagram **output** (HTML/SVG) across hosts |
| Meta Astryx × TIED | React DS + vibe tests for UI codegen | **Schematic** diagrams for architecture/process, not component library |
| Traefik × TIED | Harness/platform seam | **Optional consumer skill** vs TIED **methodology-diagrams** (Mermaid in bundle) |
| Persante SDD × TIED | Wiki spec/tasks in repo | **Visual types** for comms; not REQ detail replacement |
| `/visualize` (Cursor skill) | In-transcript tables/Mermaid/HTML | **Shippable `.html` artifacts** + brand profiles |

**Wave 3:** **Defer** unless sponsor scopes operator doc (when to use Diagram Design vs `methodology-diagrams.md` / `/visualize`) or scoped **`add-feature`**.

---

## Implement

| Artifact | Action |
| --- | --- |
| `docs/comparisons/cathrynlavery-diagram-design.md` | Wave 1 stub |
| `docs/comparisons/cathrynlavery-diagram-design-vs-tied-agent-management.md` | Wave 2 (14 sections) |
| `.gitignore` | Two `!docs/comparisons/…` lines |

**Verification:** claim labels, section parity, no REQ mint, no README paste, anti-pattern “paste vendor article” present.