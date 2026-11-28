# impact-discovery — TypeScript/JavaScript Mode B

| Surface | Change |
| --- | --- |
| `project-scope-loader.ts` | `detectJavascriptTestClassifier`; profile branch before/after csharp |
| `javascript-evidence-adapter.ts` | New module (mirror `csharp-evidence-adapter.ts`) |
| `project-orchestrator.ts` | `parseJavascriptTestEvidence` dispatch |
| `tools/index.ts` | Mode B `test_path` schema text |
| `tied-bundle/` | LEAP `PARSE_JAVASCRIPT_TEST_EVIDENCE` pseudocode |
| Fixtures | `adversarial-inquiry-javascript-mode-b/` |

**Regression:** Go, Ruby, C# fixture trees and existing orchestrator tests must stay green.