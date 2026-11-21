# JUXT Allium × TIED — refined plan (pass 1)

| Field | Value |
| --- | --- |
| **Working token** | `DOC-JUXT-ALLIUM-COMPARISON` (outreach doc bundle; **no REQ mint**) |
| **Refined** | 2026-11-21 |
| **Source** | [allium-lang.org](https://allium-lang.org/) · [juxt/allium](https://github.com/juxt/allium) · [juxt/allium-tools](https://github.com/juxt/allium-tools) — read-only fetch/API |
| **Evidence** | [evidence/url-fetch-receipt.md](./evidence/url-fetch-receipt.md) — themes only |
| **Process** | [@external-service-comparison](../../../tools/bundled-prompt-type-skills/external-service-comparison/SKILL.md) |
| **Tracker** | [checklist-tracker-refine.yaml](./checklist-tracker-refine.yaml) |

**Sibling pattern:** [dave-farley-spec-must-be-executable-vs-tied-agent-management.md](../../../docs/comparisons/dave-farley-spec-must-be-executable-vs-tied-agent-management.md) (executable behavioural contract); [persante-sdd-skills-vs-tied-agent-management.md](../../../docs/comparisons/persante-sdd-skills-vs-tied-agent-management.md) (harness SDD skills).

---

## Distinct from

| Sibling | Owns | This bundle owns |
| --- | --- | --- |
| Farley × TIED | Essay ATDD; markdown SDD critique | **Formal `.allium` language** + CLI structural inference + skill loop |
| Persante SDD × TIED | Wiki `spec.md` / `tasks.json` | **Behavioural rules** (`when` / `requires` / `ensures`), not FR/AC folders |
| Google EGM × TIED | Context-isolated SDD review subagents | **Spec↔code↔test** convergence loop (`/weed`, `/propagate`) |
| AI-SDLC factory × TIED | Protected `spec/` + run records | **Repo-agnostic** harness skills + optional `allium-cli` |
| TIED IMP pseudo-code | REQ→ARCH→IMPL token comments | **Product behavioural DSL** beside code, not TIED YAML |
| Google Agent Skills × TIED | Catalog skills install | **Six Allium workflows** + harness capability matrix |

**Wave 3:** **Defer** REQ unless sponsor scopes client **`add-feature`** for optional Allium compose in product repos.

---

## Implement

| Artifact | Action |
| --- | --- |
| `docs/comparisons/juxt-allium-specification-language.md` | Wave 1 stub |
| `docs/comparisons/juxt-allium-specification-language-vs-tied-agent-management.md` | Wave 2 (14 sections) |
| `.gitignore` | Two `!docs/comparisons/…` lines |

**Verification:** claim labels, section parity, no REQ mint, no README paste, anti-pattern “paste vendor article” present.