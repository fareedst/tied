---
name: Mode B tag-bound kind informational (Option C)
overview: "LEAP amend REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH: tag-bound direction-A kind mismatches emit informational findings (listed, not verdict-driving); polarity contradiction heuristic keeps true mismatches as reliability."
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-tag-bound-kind-informational
refine: complete
plan_phase: close-out-ready
depth_tier: integrated
gate_policy: advisory
amend_reqs:
  - REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH
client_feedback: fb-mx0p37mi-lzy37z
sponsor_decision: option_c_with_polarity_contradiction_guard
---

# PLAN — Tag-bound kind informational (Option C)

**Working folder:** `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-tag-bound-kind-informational/`  
**Cursor plan:** `~/.cursor/plans/option_c_kind_informational_59c7260a.plan.md`  
**Upstream feedback:** client [`fb-mx0p37mi-lzy37z`](file:///Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-project/feedback.yaml) (sponsor selected **Option C** with contradiction guard after rejection-chain **Option B**)  
**Predecessor:** [mode-b-csharp-rejection-assertion-chain](../mode-b-csharp-rejection-assertion-chain/PLAN.md) · [client-smoke](../mode-b-csharp-rejection-assertion-chain/evidence/client-smoke-evidence.md)  
**Client witness:** `clipboard-file-deployment` · `IMPL-CSHARP_PAYLOAD_PARSER` · `ParsePayload` · `PayloadParserTests.cs`  
**Artifacts:** [CITDP-Mode-B-Tag-Bound-Kind-Informational.yaml](CITDP-Mode-B-Tag-Bound-Kind-Informational.yaml) · [checklist-tracker.yaml](checklist-tracker.yaml) · [test-strategy.md](test-strategy.md) · [pseudo-code-draft.md](pseudo-code-draft.md)  
**Depth:** `integrated` · **gate_policy:** `advisory`  
**Build authority:** none until `@build-plan`

**Jev plan-skills adjunct:** skipped.  
**Plan process tools adjunct:** skipped.

---

## Sponsor decisions (recorded)

| Item | Choice |
| --- | --- |
| Option | **C** — kind API label mismatches are **informational**, not verdict-driving |
| Rejected | **A** (spec kind sets), blocking kind mismatch (kind-class), client spec split **D** |
| Contradiction guard | **Polarity value heuristic** — reliability only for success-on-rejection or throws-on-success |
| Token shape | **Amend** `REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH` (+ ARCH/IMPL LEAP) |
| Scope | `core.ts` + `types.ts` only; **no** adapter changes |
| Baseline | Post–rejection-chain: **19** `tag_bound_semantic` **reliability** rows, verdict **UNRELIABLE** |

**Principle (sponsor):** Kind is a label from the assertion API, not a separate behavioral fact. The spec states behavior once; verdict should reflect completeness, unresolved evidence, and **contradictions** — not xUnit vs failure taxonomy noise.

**Relation to Option B:** Rejection-chain adapter collapse remains; Option C addresses residual kind rows (e.g. `Assert.Equal@S-06`, `AssertRejected` chains).

---

## Problem

[`compareDirection`](../../../../mcp-server/src/adversarial-inquiry/core.ts) emits **reliability** when tag-bound direction-A kinds differ. [`classifyFidelity`](../../../../mcp-server/src/adversarial-inquiry/core.ts) sets **UNRELIABLE** on any reliability finding.

After kind-class + rejection-chain, client smoke still reports **19** tag-bound kind mismatches that are labeling-only for sponsor intent.

```mermaid
flowchart TD
  subgraph today [Today]
    km[kind mismatch tag-bound A]
    km --> rel[reliability tag_bound_semantic]
    rel --> verdict[UNRELIABLE]
  end
  subgraph target [Option C]
    km2[kind mismatch tag-bound A]
    km2 --> heur{IS_TAG_BOUND_POLARITY_CONTRADICTION}
    heur -->|no| info[informational tag_bound_semantic]
    heur -->|yes| rel2[reliability]
    info --> verdict2[PASS when no other reliability]
    rel2 --> verdict3[UNRELIABLE]
  end
```

---

## Desired behavior

1. Extend `FidelityFindingKind` with **`informational`**.
2. On tag-bound direction A, when `observation.kind !== statement.kind`:
   - If `isTagBoundPolarityContradiction(statement, observation)` → **reliability** + `tag_bound_semantic`.
   - Else → **informational** + `tag_bound_semantic` (listed in report).
3. `classifyFidelity`: `hasReliability` counts only `kind === "reliability"` (not informational).
4. Kind-class satisfaction (match → skip value/order) unchanged.

### Polarity heuristic v1

| Spec kind | Obs kind | Reliability when |
| --- | --- | --- |
| `failure` | `behavior` | Success-path assert (`Assert.Equal|True|False|Empty|NotNull|Null`) **and** value lacks rejection-support tokens (`Throws`, `AssertRejected`, `.Message`, `ex.`, `Exception`) |
| `behavior` | `failure` | Value contains throws-style rejection (`Assert.Throws`, `Assert.ThrowsException`, `Assert.ThrowsAsync`) |

Pseudo-code block: `IS_TAG_BOUND_POLARITY_CONTRADICTION` in IMPL sidecar (amend at build).

**Success (smoke):** ParsePayload Mode B → **verdict PASS** (completeness 0), **19** informational kind rows, **0** verdict-driving tag-bound kind reliability (unless a true contradiction appears).

### Verdict contract (sponsor)

| Finding kind | Listed in report | Drives `UNRELIABLE` |
| --- | --- | --- |
| `completeness` | yes | yes |
| `reliability` (incl. polarity contradiction) | yes | yes |
| `reliability` (`semantic_fidelity`, untagged, revision, orphan) | yes | yes |
| `informational` (`tag_bound_semantic` kind label) | yes | **no** |
| Unresolved / unreliable **observation** | via reliability | yes |

**Informational message (v1):** `Kind label differs from specification (informational).`

**Pseudo-code draft:** [pseudo-code-draft.md](pseudo-code-draft.md) → amend [IMPL-TIED_AI_TAG_BOUND_STATEMENT_MATCH-pseudocode.md](../../../implementation-decisions/IMPL-TIED_AI_TAG_BOUND_STATEMENT_MATCH-pseudocode.md) at build (supersedes kind-class “emit reliability” on kind mismatch).

### Client witness taxonomy (post rejection-chain baseline)

Expect **informational** for residual ParsePayload rows (not polarity contradictions):

| Pattern | Example | Why informational |
| --- | --- | --- |
| `failure` spec + `behavior` obs via helper | `Assert.Equal@S-06` | Rejection-support / helper identity, not success-path |
| `behavior` spec + `failure` obs via `AssertRejected` | `S-03`, `S-10`, `S-16` | Throws not in isolated obs value; not throws-on-success |
| Mixed asserts | `Assert.True@S-18`, `Assert.False@S-21`, `Assert.Empty@*` | Kind label only |

Build must confirm with client smoke; if any row trips **K5/K6**, fix heuristic before closing.

### Test migration (kind-class → Option C)

| Test | Action in `@build-plan` |
| --- | --- |
| **K2** (`core.test.ts`) | Change expectation: `informational` + `tag_bound_semantic`; `classifyFidelity().verdict !== UNRELIABLE` when only this finding |
| **K2′** | Explicit non-contradiction case (failure spec + `ex.Message` behavior assert) |
| New **K5–K7** | Per [test-strategy.md](test-strategy.md) |

---

## Out of scope

- Option A kind sets on specification rows
- Client IMPL / test / YAML edits
- C# adapter changes
- Informational **value** drift (still silent)
- Store `feedback.yaml` mirror (close-out)

---

## Build sequence (@build-plan)

1. LEAP REQ/ARCH/IMPL + pseudo-code `IS_TAG_BOUND_POLARITY_CONTRADICTION` + amend `COMPARE_DIRECTION_TAG_BOUND_KIND_CLASS`.
2. RED **K2′, K5–K8** in `core.test.ts` (update legacy **K2**).
3. GREEN `compareDirection` + `types.ts` + verdict filter.
4. Adoption + vocab RECORD.
5. Client smoke → `evidence/client-smoke-evidence.md`.

---

## Verification

```bash
cd mcp-server && npm test -- src/adversarial-inquiry/core.test.ts
cd mcp-server && npx tsc -b
```

**Do next:** Optional `@close-out` (store feedback mirror deferred).