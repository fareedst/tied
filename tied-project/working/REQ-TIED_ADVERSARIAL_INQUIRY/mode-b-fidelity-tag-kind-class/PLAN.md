---
name: Mode B tag-bound kind-class match
overview: "LEAP amend REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH: tag-bound direction-A satisfaction on S-nn + kind only (no value text compare). Client fb-mx0nem3a-5cwple."
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-fidelity-tag-kind-class
refine: complete
plan_phase: close-out-ready
depth_tier: integrated
gate_policy: advisory
amend_reqs:
  - REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH
client_feedback: fb-mx0nem3a-5cwple
---

# PLAN — Tag-bound kind-class match

**Working folder:** `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-fidelity-tag-kind-class/`  
**Upstream feedback:** client [`fb-mx0nem3a-5cwple`](file:///Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-project/feedback.yaml) · store mirror **pending**  
**Predecessor:** [mode-b-fidelity-abc](../mode-b-fidelity-abc/PLAN.md) (post-build + [client-smoke](../mode-b-fidelity-abc/evidence/client-smoke-evidence.md))  
**Client witness:** `clipboard-file-deployment` · `IMPL-CSHARP_PAYLOAD_PARSER` · `PayloadParserTests.cs`  
**Artifacts:** [CITDP-Mode-B-Fidelity-Tag-Kind-Class.yaml](CITDP-Mode-B-Fidelity-Tag-Kind-Class.yaml) · [checklist-tracker.yaml](checklist-tracker.yaml) · [test-strategy.md](test-strategy.md)  
**Depth:** `integrated` · **gate_policy:** `advisory`  
**Build authority:** none until `@build-plan`

**Jev plan-skills adjunct:** skipped.  
**Plan process tools adjunct:** skipped.

---

## Sponsor decisions (recorded)

| Item | Choice |
| --- | --- |
| Token shape | **Amend** `REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH` (+ ARCH/IMPL LEAP) — no new REQ |
| Tag-bound match | `statementId` + **`kind`** satisfied → **no reliability finding**; **do not compare** `value` text to prose spec |
| Kind mismatch | Reliability remains (`tag_bound_semantic`) |
| Untagged | Strict `kind` + `value` unchanged |
| Order (tag-bound) | **Skip** order mismatch findings on direction A (multi-assertion per S-nn) |
| Value drift | **Silent** (no informational finding) |

**LEAP note:** Supersedes abc PLAN and test **A1** that treated value mismatch as advisory `tag_bound_semantic` — value text is **out of scope** for tag-bound satisfaction.

---

## Problem (witness)

Post-abc smoke: **106** direction-A `tag_bound_semantic` reliability rows; completeness **0**. Cause: [`compareDirection`](../../../../mcp-server/src/adversarial-inquiry/core.ts) compares exact `observation.value` to one prose `statement.value` per `S-nn` while many assertions share a tag.

```mermaid
flowchart LR
  subgraph problem [Today abc]
    spec[One prose value per S-nn]
    tests[N assertions same S-nn]
    cmp[compareDirection A]
    spec --> cmp
    tests --> cmp
    cmp --> rows[106 tag_bound_semantic]
  end
  subgraph after [After kind-class]
    tests2[Tagged obs by S-nn + kind]
    cmp2[Kind match then skip value]
    tests2 --> cmp2
    cmp2 --> clean[0 value-only tag_bound rows]
  end
```

---

## Desired behavior

In `compareDirection` direction **A**, when `evidenceBinding === statement_tag`:

1. If `observation.kind === statement.kind` → **no** value or order reliability findings for that pair.
2. If kinds differ → reliability finding (kind mismatch).
3. Untagged observations → existing strict compare.

**Success (smoke):** Re-run Mode B on PayloadParserTests — `tag_bound_semantic` count **0** (except true kind mismatches); verdict improves vs UNRELIABLE@106.

---

## Out of scope

- Client IMPL / test edits
- B/C behavior from abc
- Informational value-drift findings (sponsor chose **silent**)
- Store `feedback.yaml` mirror (close-out)

---

## Build sequence (@build-plan)

1. LEAP REQ/ARCH/IMPL + pseudo-code for kind-class branch.
2. RED **K1–K4** in `core.test.ts` (replace abc **A1**).
3. GREEN `core.ts` `compareDirection`.
4. Adoption doc + vocab RECORD.
5. Client smoke → `evidence/client-smoke-evidence.md`.

---

## Verification (post-build target)

```bash
cd mcp-server && npm test -- src/adversarial-inquiry/core.test.ts
cd mcp-server && npx tsc -b
```

Client MCP Mode B smoke — same args as [abc client-smoke](../mode-b-fidelity-abc/evidence/client-smoke-evidence.md).

**Do next:** Optional `@close-out` (store feedback mirror deferred). Optional follow-on: kind taxonomy for 46 residual `tag_bound_semantic` rows.