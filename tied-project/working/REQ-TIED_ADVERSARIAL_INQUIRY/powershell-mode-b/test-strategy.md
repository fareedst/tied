# Test strategy — PowerShell Mode B adversarial inquiry amendment

**Traceability:** [REQ-TIED_ADVERSARIAL_INQUIRY] · [IMPL-TIED_ADVERSARIAL_INQUIRY] · [ARCH-TIED_ADVERSARIAL_INQUIRY]  
**Feedback:** `fb-mx18czds-5rcq0q` · **CITDP:** [CITDP-PowerShell-Mode-B.yaml](CITDP-PowerShell-Mode-B.yaml)

## Module boundaries

| Module | Path | Validates independently |
| --- | --- | --- |
| Scope profile | `project-scope-loader.ts` | `resolveModeBManifestProfile`, `loadProjectScope` for `.ps1` |
| PowerShell adapter | `powershell-evidence-adapter.ts` (new) | Pester + harness parsing |
| Tag binding | `statement-tag-binding.ts` | `# S-nn` on harness call lines |
| Orchestrator dispatch | `project-orchestrator.ts` | `parseProjectTestEvidence` routing |
| MCP surface | `tools/index.ts` | Schema / error text |

## RED cases — scope loader (S*)

| ID | Input | Expected |
| --- | --- | --- |
| S1 | `tests/test-fetch-installer.ps1` | `{ languages: ["powershell"], testClassifiers: ["powershell"] }` |
| S2 | `foo.psm1` | `INVALID_INPUT` (v1 `.ps1` only) |
| S3 | `tests/FooTests.cs` | unchanged csharp profile |
| S4 | `../escape.ps1` | `UNSAFE_PATH` (same as Go) |

## RED cases — harness adapter (H*)

Fixtures copied or simplified from client `test-fetch-installer.ps1`.

| ID | Source snippet | Expected |
| --- | --- | --- |
| H1 | `Test-Refusal 'F01' 'title' $good @('-PreviewOnly') 1 'Fetch payloads disabled'` | One `failure` obs; `construct` Test-Refusal; `provenance: powershell-harness` |
| H2 | Same line trailing `# S-05` | `statementId` includes `S-05` via tag binding |
| H3 | `function Test-Refusal` body `$ok = ($r.Exit -eq $WantExit)` | **No** observations (helper body) |
| H4 | `Write-CaseResult 'N01' 'title' (($r.Exit -eq 0) -and ($written -eq 0)) "detail"` | `behavior` observation |
| H5 | `Write-CaseResult 'N03' ... (($r.Exit -eq 2) -and ($written -eq 0))` | `failure` observation |
| H6 | Client excerpt F01–F03 call block (3 lines) | ≥3 failure observations |

## RED cases — Pester adapter (P*)

| ID | Source | Expected |
| --- | --- | --- |
| P1 | `It 'rejects' { { Throw 'x' } \| Should -Throw 'x' }` | `failure` obs; `provenance: powershell-pester` |
| P2 | `$x \| Should -Be 1` | `behavior` |
| P3 | `Should -Invoke` | `unsupported_adapter` |
| P4 | Multiple framework hints (Pester + unrelated) | `ambiguous_assertion` or framework tie-break per adapter rules |

## RED cases — tag binding (T*)

| ID | Scenario | Expected |
| --- | --- | --- |
| T1 | `# S-02` on line above `Test-Refusal` call | Tags bind to call-line observation |
| T2 | `# S-02` only inside `function Test-Refusal` | No binding to call site without tag on call line |
| T3 | Multi-tag `# S-01 S-02` on call line | Two observations (mirror C#/JS) |

## RED cases — orchestrator (O*)

| ID | Scenario | Expected |
| --- | --- | --- |
| O1 | Loaded scope with classifier `powershell` | `adapter: "powershell"` in provenance |
| O2 | `testClassifiers: ["typo"]` | `INVALID_INPUT` (fail-closed) |
| O3 | Fixture mini-project Mode B run | `evidence-provenance.json` lists `powershell` classifier |

## Composition / regression

| ID | Scope | Expected |
| --- | --- | --- |
| R1 | Go + Ruby + C# + JS existing fixture tests | Green (no change) |
| R2 | `npm test` adversarial-inquiry suite | Green after implementation |

## Client smoke (slice 6 — out of store repo)

| ID | Action | Expected |
| --- | --- | --- |
| C1 | LEAP client IMPL specs + `# S-nn` on F01–F12, N01–N03 call lines | Tags present |
| C2 | Mode B ×3 IMPL tokens, shared `test_path` | Dispatch ok (not `INVALID_INPUT`) |
| C3 | Advisory policy close_out | PASS or UNRESOLVED documented; no false Minitest provenance |

## Security / safety

- Static read only; reject path traversal on `test_path` (existing loader rules).
- No credential names in scope.