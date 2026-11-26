# PLAN — DOC-LANECONDUCTOR-COMPARISON (refine pass 1)

| Field | Value |
| --- | --- |
| **Slug** | LANECONDUCTOR |
| **Prompt-type** | external-service-comparison (explicit invocation) |
| **Sources** | https://github.com/meller/laneconductor (repository, README and top-level tree) and https://laneconductor.com/posts/stop-guessing-what-your-agent-is-doing.html (article, 2026-11-22) |
| **Captured** | 2026-11-26 |
| **Scope** | Wave 1 captures (article and repository) and Wave 2 analysis only. Wave 3 is handoff-only. |
| **Authority** | Reference only. No REQ/ARCH/IMPL token is minted. No project YAML is written. |

## Session bootstrap

- Template read: `tied-bundle/docs/external-service-three-wave-comparison-template.md`.
- Vocab routing read: `tied-project/vocab/routing.md`. Matched glossaries for this topic: `tied-yaml-mcp.md` (MCP write authority), `feedback-to-tied.md` (observation capture), `quality-assurance.md` (proof boundary), `working-artifact-placement` (evidence placement).

## Distinct from

| Sibling | Scope it owns | This comparison's boundary |
| --- | --- | --- |
| [markrussinovich-agent-session-insights](../../../docs/comparisons/markrussinovich-agent-session-insights-vs-tied-agent-management.md) | Session-level insight extraction | LaneConductor's cost attribution overlaps. This doc covers only the track/lane token-attribution and sub-agent-default angle. |
| [afurmanov-harness-profiler](../../../docs/comparisons/afurmanov-harness-profiler-vs-tied-agent-management.md) | Harness profiling | Overlap on measurement. No profiling method is re-analysed here. |
| [cursor-harness-engineering](../../../docs/comparisons/cursor-harness-engineering-vs-tied-agent-management.md) | Telemetry and reliability | Cross-link only. |
| [langchain-harness-engineering](../../../docs/comparisons/langchain-harness-engineering-vs-tied-agent-management.md) | Trace and benchmark wave | Cross-link only. |
| [uber-optimizing-agent-skills](../../../docs/comparisons/uber-optimizing-agent-skills-vs-tied-agent-management.md) | Skill optimisation | Not analysed here. |
| [lazycodex-agent-harness](../../../docs/comparisons/lazycodex-agent-harness-vs-tied-agent-management.md) | Harness packaging | Not analysed here. |

**This doc owns:** plan-as-files-in-git, the Kanban board as a view of git state, lane pipeline, post-run cost attribution against session records, sub-agent handoff default, and rule-based recommendations.

## Evidence plan

1. README read via `gh api` (done). Top-level tree listed (done).
2. Article read via a read-only fetch. Paraphrase only (done).
3. Not done in this pass: skill-file bodies (`.claude/skills/laneconductor/**`), `docs/why-laneconductor.md`, and the `explain` command source. Claims about them are not made. Any follow-up pass reads them off-repo and records themes only.
4. No clone into any committed path. No tests run. No vendor scripts run.

## Steps

- [x] Working folder, plan, tracker, receipt
- [x] Wave 1 capture: article
- [x] Wave 1 capture: repository
- [x] Wave 2 analysis (14 sections)
- [x] `.gitignore` allowlist entries
- [x] Verification greps and relative-link check
- [ ] Wave 3 handoff (proposed below, nothing executed)

## Wave 3 handoff (proposed, not executed)

| Field | Value |
| --- | --- |
| **Change class** | doc-only (phase 1 candidates are Defer) |
| **REQ token** | none until sponsor scopes add-feature |
| **Proof** | doc review only for doc-only items; tests and gate receipts if any behaviour change is scoped later |
| **Route** | doc/skill → non-tied-plan or build-plan; behaviour → add-feature → build-plan → close-out |
