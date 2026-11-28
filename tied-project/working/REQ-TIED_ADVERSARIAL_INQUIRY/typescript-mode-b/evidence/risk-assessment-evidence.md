# risk-assessment — TypeScript/JavaScript Mode B

| Decision | Ladder |
| --- | --- |
| LEAP in `tied-bundle/` | **Costly** |
| Three-framework v1 ship | **Costly** — RED + fixture surface |
| Test-suffix-only (not any `.ts`) | Reversible — differs from C# any-`.cs` rule |
| Regex `expect` parsing on 300+ store `*.test.ts` | **Costly** — advisory UNRESOLVED acceptable |
| Classifier `javascript` (not `typescript`) | Reversible |

**depth_tier:** `integrated` (proposed, matches C# amendment and handoff).