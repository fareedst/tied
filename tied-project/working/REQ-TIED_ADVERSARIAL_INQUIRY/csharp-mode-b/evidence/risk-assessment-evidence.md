# risk-assessment — C# Mode B amendment

| Decision | Ladder |
| --- | --- |
| Amend methodology REQ in `tied-bundle/` | **Costly** |
| Remove Minitest fallback for unknown classifiers | **Costly** (behavior change) |
| Three frameworks one amendment | **Costly** |
| Regex parsers vs Roslyn | Reversible |
| Client UNRESOLVED for Single/Contains | Reversible (advisory) |

**depth_tier:** `integrated`  
**gate_policy:** `advisory`  
**profile_depth:** `integrated` (matches client `REQ-CSHARP_DEPLOY_APP` CITDP)