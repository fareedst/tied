# Session handoff — Mode B fidelity / spec id join

| Field | Value |
| --- | --- |
| **handoff_kind** | `session` |
| **date** | 2026-11-28 |
| **request_token** | REQ-TIED_ADVERSARIAL_INQUIRY |
| **sub_scope** | mode-b-fidelity-spec-join |
| **prompt_type** | `@handoff` |
| **plan_phase** | `pre-implementation` |
| **gate_policy** | `advisory` |
| **depth_tier** | `integrated` (proposed — fidelity + orchestrator) |

## Resume prompt

> **`@refine-plan`** (or **`@debug`** then refine) on this sub-scope. Store feedback **`fb-mx0jr2s0-7jzzoy`**: after adapter **S-nn** tagging ([csharp-evidence-binding](../csharp-evidence-binding/PLAN.md)), client `PayloadParserTests` still gets completeness gaps and reliability “does not match” because **`compareDirection`** joins spec `statement.id` to evidence `statementId`, while **`extractSpecification`** often emits `statement-{n}` from pseudo-code lines, not `S-nn`. Next: RED test in `core.test.ts` + orchestrator spec bridge + adoption diagnostic. Client: `clipboard-file-deployment` (57/57 tests green).

## Plan spine

| Kind | Path |
| --- | --- |
| PLAN | [../PLAN.md](../PLAN.md) |
| Predecessor build | [../csharp-evidence-binding/PLAN.md](../csharp-evidence-binding/PLAN.md) (`fb-mwzww6oe-eiwcy3` adapter slice) |
| Feedback (store) | [tied-project/feedback.yaml](../../../../feedback.yaml) → `fb-mx0jr2s0-7jzzoy` |
| Prior store mirror | `fb-store-csharp-binding-mwzww6oe` |
| Debug thread | Client experiment: inline S-05 asserts — ruled out test-shape workaround |

## Problem (current)

| Symptom | Layer |
| --- | --- |
| Completeness: every `S-nn` “no corresponding evidence” | Spec ids `statement-N` ≠ evidence `S-nn` |
| Reliability: `Throws@S-05`, `Assert.True@S-05` “does not match” | Strict `kind` + `value` match when ids overlap |
| Client inlining `AssertRejected` → direct asserts | **No change** to inquiry output |

## Desired (summary)

1. **Orchestrator** — When pseudo-code or IMPL detail lists `S-nn` specification entries (or tagged blocks), populate `adversarial_inquiry.specification` with those ids, not only `parseSpecification` line indices.
2. **Fidelity** — Document proof boundary for assertion-line `value` vs spec prose; optional normalization or structured IMPL `specification` arrays (sponsor choice at refine).
3. **Operator** — Adoption doc diagnostic when evidence ids are `S-nn` but spec ids are `statement-*`.

## Code anchors (store)

| File | Role |
| --- | --- |
| `mcp-server/src/adversarial-inquiry/core.ts` | `compareDirection`, `parseSpecification` |
| `mcp-server/src/adversarial-inquiry/project-orchestrator.ts` | `extractSpecification` |
| `mcp-server/src/adversarial-inquiry/statement-tag-binding.ts` | Evidence-side tags (done) |
| `mcp-server/src/adversarial-inquiry/csharp-evidence-adapter.ts` | Client smoke path |

## Plan execution steps

**Last updated:** 2026-11-28 · **prompt_type:** `build-plan` · **PLAN:** [../PLAN.md](../PLAN.md) (`plan_phase: post-build`)

### Required (next session)

- [x] **capture-failure-red** — Fixture or clipboard-style minimal repro: spec `statement-1` + evidence `S-05` → completeness + mismatch findings (`core.test.ts`)
- [x] **refine-plan-sponsor** — Pseudo-code S-nn extraction + structured array precedence; **no** value normalization (see PLAN § Sponsor decisions)
- [x] **author-plan-citdp** — PLAN + CITDP + test-strategy under this folder
- [x] **build-orchestrator-spec** — `extractSpecification` / spec builder honors `S-nn`
- [x] **build-fidelity-join** — Join policy + tests; client Mode B smoke on `PayloadParserTests` (store tests green; client smoke deferred)
- [x] **adoption-doc** — § diagnostic + operator sequence update
- [ ] **feedback-close-loop** — Reference `fb-mx0jr2s0-7jzzoy` in close-out / optional `tied_feedback_promote`

