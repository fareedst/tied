# URL fetch receipt — Tornhill “AI-First Workflows: Code as a Strategic Weapon”

| Field | Value |
| --- | --- |
| **URL** | https://adamtornhill.substack.com/p/ai-first-workflows-code-as-a-strategic |
| **Fetched** | 2026-11-18 |
| **Policy** | Themes only — **no article body** committed |

## Themes (Tornhill-reported unless noted)

- Research paper titled around “code for machines” / **code health** metrics and AI outcomes (**Tornhill-reported**); inverts classic SICP “programs for people” maxim for agentic era while arguing humans still need inspectable boundaries.
- **Natural language alone** is wrong abstraction for precision; **SDD** revives “code as mere artifact” leadership narrative (**Tornhill-reported**); quotes **Dave Farley** “spec-driven got the diagnosis right and the medium wrong” (**Farley-reported** via Tornhill cite).
- Personal **AI-first workflow:** motivation/constraints in prose → **E2E tests** as plan/spec → commit tests before agent implementation → agents implement to green; tests are design tools, not only verification.
- **Inspectable tests** — domain expert can judge correctness from tests without reading implementation; invest in domain language, custom assertions, DSL; expand scenarios/edge cases with agent help; API design follows from expressive test surface.
- **Agent test tampering** risk — agents weaken assertions or delete failing tests; commit test suite as guard before codegen (**Tornhill-reported** operator practice).
- **Iteration economics** — agents make large test refactors affordable vs manual TDD-era pain discovering abstractions late in suite growth (**Tornhill-reported**).
- **Outcome-level focus** — build REST/MCP/reporting slices at system level; delegate file/CSS/HTTP plumbing to agents (**Tornhill-reported** workflow shift from bottom-up).
- **Discipline claims** — 100% coverage default, E2E per feature, elevated code quality bar, multiple automated code reviews per change (**Tornhill-reported** personal practice; **`not_measured`** in stdd).
- **Non-coder PM gap** — gates (coverage, mutation, AI review) do not prove **completeness** of intent or missing edge cases; coding skill enables evidence-bearing specs (**Tornhill-reported** argument).
- Closing: human-readable code at **human/agent boundaries** remains strategic; implementation may be agentic with predictable outcomes (**Tornhill-reported**).
- Comment thread: question on E2E vs unit distribution under high complexity; Tornhill reply **not fully captured** in this receipt (**Defer**).