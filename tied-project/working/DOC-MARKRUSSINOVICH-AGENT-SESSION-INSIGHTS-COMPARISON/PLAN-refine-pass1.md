# markrussinovich/agent-session-insights × TIED — refined plan (pass 1)

| Field | Value |
| --- | --- |
| **Working token** | `DOC-MARKRUSSINOVICH-AGENT-SESSION-INSIGHTS-COMPARISON` (outreach doc bundle; **no REQ mint**) |
| **Refined** | 2026-11-23 |
| **Source** | [markrussinovich/agent-session-insights](https://github.com/markrussinovich/agent-session-insights) — read-only GitHub API |
| **Evidence** | [evidence/url-fetch-receipt.md](./evidence/url-fetch-receipt.md) — themes only |
| **Process** | [@external-service-comparison](../../../tools/bundled-prompt-type-skills/external-service-comparison/SKILL.md) |
| **Tracker** | [checklist-tracker-refine.yaml](./checklist-tracker-refine.yaml) |

## Distinct from

| Sibling | Owns | This bundle owns |
| --- | --- | --- |
| [Furmanov harness-profiler × TIED](../../../docs/comparisons/afurmanov-harness-profiler-vs-tied-agent-management.md) | **Live** Claude hooks → JSONL sequence + check-trace invariants | **Post-hoc** multi-harness session reports, frozen manifests, HTML/PDF/player |
| [Cursor harness × TIED](../../../docs/comparisons/cursor-harness-engineering-vs-tied-agent-management.md) | Vendor harness engineering / reliability essay | **Third-party** offline reviewer CLI (not Cursor product telemetry) |
| [LangChain harness × TIED](../../../docs/comparisons/langchain-harness-engineering-vs-tied-agent-management.md) | LangSmith trace bench narrative | **Cost/accounting + human steering citations** for finished sessions |
| [LazyCodex × TIED](../../../docs/comparisons/lazycodex-agent-harness-vs-tied-agent-management.md) | In-session Codex plan/loop harness | **After-the-fact** session forensics; no `$ulw-loop` |
| [Hackernoon observability contract × TIED](../../../docs/comparisons/hackernoon-observability-contract-ci-vs-tied-agent-management.md) | CI observability contracts | **Human-readable** session review artifacts |
| [Netflix ontology observability × TIED](../../../docs/comparisons/netflix-ontology-driven-observability-vs-tied-agent-management.md) | Ontology-driven service telemetry | **Conversation exports** tied to local repo metadata |

**Wave 3:** **Defer** REQ unless sponsor scopes **add-feature** (e.g. manifest schema ↔ checklist session receipt, HTOL compose for multi-harness exports).

## Implement

| Artifact | Action |
| --- | --- |
| `docs/comparisons/markrussinovich-agent-session-insights.md` | Wave 1 stub |
| `docs/comparisons/markrussinovich-agent-session-insights-vs-tied-agent-management.md` | Wave 2 (14 sections) |
| `.gitignore` | Two `!docs/comparisons/…` lines |

**Verification:** claim labels, section parity, no REQ mint, no README/source paste, anti-pattern “paste vendor article” present.