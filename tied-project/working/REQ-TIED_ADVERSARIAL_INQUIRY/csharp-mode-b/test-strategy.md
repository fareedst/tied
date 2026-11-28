# Test strategy — C# Mode B adversarial inquiry amendment

**Traceability:** [REQ-TIED_ADVERSARIAL_INQUIRY] · [IMPL-TIED_ADVERSARIAL_INQUIRY] · [ARCH-TIED_ADVERSARIAL_INQUIRY]  
**Feedback:** `fb-mwznzvqn-utrsnm` · **CITDP:** [CITDP-CSharp-Mode-B.yaml](CITDP-CSharp-Mode-B.yaml)

## Module boundaries

| Module | Path | Validates independently |
| --- | --- | --- |
| Scope profile | `project-scope-loader.ts` | `resolveModeBManifestProfile`, `loadProjectScope` for `.cs` |
| C# adapter | `csharp-evidence-adapter.ts` (new) | Per-framework assertion parsing |
| Orchestrator dispatch | `project-orchestrator.ts` | `parseProjectTestEvidence` routing |
| MCP surface | `tools/index.ts` | Schema text only (binding optional) |

## RED cases — scope loader (S*)

| ID | Input | Expected |
| --- | --- | --- |
| S1 | `csharp/tests/FooTests.cs` | `{ languages: ["csharp"], testClassifiers: ["csharp"] }` |
| S2 | `internal/divide/divide.spec.ts` | `INVALID_INPUT` (unchanged) |
| S3 | Load fixture mini-project with `.cs` test | `ok: true`; test source contains `using Xunit` |
| S4 | `../escape.cs` | `UNSAFE_PATH` (same as Go) |

## RED cases — csharp adapter (X/N/M*)

### xUnit (X*)

| ID | Source snippet | Expected |
| --- | --- | --- |
| X1 | `Assert.Equal(1, x); Assert.True(flag);` | Two behavior observations; `provenance: csharp-xunit` |
| X2 | `Assert.Throws<PayloadException>(() => Parse());` | failure observation |
| X3 | `Assert.Single(items);` | `unsupported_adapter` |
| X4 | `Assert.Contains("a", s, StringComparison.Ordinal);` | `unsupported_adapter` |
| X5 | Excerpt from client `PayloadParserTests.cs` (subset) | ≥1 behavior obs; diagnostics for Single/Contains where present |

### NUnit (N*)

| ID | Source | Expected |
| --- | --- | --- |
| N1 | `using NUnit.Framework; Assert.That(x, Is.EqualTo(1));` | behavior |
| N2 | `Assert.Throws<ArgumentException>(() => { });` | failure |
| N3 | `Assert.Pass();` | `unsupported_adapter` |

### MSTest (M*)

| ID | Source | Expected |
| --- | --- | --- |
| M1 | `using Microsoft.VisualStudio.TestTools.UnitTesting; Assert.AreEqual(1, x);` | behavior |
| M2 | `Assert.ThrowsException<InvalidOperationException>(() => { });` | failure |
| M3 | `CollectionAssert.AreEqual(a, b);` | `unsupported_adapter` |

### Framework detection (F*)

| ID | Case | Expected |
| --- | --- | --- |
| F1 | Both `using Xunit` and `using NUnit.Framework` | `unsupported_adapter` (ambiguous framework) |
| F2 | No test framework using | First assert → unsupported or invalid framework diagnostic |

## RED cases — orchestrator (O*)

| ID | Case | Expected |
| --- | --- | --- |
| O1 | Fixture `case-good-xunit` | `provenance.adapter` or observation provenance `csharp-xunit` |
| O2 | Fixture `case-good-nunit` / `case-good-mstest` | Matching provenance |
| O3 | Manifest classifier `typo-unknown` (injected test) | Fail-closed; **no** Minitest observations |
| O4 | Go + Ruby existing fixtures | Unchanged pass (regression) |

## Composition / fixtures

Tree: `mcp-server/test/fixtures/adversarial-inquiry-csharp-mode-b/`  
Layout mirrors `adversarial-inquiry-go-mode-b`: `mini-project/`, `cases/*/mode-b-input.json`, minimal TIED YAML under `tied-project/`.

Cases:

- `case-good-xunit` — divide-style mini production + xUnit test
- `case-good-nunit` — synthetic NUnit test file
- `case-good-mstest` — synthetic MSTest test file
- `case-unsupported-assertion` — FluentAssertions or `Assert.Single`

## Security

- Same `realpath` confinement as Go Mode B; no execution of compiled tests.

## Verification commands (post-build)

```bash
cd mcp-server && npm test
cd mcp-server && npx tsc -b
# optional client smoke (manual):
# tied_adversarial_inquiry_run with project_root = clipboard-file-deployment
```

## Client smoke (slice 5 — not RED)

| Check | Path |
| --- | --- |
| test_path | `csharp/tests/ClipboardInstall.Tests/PayloadParserTests.cs` |
| production_path | `csharp/src/ClipboardInstall.Core/Payload.cs` (per IMPL block scope) |
| impl_token | `IMPL-CSHARP_PAYLOAD_PARSER` (representative run) |

Expect persisted four artifacts under client `working/REQ-CSHARP_DEPLOY_APP/adversarial-inquiry/phase-pre_implementation/` (or verification phase per checklist).