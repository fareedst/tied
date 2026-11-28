# Test strategy — Mode B statement tag binding

**Traceability:** [REQ-TIED_ADVERSARIAL_INQUIRY] · [IMPL-TIED_ADVERSARIAL_INQUIRY] · [ARCH-TIED_ADVERSARIAL_INQUIRY]  
**Feedback:** `fb-mwzww6oe-eiwcy3` · **CITDP:** [CITDP-CSharp-Evidence-Binding.yaml](CITDP-CSharp-Evidence-Binding.yaml)

## Module boundaries

| Module | Path | Validates independently |
| --- | --- | --- |
| Tag binding | `statement-tag-binding.ts` (new) | Grammar, inheritance, multi-tag expansion |
| C# adapter | `csharp-evidence-adapter.ts` | Tagged observations; method scope |
| Go adapter | `go-evidence-adapter.ts` | Optional `// S-nn` on tagged `_test.go` |
| Minitest adapter | `minitest-adapter.ts` | Optional `# S-nn` |
| JS adapter | `javascript-evidence-adapter.ts` | Optional `// S-nn` |
| Orchestrator | `project-orchestrator.ts` | End-to-end fixture run (composition) |

## RED cases — statement-tag-binding (B*)

| ID | Input | Expected |
| --- | --- | --- |
| B1 | `// S-20` on line above assertion; IMPL id `S-20` | `resolveStatementIds` → `["S-20"]` |
| B2 | `// S-14, S-16, S-17, S-18` above method | Four ids for each assertion in method |
| B3 | Assertion line `Assert.Equal(1,x); // S-05` overrides method tag `S-20` | `["S-05"]` only for that line |
| B4 | Narrative `// Each test that covers…` (no S- pattern) | No tags; fall back to line-local |
| B5 | Tag outside method (above class) | Not inherited into method body |
| B6 | Ruby `# S-03` before `def test_foo` | Same grammar via `#` prefix |

## RED cases — C# adapter (C*)

| ID | Source snippet | Expected |
| --- | --- | --- |
| C1 | Clipboard pattern: tag line, `[Fact]`, `Assert.Equal` | `statementId: "S-20"` |
| C2 | Untagged `Assert.True` | `statementId: csharp-{line}-Assert.True` |
| C3 | Multi-tag method + two asserts | Each assert × each tag id (observation count) |
| C4 | `AssertRejected` helper untagged inside tagged method | Observations inherit method tags |

## RED cases — sibling adapters (G*/R*/J*)

| ID | Lang | Snippet | Expected |
| --- | --- | --- | --- |
| G1 | Go | `// S-01` + `t.Errorf` | `statementId: S-01` |
| R1 | Ruby | `# S-02` + `assert_equal` | `statementId: S-02` |
| J1 | JS | `// S-03` + `expect(x).toBe(1)` | `statementId: S-03` |
| X1 | All | No tag | Line-local id unchanged vs pre-amendment golden |

## RED cases — fixture / composition (F*)

| ID | Fixture | Expected |
| --- | --- | --- |
| F1 | `adversarial-inquiry-csharp-mode-b` mini-project with IMPL `S-01` + tagged test | Fewer `semantic_fidelity` completeness findings for `S-01` |
| F2 | Existing untagged Go mini-project | Obligation report unchanged (regression) |

## Security / safety

- No new paths or file reads; binding operates on in-memory test source already loaded by Mode B.
- Tag regex bounded; reject lines > 8 KiB same as adapter source limits.

## Operator smoke (post-build, not RED in plan)

Re-run Mode B on:

- `project_root`: `clipboard-file-deployment`
- `impl_token`: `IMPL-CSHARP_PAYLOAD_PARSER`
- `test_path`: `csharp/tests/ClipboardInstall.Tests/PayloadParserTests.cs`

Record under `evidence/client-smoke-evidence.md`. Success: material reduction in “no corresponding evidence” for tagged S-nn ids; document residual UNRESOLVED (production evidence, uncovered statements).

## Commands (verification phase)

```bash
cd mcp-server && npm test -- --test-path-pattern 'statement-tag-binding|csharp-evidence|go-evidence|minitest|javascript-evidence'
cd mcp-server && npx tsc -b
```