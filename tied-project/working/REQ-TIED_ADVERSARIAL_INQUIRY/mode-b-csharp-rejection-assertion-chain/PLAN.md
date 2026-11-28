---
name: Mode B C# rejection assertion chain
overview: "LEAP amend REQ-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE: suppress behavior obs for exception message asserts chained to Assert.Throws on same S-nn. Client fb-mx0p37mi-lzy37z Option B."
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-csharp-rejection-assertion-chain
refine: complete
plan_phase: pre-implementation
depth_tier: integrated
gate_policy: advisory
amend_reqs:
  - REQ-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE
client_feedback: fb-mx0p37mi-lzy37z
---

# PLAN — C# rejection assertion chain (Option B)

**Working folder:** `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-csharp-rejection-assertion-chain/`  
**Cursor plan:** `~/.cursor/plans/rejection_assertion_chain_7e7464d5.plan.md`  
**Upstream feedback:** client [`fb-mx0p37mi-lzy37z`](file:///Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-project/feedback.yaml) · store mirror **pending**  
**Predecessor:** [mode-b-fidelity-tag-kind-class](../mode-b-fidelity-tag-kind-class/PLAN.md) (kind-class + [client-smoke](../mode-b-fidelity-tag-kind-class/evidence/client-smoke-evidence.md))  
**Client witness:** `clipboard-file-deployment` · `IMPL-CSHARP_PAYLOAD_PARSER` · `PayloadParserTests.cs`  
**Artifacts:** [CITDP-Mode-B-CSharp-Rejection-Assertion-Chain.yaml](CITDP-Mode-B-CSharp-Rejection-Assertion-Chain.yaml) · [checklist-tracker.yaml](checklist-tracker.yaml) · [test-strategy.md](test-strategy.md)  
**Depth:** `integrated` · **gate_policy:** `advisory`  
**Build authority:** none until `@build-plan`

**Jev plan-skills adjunct:** skipped.  
**Plan process tools adjunct:** skipped.

---

## Sponsor decisions (recorded)

| Item | Choice |
| --- | --- |
| Kind rule | **Option B** — adapter rejection assertion chain (Throws + message assert = one establishing fact) |
| Token shape | **Amend** `REQ-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE` (+ ARCH/IMPL LEAP) — not a new REQ |
| Mechanism | **Suppress** redundant `behavior` observation (prefer over merge) |
| v1 scope | xUnit witness patterns; NUnit/MSTest documented if patterns differ |
| `core.ts` | **No change** expected (adapter cardinality only) |
| Rejected | Option A kind sets, C informational downgrade, D client spec split |

**Principle (store answer):** Message asserts on the caught exception verify rejection identity; they must not double-count as separate `behavior` facts for the same tagged rejection statement.

---

## Problem (witness)

After kind-class, PayloadParserTests Mode B still reports **~46–70** `tag_bound_semantic` **kind** mismatches. Rejection tests tag both `Assert.Throws` (`failure`) and `Assert.True(ex.Message…)` (`behavior`) with the same `S-nn` while IMPL spec rows are `kind: failure` (e.g. S-06).

---

## Desired behavior

In [`csharp-evidence-adapter.ts`](../../../../mcp-server/src/adversarial-inquiry/csharp-evidence-adapter.ts) post-pass within a test method:

1. Bind `var <id> = Assert.Throws<…>` (failure obs, tag-bound).
2. Suppress tagged **behavior** observations on following lines that reference `<id>.` and share the same `statementId`.

**Success (smoke):** Mode B on `ParsePayload` → **0** kind-only `tag_bound_semantic` for standard rejection chains; behavior statements S-03/S-10/S-16/S-20/S-21 unchanged.

---

## Out of scope

- Option A accepted kind sets on specification rows
- Client test or IMPL YAML edits
- `compareDirection` kind-class changes (prior slice)
- Store feedback mirror (close-out)

---

## Build sequence (@build-plan)

1. LEAP REQ/ARCH/IMPL + pseudo-code for `COLLAPSE_REJECTION_ASSERTION_CHAIN`.
2. RED **R1–R4** in `csharp-evidence-adapter.test.ts`.
3. GREEN adapter post-pass.
4. Adoption + vocab RECORD.
5. Client smoke → `evidence/client-smoke-evidence.md`.

---

## Verification

```bash
cd mcp-server && npm test -- src/adversarial-inquiry/csharp-evidence-adapter.test.ts src/adversarial-inquiry/core.test.ts
cd mcp-server && npx tsc -b
```

**Do next:** `@build-plan` on this folder.