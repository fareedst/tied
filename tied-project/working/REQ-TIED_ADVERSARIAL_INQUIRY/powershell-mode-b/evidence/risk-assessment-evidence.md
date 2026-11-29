# risk-assessment — PowerShell Mode B amendment

| Decision | Ladder |
| --- | --- |
| Amend methodology REQ in `tied-bundle/` | **Costly** |
| Bespoke harness regex (Test-Refusal / Write-CaseResult) | **Costly** |
| Single observation per Test-Refusal call (not triple atomic) | Reversible |
| Client without `# S-nn` → completeness 0 | Reversible (advisory) |
| Static parse vs executing pwsh | Reversible |

**depth_tier:** `integrated`  
**gate_policy:** `advisory`  
**profile_depth:** `integrated`