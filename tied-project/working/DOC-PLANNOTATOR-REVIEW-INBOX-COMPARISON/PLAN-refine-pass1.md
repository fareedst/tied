# Plannotator × TIED — refined plan (pass 1)

| Field | Value |
| --- | --- |
| **Working token** | `DOC-PLANNOTATOR-REVIEW-INBOX-COMPARISON` (outreach doc bundle; **no REQ mint**) |
| **Refined** | 2026-11-18 |
| **Source** | [backnotprop/plannotator](https://github.com/backnotprop/plannotator) — read-only GitHub API |
| **Evidence** | [evidence/url-fetch-receipt.md](./evidence/url-fetch-receipt.md) — themes only |
| **Process** | [@external-service-comparison](../../../tools/bundled-prompt-type-skills/external-service-comparison/SKILL.md) |
| **Tracker** | [checklist-tracker-refine.yaml](./checklist-tracker-refine.yaml) |

**Sibling pattern:** [cursor-harness-engineering-vs-tied-agent-management.md](../../../docs/comparisons/cursor-harness-engineering-vs-tied-agent-management.md) (harness loops); [persante-sdd-skills-vs-tied-agent-management.md](../../../docs/comparisons/persante-sdd-skills-vs-tied-agent-management.md) (plan/spec skills).

---

## Distinct from

| Sibling | Owns | This bundle owns |
| --- | --- | --- |
| Cursor × TIED | Fleet evals, Keep Rate, tool-reliability ops | **Sponsor-facing review UI** for plans/diffs across harnesses |
| Traefik × TIED | Harness/platform **seam** vocabulary | Local review server + hook/MCP **adjacent** to harness |
| Persante × TIED | SDD skill bundles in agent | **Interactive annotation** + inbox for multi-agent threads |
| LangChain goal × TIED | Goal/state engineering in harness | **Human approve/deny** on plans and diffs |
| Tornhill × TIED | Codebase + AI-first workflow | **Review surface** product, not analytics |
| Farley × TIED | Executable tests as spec | Visual/markup review **before** agent proceeds |

**Wave 3:** **Defer** REQ unless sponsor scopes `add-feature` for Plannotator MCP/hook integration in a client repo.

---

## Implement

| Artifact | Action |
| --- | --- |
| `docs/comparisons/plannotator-review-inbox.md` | Wave 1 stub |
| `docs/comparisons/plannotator-review-inbox-vs-tied-agent-management.md` | Wave 2 (14 sections) |
| `.gitignore` | Two `!docs/comparisons/…` lines |

**Verification:** claim labels, section parity, no REQ mint, no README paste, anti-pattern “paste vendor article” present.