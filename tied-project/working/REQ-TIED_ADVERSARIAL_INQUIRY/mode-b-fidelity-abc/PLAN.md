---
name: Mode B fidelity A/B/C (three REQs)
overview: "Mint three store REQs from client fb-mx0lzfzl-0tlhdj: tag-bound match (A), test-only completeness (B), C# helper trace (C)."
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-fidelity-abc
refine: complete
plan_phase: post-build
depth_tier: integrated
gate_policy: advisory
program_reqs:
  - REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH
  - REQ-TIED_AI_MODE_B_TEST_ONLY_COMPLETENESS
  - REQ-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE
client_feedback: fb-mx0lzfzl-0tlhdj
---

# PLAN — Mode B fidelity A/B/C (three REQs)

**Working folder:** `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-fidelity-abc/`  
**Upstream feedback:** client [`fb-mx0lzfzl-0tlhdj`](file:///Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-project/feedback.yaml) · store mirror **pending**  
**Predecessors:** [csharp-evidence-binding](../csharp-evidence-binding/PLAN.md), [mode-b-fidelity-spec-join](../mode-b-fidelity-spec-join/PLAN.md) (post-build), [REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION](../../REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION/PLAN.md)  
**Client witness:** `clipboard-file-deployment` · `IMPL-CSHARP_PAYLOAD_PARSER` · `REQ-CSHARP_DEPLOY_APP`  
**Artifacts:** [CITDP-Mode-B-Fidelity-ABC.yaml](CITDP-Mode-B-Fidelity-ABC.yaml) · [checklist-tracker.yaml](checklist-tracker.yaml) · [test-strategy.md](test-strategy.md)  
**Depth:** `integrated` · **gate_policy:** `advisory`  
**Build authority:** none until `@build-plan`

**Jev plan-skills adjunct:** skipped.  
**Plan process tools adjunct:** skipped.

---

## Sponsor decisions (add-feature, recorded)

| Item | Choice |
| --- | --- |
| Token shape | **Three new REQ tokens** |
| **(A) Match** | Tag-bound test evidence satisfies direction-**A** coverage; value/kind mismatch → **`tag_bound_semantic`** (advisory, not completeness-equivalent) |
| **(B) Completeness** | Empty / omitted `production_evidence` → **skip direction-B** compare (`test_only` profile) |
| **(C) Helpers** | Same-file one-hop `AssertRejected` expansion when method has `// S-nn`; untagged → `helper_assertion_unbound` diagnostic |

**LEAP note:** Supersedes mode-b-fidelity-spec-join “no value relaxation” **only** for tag-bound tier (not global).

---

## Three REQ tokens (mint at build-plan)

| ID | Owns |
| --- | --- |
| `REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH` | Match rules, evidence binding metadata, proof boundaries |
| `REQ-TIED_AI_MODE_B_TEST_ONLY_COMPLETENESS` | Orchestrator profile, skip direction B |
| `REQ-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE` | C# adapter helper expansion |

Each REQ gets ARCH + IMPL siblings in store `tied-project/` only. Amend `REQ-TIED_ADVERSARIAL_INQUIRY` / `IMPL-TIED_ADVERSARIAL_INQUIRY` **related_to** only.

---

## Problem (witness summary)

| Symptom | Mechanism today |
| --- | --- |
| Tagged evidence + reliability “does not match” | [`compareDirection`](../../../../mcp-server/src/adversarial-inquiry/core.ts) exact `kind` + `value` after id join |
| 21× completeness | All **`direction: "B"`** — empty [`productionEvidence`](../../../../mcp-server/src/adversarial-inquiry/project-orchestrator.ts) when omitted |
| Untagged `AssertRejected` | Line-local `statementId` → orphan reliability |

```mermaid
flowchart TB
  subgraph today [Today]
    spec[IMPL specification S-01..S-21]
    tests[Test evidence tagged S-nn]
    prod[Production evidence empty]
    cmpA[compareDirection A]
    cmpB[compareDirection B]
    spec --> cmpA
    tests --> cmpA
    spec --> cmpB
    prod --> cmpB
    cmpA --> relA[Reliability value mismatch]
    cmpB --> compB[21 completeness B]
  end
  subgraph after [After A plus B]
    tests --> cmpA2[compareDirection A with tag_bound tier]
    cmpA2 --> relAdvisory[Advisory tag_bound_semantic]
    cmpB2[Skip B when test_only profile]
  end
```

---

## Desired behavior by REQ

### A — `REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH`

1. Adapter marks observations with **`evidenceBinding: "statement_tag"`** when `statementId` came from tag resolution.
2. Direction **A**: tag-bound + spec id present → reliability on value/kind mismatch uses **`proofBoundary: tag_bound_semantic`**.
3. Advisory gate policy does not treat `tag_bound_semantic` as completeness-blocking.
4. Adoption doc: “tags bind id; value alignment optional in advisory Mode B”.

### B — `REQ-TIED_AI_MODE_B_TEST_ONLY_COMPLETENESS`

1. Profile **`evidence_locus_profile: "test_only"`** when Mode B omits production observations.
2. Skip `compareDirection(..., "B", ...)`; metadata **`production_completeness: not_applicable_test_only`**.
3. Non-empty structured `production_evidence` → unchanged full A+B.

### C — `REQ-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE`

1. Same-file one-hop `AssertRejected` (v1 list): inherit `// S-nn` on inner supported asserts (**supplement** call-site observation).
2. Untagged helper → **`helper_assertion_unbound`** diagnostic; suppress orphan reliability for line-local id.

---

## Out of scope

- Global value normalization for **untagged** evidence
- Roslyn / multi-file helper tracing
- Client test edits beyond optional tags
- Store `feedback.yaml` mirror (close-out)

---

## Build sequence (@build-plan)

1. Mint 3× REQ/ARCH/IMPL + pseudo-code.
2. Implement **B → A → C**.
3. Cross-repo smoke `clipboard-file-deployment`.
4. Adoption doc + vocab `feedback-to-tied.md` evidence ref rules (optional).

---

## Verification (post-build target)

```bash
cd mcp-server && npm test -- src/adversarial-inquiry/core.test.ts src/adversarial-inquiry/csharp-evidence-adapter.test.ts
```

Client MCP fresh → Mode B on `IMPL-CSHARP_PAYLOAD_PARSER`. Expect: no direction-B completeness; `tag_bound_semantic` label on value deltas; quieter helper lines.

**Do next:** Rebuild dist, client smoke, then `@close-out`.