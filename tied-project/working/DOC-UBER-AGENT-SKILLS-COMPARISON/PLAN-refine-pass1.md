# Uber agent skills × TIED — refined plan (pass 1)

| Field | Value |
| --- | --- |
| **Working token** | `DOC-UBER-AGENT-SKILLS-COMPARISON` (outreach doc bundle; **no REQ mint**) |
| **Refined** | 2026-11-26 |
| **Source** | [Uber Engineering Blog](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/) (2026-11-23) |
| **Evidence** | [evidence/url-fetch-receipt.md](./evidence/url-fetch-receipt.md) — themes only |
| **Process** | [@external-service-comparison](../../../tools/bundled-prompt-type-skills/external-service-comparison/SKILL.md) |
| **Tracker** | [checklist-tracker-refine.yaml](./checklist-tracker-refine.yaml) |

## Distinct from

| Sibling | Owns | This bundle owns |
| --- | --- | --- |
| [Google Agent Skills × TIED](../../../docs/comparisons/google-agent-skills-vs-tied-agent-management.md) | Release gates, semver, eval suites for a skill catalog | Runtime **cost, trajectory, and error-recovery** lessons from a marketplace |
| [Persante SDD × TIED](../../../docs/comparisons/persante-sdd-skills-vs-tied-agent-management.md) | Wiki spec skills | Skill **authoring structure** and eval mix |
| [Cursor harness × TIED](../../../docs/comparisons/cursor-harness-engineering-vs-tied-agent-management.md) | Harness telemetry | Per-invocation **cost attribution** and papercut-style friction reports |

**Wave 3:** **Defer** REQ unless sponsor scopes **add-feature** (for example, error-recovery sections or golden eval cases for `external-service-comparison`).

## Implement

| Artifact | Action |
| --- | --- |
| `docs/comparisons/uber-optimizing-agent-skills.md` | Wave 1 stub |
| `docs/comparisons/uber-optimizing-agent-skills-vs-tied-agent-management.md` | Wave 2 (14 sections) |
| `.gitignore` | Two `!docs/comparisons/…` lines |

**Verification:** claim labels, section parity, no REQ mint, no article paste, anti-pattern "paste vendor article" present.