### Optional

- [ ] Mirror entry on client `feedback.yaml` when store ships fix
- [ ] LEAP `tied-bundle/` IMPL pseudo-code for `COMPARE_DIRECTION` if block comments required

### Recommendations

- Start with **`@debug`** capture using store `clipboard-file-deployment` input JSON if available, or minimal fixture under `mcp-server/test/fixtures/`.
- Do **not** ask client to inline all rejection tests — confirmed negative experiment.
- **Costly choice:** Relaxing `value` equality weakens semantic_fidelity; prefer explicit IMPL `specification` rows with `id: S-nn` and `kind: behavior` aligned to adapter kinds.

### Changelog (this sub-scope)

- 2026-11-28 `@handoff`: filed from submitted store feedback `fb-mx0jr2s0-7jzzoy`
- 2026-11-28 `refine-plan`: PLAN, CITDP, test-strategy, tracker; gate advisory `allowed: false` (integrated pairing pending build)
- 2026-11-28 `build-plan`: specification-from-pseudocode + orchestrator/core wiring; adoption doc; see [build-plan-evidence.md](build-plan-evidence.md)

## Environment

| Key | Value |
| --- | --- |
| **workspace_root** | `/Users/fareed/Documents/dev/chatgpt/stdd` |
| **TIED_BASE_PATH** | `/Users/fareed/Documents/dev/chatgpt/stdd/tied-project` |
| **execution_site** | store |
| **client_reference** | `clipboard-file-deployment` / `PayloadParserTests.cs` |
| **git policy** | no push unless sponsor asks; `feedback.yaml` row uncommitted until close-out |

## Requirements and dependencies

| Field | Value |
| --- | --- |
| **Primary REQ** | `REQ-TIED_ADVERSARIAL_INQUIRY` (amend-only) |
| **Related** | `REQ-CSHARP_DEPLOY_APP` (client unblock) |
| **depends_on** | [csharp-evidence-binding](../csharp-evidence-binding/) adapter build |
| **blocks** | Client integrated Mode B fidelity pass on full `S-01`…`S-21` matrix |

## Related and pending prior requests

| id | kind | status | evidence |
| --- | --- | --- | --- |
| csharp-evidence-binding | build | **post-build** | [../csharp-evidence-binding/evidence/session-handoff.md](../csharp-evidence-binding/evidence/session-handoff.md) |
| csharp-mode-b | build | **complete** | [../csharp-mode-b/](../csharp-mode-b/) |
| tier2-traceability-sponsor-pick | sponsor_pick | **complete** | unrelated TS dogfood |

## Finished this session

| Item | Evidence |
| --- | --- |
| Store feedback submitted | `fb-mx0jr2s0-7jzzoy` in `tied-project/feedback.yaml` |
| Handoff for follow-on work | this file |

## Completion signals

| Signal | Status |
| --- | --- |
| **Machine** | **partial** — unit tests green; verification gate not_run |
| **Process** | **build complete** — close-out / feedback loop pending |
| **Ledger** | N/A |

## Do next

1. **`@close-out`** — `tied_validate_consistency`, feedback `fb-mx0jr2s0-7jzzoy` loop, optional client Mode B re-run.
2. Or sponsor re-run Mode B on `clipboard-file-deployment` and append [client-smoke-evidence.md](client-smoke-evidence.md).

## Constraints

- Amend-only on existing adversarial-inquiry tokens unless refine mints nothing new.
- Adapter tag binding behavior must not regress (untagged line-local ids).

## Repeatable verification (target)

```bash
cd mcp-server && npm test -- src/adversarial-inquiry/core.test.ts
# After build: tied-cli.sh tied_adversarial_inquiry_run @…/client Mode B input
```