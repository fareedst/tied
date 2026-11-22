# Emitter inventory — human-facing shell instructions (slice 0)

**Generated:** refine-plan 2026-11-22  
**Registry IMPL:** `IMPL-TIED_MARKDOWN_EMITTER_REGISTRY` (build-plan)

| Priority | Module | Symbol / entry | Shell exposure | Slice |
| --- | --- | --- | --- | --- |
| P0 | [checklist-load-turns.ts](../../../../mcp-server/packages/agentstream/src/checklist-load-turns.ts) | turn body `formatStep*` | `tasks[]` often name CLI commands | **1** |
| P1 | [tddloop-load.ts](../../../../mcp-server/packages/agentstream/src/tddloop-load.ts) | `formatStep` | TDD tasks | 2 |
| P2 | [client-assessment-render.ts](../../../../mcp-server/src/edpc/client-assessment-render.ts) | `renderEdpcClientAssessmentMarkdown` | `tied_verify` etc. | 3 |
| P2 | [project-size-comparison-render.mjs](../../../../tools/bootstrap/lib/project-size-comparison-render.mjs) | `renderComparisonMarkdown` | operator commands in prose | 3 |
| P2 | [wf-trial-summaries-publish.mjs](../../../../tools/bootstrap/lib/wf-trial-summaries-publish.mjs) | publish output | facilitator command_seq | 3 |
| P3 | [recovery-export-v1.ts](../../../../mcp-server/src/easar-receipts/recovery-export-v1.ts) | `markdownExcerptFromPlan` | excerpts may cite commands | backlog |
| P3 | [feedback.ts](../../../../mcp-server/src/feedback.ts) | `exportMarkdown` | low | backlog |
| P3 | feature-orchestration | `views.test.ts` renderers | proof-boundary only | backlog |

**Out of scope slice 1:** hand-written `docs/`, `PLAN.md` skills output, Indescript hosts.