---
name: C# Mode B adversarial inquiry
overview: "Amend [REQ-TIED_ADVERSARIAL_INQUIRY] so Mode B accepts C# test sources with xUnit, NUnit, and MSTest line adapters; unblock client feedback fb-mwznzvqn-utrsnm."
linked_cursor_plan: /Users/fareed/.cursor/plans/c#_mode_b_inquiry_d41b57a1.plan.md
source_plan_id: c#_mode_b_inquiry_d41b57a1
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/csharp-mode-b
refine: "refine-plan pass 1"
plan_phase: pre-implementation
depth_tier: integrated
gate_policy: advisory
---

# PLAN — C# Mode B adversarial inquiry (amendment)

**Primary REQ:** `[REQ-TIED_ADVERSARIAL_INQUIRY]` (amend-only — no new REQ token)  
**Upstream feedback:** `fb-mwznzvqn-utrsnm` (client [`clipboard-file-deployment`](file:///Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-project/feedback.yaml))  
**Client unblock:** `REQ-CSHARP_DEPLOY_APP` · `sub-adversarial-inquiry-pass` at **integrated** depth  
**Depth:** `integrated` · **gate_policy:** `advisory`  
**Build authority:** none until `@build-plan`

Canonical Cursor plan: [c#_mode_b_inquiry_d41b57a1.plan.md](/Users/fareed/.cursor/plans/c%23_mode_b_inquiry_d41b57a1.plan.md)

**Jev plan-skills adjunct:** skipped (MCP adapter slice; no new plan-skill surface).  
**Plan process tools adjunct:** skipped.

---

## Refine pass 1 (Touchpoint 1 — RESOLVE)

### Sponsor decisions (recorded)

| Decision | Choice | Ladder |
| --- | --- | --- |
| TIED tracking | Amend existing REQ/ARCH/IMPL only | **Costly** — LEAP edits methodology `tied-bundle/` records |
| Framework scope | xUnit + NUnit + MSTest in one amendment | **Costly** — NUnit/MSTest proven mainly via store fixtures |
| Manifest classifier | Single `csharp` in `testClassifiers`; framework in adapter + `provenance` suffix | Reversible |
| Parser strategy | Line/regex (match Go/Minitest); no Roslyn | Reversible |
| Orchestrator fallback | Remove implicit Minitest for unknown classifiers | **Costly** — breaks any caller relying on accidental Ruby parse |
| Client unresolved asserts | Advisory: accept `unsupported_adapter` for `Assert.Single` / `Assert.Contains(StringComparison)` without client test rewrite in v1 | Reversible |
| Feedback ingest (store) | Mirror client row into `tied-project/feedback.yaml` during `@build-plan` with `source_feedback_id` | Reversible |

### Canonical vocabulary (RECORD)

| Preferred term | Meaning |
| --- | --- |
| **C# Mode B adapter** | `PARSE_CSHARP_TEST_EVIDENCE` path: `.cs` `test_path`, `languages: csharp`, classifier `csharp` |
| **csharp provenance** | Observation `provenance`: `csharp-xunit` \| `csharp-nunit` \| `csharp-mstest` |
| **fail-closed Mode B dispatch** | Unknown `testClassifiers[0]` → error diagnostic, not Minitest |

See [`tied-project/vocab/fidelity-research.md`](../../../vocab/fidelity-research.md) (C# Mode B row).

### Client proof-boundary preview (xUnit)

From `PayloadParserTests.cs` (48 tests): heavy use of supported **`Assert.Equal`**, **`Assert.Throws`**, **`Assert.Empty`**, **`Assert.True`/`False`**. Known **unsupported** in v1 parser (feedback + file scan):

- `Assert.Single` — lines 43, 58 (behavior still partially evidenced via neighboring `Assert.Equal`)
- `Assert.Contains(..., StringComparison)` — line 34 (helper `AssertRejected`)
- Multi-line `Assert.Throws<...>(() =>` — may yield **`ambiguous_assertion`** on closure lines

**Integrated close-out on client:** inquiry may run with **UNRESOLVED** rows for unsupported constructs; sponsor accepts advisory proof boundary unless tests are refactored later.

### Problem (current)

- [`resolveModeBManifestProfile`](../../../../mcp-server/src/adversarial-inquiry/project-scope-loader.ts) rejects `.cs`.
- [`parseProjectTestEvidence`](../../../../mcp-server/src/adversarial-inquiry/project-orchestrator.ts) routes non-`go-test` to Minitest (silent mis-parse risk).

### Desired (summary)

| Slice | Deliverable |
| --- | --- |
| 0 | `.cs` profile + tests; updated `INVALID_INPUT` text |
| 1 | [`csharp-evidence-adapter.ts`](../../../../mcp-server/src/adversarial-inquiry/csharp-evidence-adapter.ts) + unit tests (three frameworks) |
| 2 | Explicit orchestrator dispatch; MCP schema docs |
| 3 | `mcp-server/test/fixtures/adversarial-inquiry-csharp-mode-b/` (mirror Go layout) |
| 4 | LEAP: `tied-bundle/` REQ/ARCH/IMPL + pseudocode blocks |
| 5 | Client smoke on clipboard-file-deployment; Kaizen outcome optional |

Detail: [test-strategy.md](test-strategy.md) · CITDP: [CITDP-CSharp-Mode-B.yaml](CITDP-CSharp-Mode-B.yaml)

### Architecture

```mermaid
flowchart TB
  mcp[tied_adversarial_inquiry_run]
  loader[loadProjectScope]
  profile[resolveModeBManifestProfile]
  dispatch[parseProjectTestEvidence]
  adapter[csharp-evidence-adapter]
  mcp --> loader --> profile
  loader --> dispatch
  dispatch --> adapter
```

### Assertion matrix (v1)

**xUnit — reliable behavior:** `Assert.Equal`, `Assert.True`, `Assert.False`, `Assert.Empty`, `Assert.NotNull`, `Assert.Null`  
**xUnit — failure:** `Assert.Throws`, `Assert.ThrowsAny`, `Assert.ThrowsAsync` (single-line or opening line)  
**xUnit — unsupported_adapter:** `Collection`, `Contains` (all overloads), `InRange`, `Single`, FluentAssertions `.Should()`, unlisted `Assert.*`

**NUnit — behavior:** `Assert.That(..., Is.EqualTo|True|False|Empty|Null|Not.Null)`, `Assert.AreEqual`, `Assert.IsTrue`/`IsFalse`  
**NUnit — failure:** `Assert.Throws`, `Assert.ThrowsAsync`, `Assert.Catch`  
**NUnit — unsupported:** fluent `Assert.That` constraints outside approved `Is.*` set, `Assert.Pass`, etc.

**MSTest — behavior:** `Assert.AreEqual`, `Assert.IsTrue`, `Assert.IsFalse`, `Assert.IsNull`, `Assert.IsNotNull`  
**MSTest — failure:** `Assert.ThrowsException`, `Assert.ThrowsExceptionAsync`  
**MSTest — unsupported:** `CollectionAssert`, `StringAssert`, non-line-local data-driven asserts

**Framework detection:** `using Xunit` / `NUnit.Framework` / `Microsoft.VisualStudio.TestTools.UnitTesting`; conflicting or missing usings → `unsupported_adapter` on first assert line.

### Unchanged behavior

- Go `_test.go` and Ruby `.rb` Mode B paths and observations (regression fixtures green).
- Production path reads for any extension (text only).
- Mode A / checklist inquiry core semantics.

### Non-goals

- `dotnet test` execution; Roslyn AST; NUnit/MSTest in client repo (fixtures only).
- Auto-clearing client checklist gates without sponsor run.

### Falsification (CITDP)

- C# `.cs` path still returns `INVALID_INPUT`.
- Unknown classifier still parsed as Minitest.
- `csharp-xunit` observations change obligation `ok` vs Go fixture for same graph shape.
- xUnit issue parity: supported asserts in client file produce zero observations.

### Costly choices (surface at build)

| Choice | Consequence |
| --- | --- |
| Fail-closed dispatch | Callers with wrong classifier get hard error instead of garbage Ruby parse |
| Three frameworks one ship | Larger RED surface; client validates xUnit only |
| Regex parsers | Multi-line C# assertions → `ambiguous_assertion`; client helper patterns affected |

---

## Do next

**`@build-plan`** — RED tests per [test-strategy.md](test-strategy.md), then implementation slices 0–5.

Do **not** start product code in refine-plan.