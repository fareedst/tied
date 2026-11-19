# Bend × TIED — refined plan (pass 1)

| Field | Value |
| --- | --- |
| **Working token** | `DOC-BEND-LANG-PROOF-LAWS-COMPARISON` (outreach doc bundle; **no REQ mint**) |
| **Refined** | 2026-11-18 |
| **Source** | [Bend](https://bend-lang.com/) — **Bend-reported** marketing + docs pointers |
| **Evidence** | [evidence/url-fetch-receipt.md](./evidence/url-fetch-receipt.md) — themes only; **no site body paste** |
| **Process** | [@external-service-comparison](../../../tools/bundled-prompt-type-skills/external-service-comparison/SKILL.md) |
| **Tracker** | [checklist-tracker-refine.yaml](./checklist-tracker-refine.yaml) |

**Sibling pattern:** [anthropic-llm-formal-verification-vs-tied-agent-management.md](../../../docs/comparisons/anthropic-llm-formal-verification-vs-tied-agent-management.md) (proof checker vs TIED gates); [dave-farley-spec-must-be-executable-vs-tied-agent-management.md](../../../docs/comparisons/dave-farley-spec-must-be-executable-vs-tied-agent-management.md) (executable intent).

---

## Distinct from

| Sibling | Owns | This bundle owns |
| --- | --- | --- |
| Anthropic FV × TIED | Rocq/Verus research appendix, binary theorems | **Product language** with `LAWS.bend` / `PROOF.bend` and AGENTS.md operator hook |
| Farley / Tornhill × TIED | Executable **tests** as spec | **Theorem-oriented** type checker blocking merge |
| Hide This × TIED | Supply-chain content-addressed graph | **In-repo law files** tied to proof obligations on generated code |
| AI-SDLC factory × TIED | Protected Gherkin/spec trees | Bend **syntax + parallel runtime** as implementation medium |
| Open Ontologies × TIED | OWL/SHACL validation | Dependent-type **laws**, not ontology shapes |

**Wave 3:** **Defer** REQ unless sponsor scopes `add-feature` for Bend toolchain in a client repo.

---

## Implement

| Artifact | Action |
| --- | --- |
| `docs/comparisons/bend-lang-proof-laws-language.md` | Wave 1 stub |
| `docs/comparisons/bend-lang-proof-laws-language-vs-tied-agent-management.md` | Wave 2 (14 sections) |
| `.gitignore` | Two `!docs/comparisons/…` lines |

**Verification:** claim labels, section parity, no REQ mint, no article body in repo, anti-pattern “paste vendor article” present.