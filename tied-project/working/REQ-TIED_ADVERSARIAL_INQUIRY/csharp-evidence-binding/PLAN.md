---
name: Mode B statement tag binding
overview: "Amend [REQ-TIED_ADVERSARIAL_INQUIRY] so Mode B evidence adapters honor documented // S-nn tags, binding test observations to IMPL adversarial_inquiry.specification statement ids; unblock client feedback fb-mwzww6oe-eiwcy3."
linked_cursor_plan: /Users/fareed/.cursor/plans/c#_evidence_statement_binding_3b1e4480.plan.md
source_plan_id: c#_evidence_statement_binding_3b1e4480
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/csharp-evidence-binding
refine: "refine-plan pass 1"
plan_phase: post-build
depth_tier: integrated
gate_policy: advisory
---

# PLAN — Mode B statement tag binding (amendment)

**Primary REQ:** `[REQ-TIED_ADVERSARIAL_INQUIRY]` (amend-only — no new REQ token)  
**Upstream feedback:** `fb-mwzww6oe-eiwcy3` (client [`clipboard-file-deployment`](file:///Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-project/feedback.yaml))  
**Client unblock:** `REQ-CSHARP_DEPLOY_APP` · `IMPL-CSHARP_PAYLOAD_PARSER` · `sub-adversarial-inquiry-pass` (semantic fidelity, not adapter dispatch)  
**Depth:** `integrated` · **gate_policy:** `advisory`  
**Build authority:** none until `@build-plan`  
**Depends on:** [csharp-mode-b](../csharp-mode-b/PLAN.md) (C# adapter shipped)

Canonical Cursor plan: [c#_evidence_statement_binding_3b1e4480.plan.md](/Users/fareed/.cursor/plans/c%23_evidence_statement_binding_3b1e4480.plan.md)

**Jev plan-skills adjunct:** skipped (shared adapter module; no new plan-skill surface).  
**Plan process tools adjunct:** skipped.

---

## Refine pass 1 (Touchpoint 1 — RESOLVE)

### Sponsor decisions (recorded)

| Decision | Choice | Ladder |
| --- | --- | --- |
| TIED tracking | Amend existing `[REQ-TIED_ADVERSARIAL_INQUIRY]` / `[ARCH-TIED_ADVERSARIAL_INQUIRY]` / `[IMPL-TIED_ADVERSARIAL_INQUIRY]` only | **Costly** — methodology LEAP in `tied-bundle/` |
| Binding mechanism | **Statement tag binding**: adapters read `S-nn` tags from line comments (`//`, `#`) using canonical grammar; tags on the assertion line win; else inherit the nearest preceding tag-only comment within the current test method | **Costly** — client + all Mode B languages depend on precedence |
| Tag grammar | `S-\d{2}` with optional comma-separated list on one comment line (e.g. `// S-14, S-16, S-17, S-18`) | Reversible |
| Multi-tag comments | Emit one `EvidenceObservation` per statement id (same kind/value/source; distinct observation `id` suffix) | Reversible |
| Untagged assertions | Keep line-local `statementId` (`csharp-{line}-{construct}`, `gotest-…`, etc.) — no regression on existing fixtures | Reversible |
| Core (`compareDirection`) | **No change v1** — exact `statementId` match remains the contract | Reversible |
| Adapter scope | Shared `statement-tag-binding.ts`; wire **C#, Go, Minitest, JavaScript** in one amendment (feedback notes same line-id gap) | **Costly** — four adapter surfaces |
| IMPL `evidence_binding` map | **Deferred** — tags in test source only unless sponsor reopens | Reversible |
| Parser strategy | Line/regex; no Roslyn; method scope via attribute/`def`/`func` heuristics per language | Reversible |
| Feedback ingest (store) | Mirror `fb-mwzww6oe-eiwcy3` into `tied-project/feedback.yaml` during `@build-plan` with `source_feedback_id` | Reversible |
| Client integrated gate | Advisory: UNRESOLVED may remain for uncovered S-nn or production-evidence gaps after binding ships | Reversible |

### Canonical vocabulary (RECORD)

| Preferred term | Meaning |
| --- | --- |
| **Statement tag binding** | Mode B adapter behavior that sets `observation.statementId` from test-source `S-nn` comment tags when present, else line-local id |
| **Inherited method tags** | Tag comment immediately above `[Fact]` / `def test_` / `func Test` (or within method before first assertion) applying to all assertions in that method until overridden |
| **Line-local statement id** | Default `statementId` derived from source line and assert construct (`csharp-125-Assert.Equal`) |

See [`tied-project/vocab/fidelity-research.md`](../../../vocab/fidelity-research.md) (statement tag binding row).

### Problem (current)

- C# Mode B runs succeed (`ok: true`) but verdict **UNRESOLVED**: every IMPL spec statement `S-01`..`S-21` lacks evidence, and every observation is “not in specification”.
- Root cause: [`compareDirection`](../../../../mcp-server/src/adversarial-inquiry/core.ts) matches **exact** `statementId`; adapters emit line-local ids only ([`csharp-evidence-adapter.ts`](../../../../mcp-server/src/adversarial-inquiry/csharp-evidence-adapter.ts)).
- Client aligned spec to semantic ids and tagged tests (`PayloadParserTests.cs`); tags are not read.

### Desired (summary)

| Slice | Deliverable |
| --- | --- |
| 0 | `statement-tag-binding.ts` + unit tests (grammar, inheritance, multi-tag, false-positive guards) |
| 1 | C# adapter: method scope + tagged `statementId`; clipboard-shaped RED snippets |
| 2 | Go, Minitest, JS adapters: same helper; one minimal test each |
| 3 | Extend `adversarial-inquiry-csharp-mode-b` fixture: IMPL ids `S-01`/`S-02` + tagged `.cs` test |
| 4 | LEAP: `tied-bundle/` + adoption doc subsection; IMPL pseudo-code block for binding |
| 5 | Mirror feedback; client smoke on `clipboard-file-deployment` / `IMPL-CSHARP_PAYLOAD_PARSER` |

Detail: [test-strategy.md](test-strategy.md) · CITDP: [CITDP-CSharp-Evidence-Binding.yaml](CITDP-CSharp-Evidence-Binding.yaml)

### Architecture

```mermaid
flowchart TB
  source[Test source with optional S-nn comments]
  bind[statement-tag-binding]
  adapter[Language evidence adapter]
  core[compareDirection exact statementId]
  spec[IMPL adversarial_inquiry.specification]
  source --> adapter
  adapter --> bind
  bind -->|"statementId S-nn or line-local"| core
  spec --> core
```

### Tag precedence (normative v1)

1. Tags on the same line as the assertion (trailing `// S-nn`).
2. Else nearest preceding comment-only line in the **current test method** matching the tag grammar.
3. Else line-local id (existing behavior).

Comment styles: `//` (C#, Go, JS/TS), `#` (Ruby).

### Unchanged behavior

- Mode A / checklist-only inquiry.
- Untagged Go/Ruby/JS fixtures using line-local spec ids (e.g. `gotest-13-t.Errorf`).
- C# assert subset matrix from csharp-mode-b.

### Non-goals

- IMPL YAML `evidence_binding` table consumed by core.
- Cross-method tag inference; class-level tags without method scope.
- Auto-rewrite client spec ids to line-local ids.

### Falsification (CITDP)

- Tagged C# test + IMPL `S-20` still yields completeness finding “no corresponding evidence” for `S-20`.
- Untagged Go fixture obligations change vs baseline.
- Tag parser treats narrative comments (`// Each test that covers…`) as binding tags.
- Comma-separated tag line binds only the first id.

### Costly choices (surface at build)

| Choice | Consequence |
| --- | --- |
| Shared binding across four adapters | One grammar mistake breaks multiple language Mode B paths |
| Method-scope heuristics without AST | Edge-case methods (partial classes, nested types) may miss inheritance |
| Multi-tag → duplicate observations | Obligation counts inflate; sponsor must accept or refine tag discipline |

---

## Do next

**`@build-plan`** — RED tests per [test-strategy.md](test-strategy.md), then implementation slices 0–5.

Do **not** start product code in refine-plan.