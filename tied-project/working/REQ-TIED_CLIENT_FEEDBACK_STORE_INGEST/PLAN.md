---
name: Client feedback store ingest
request_token: REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST
working_slug: REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST
refine: refine-plan pass 1
plan_phase: pre-implementation
depth_tier: integrated
gate_policy: advisory
upstream_scope: feedback_skill_only
---

# PLAN — REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST (refined)

**Linked refine:** `@refine-plan` pass 1 (2026-11-28)  
**Source plan:** [`.cursor/plans/client_feedback_store_ingest_46e72217.plan.md`](file:///Users/fareed/.cursor/plans/client_feedback_store_ingest_46e72217.plan.md)  
**Tracker:** [`checklist-tracker.yaml`](checklist-tracker.yaml)  
**CITDP (working):** [`CITDP-REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST.yaml`](CITDP-REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST.yaml)  
**Test strategy:** [`test-strategy.md`](test-strategy.md)  
**Persist CITDP to `tied-project/citdp/`:** after `@build-plan` close-out  

**Jev plan-skills adjunct:** skipped (MCP feedback transport; no new plan-skill surface beyond bundled `/feedback`).  
**Plan process tools adjunct:** skipped (no BBCE/DAE CRAP scope in this refine pass).

---

## 1. Refine (Touchpoint 1 — RESOLVE)

| Sponsor / field term | Resolved meaning |
| --- | --- |
| **Feedback not reaching store** | Client **`tied_feedback_capture_observation`** writes only client **`feedback.yaml`**; store queue surfaces require manual proxy rows or unreadable client paths |
| **Dedicated folder** | Store committed root **`tied-project/client-feedback/inbox/{client_slug}/{store_feedback_id}.md`** plus index row in store **`feedback.yaml`** |
| **`upstream_to_store`** | Boolean MCP field; **`/feedback` skill sets true**; default **false** for raw MCP (sponsor choice 2026-11-28) |
| **`upstream` receipt block** | `disposition`, optional `store_feedback_id`, `body_ref`, `error` — does not imply notification or LEAP |
| **Phase 3 hinge reopen** | Kaizen channel = **filesystem dual-write** only; not webhook/issue (replaces `local_append_and_export_only` for skill-opt-in path) |
| **Client-originated vs proxy** | Rows with `context.source_origin: client_originated` and inbox **`body_ref`**; distinct from facilitator **`tied_feedback_add`** proxy during `@record-gf-trial` |
| **Local-first** | Local capture **must succeed** if store leg fails (`upstream.disposition: failed`) |

**Vocabulary PRELOAD:** [`feedback-to-tied.md`](../../vocab/feedback-to-tied.md), [`project-operations-mcp.md`](../../vocab/project-operations-mcp.md).

**Witness / prior art:** `fb-mvnyr5n2-aaeg1j` (capture gap), manual mirror `fb-mx0t6xh6-7hshg3` / [`client-feedback-fb-mx0t56kr.md`](../REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-tag-bound-kind-informational/evidence/client-feedback-fb-mx0t56kr.md).

### Consequence ladder

| Choice | Ladder | Disposition |
| --- | --- | --- |
| Auto upstream for all `tied_feedback_add` calls | **Costly** | **Reject** — skill flag only |
| Block local capture when store write fails | **Costly** | **Reject** — local-first |
| Store body only in `feedback.yaml` (no inbox files) | **Reversible** | **Reject** — sponsor asked for dedicated folder |
| `shareable_hashed` upstream in v1 | **Costly** | **Defer** |
| Backfill manual mirrors | **Reversible** | **Defer** (optional follow-up) |
| Extend `tied_feedback_operational_add` with same flag (skill fallback) | **Reversible** | **Accept** in build-plan wave 3 |

**Depth / gates:** `depth_tier: integrated`, `gate_policy: advisory`. Sub-adversarial inquiry pass: **deferred to build-plan** (`sub_adversarial_inquiry_pass: deferred_to_build_plan` in CITDP).

---

## 2. Plan (CITDP — build-plan map)

### 2.1 TIED stack (wave 0–1)

| Artifact | Action |
| --- | --- |
| `REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST` | New detail + index |
| `ARCH-TIED_CLIENT_FEEDBACK_STORE_INGEST` | Filesystem dual-write boundary, store path resolution |
| `IMPL-TIED_CLIENT_FEEDBACK_STORE_INGEST` | Sidecar pseudo-code: `RESOLVE_STORE_FEEDBACK_TARGET`, `WRITE_CLIENT_FEEDBACK_INBOX_MARKDOWN`, `APPEND_STORE_FEEDBACK_MIRROR`, `MERGE_UPSTREAM_INTO_CAPTURE_RECEIPT` |
| `semantic-tokens.yaml` | Register three tokens |
| [`feedback-to-tied.md`](../../vocab/feedback-to-tied.md) | RECORD: **client-feedback inbox**, **upstream disposition**, Phase 3 hinge note |
| [`docs/tied-kaizen-feedback-loop-plan.md`](../../docs/tied-kaizen-feedback-loop-plan.md) | Short Phase 3 filesystem ingest addendum (skill-opt-in) |
| `tied-project/client-feedback/README.md` | Inbox layout + provenance fields |

Depends on: **`REQ-FEEDBACK_TO_TIED`**, **`REQ-TIED_CLIENT_FEEDBACK_CAPTURE`**, **`REQ-TIED_FEEDBACK_REPORT_SKILL`**.

### 2.2 Runtime (wave 2–4)

| Path | Change |
| --- | --- |
| `mcp-server/src/feedback-upstream-store.ts` | New module (see test-strategy) |
| `mcp-server/src/feedback-capture.ts` | Post-local hook; extend `CaptureReceipt` |
| `mcp-server/src/tools/index.ts` | `upstream_to_store` on `tied_feedback_capture_observation`; optional on operational fallback |
| `tools/bundled-feedback-skill/SKILL.md` | Step 8 `upstream_to_store: true`; step 9 receipt fields |

**Store path resolution:** `{TIED_STORE_ROOT}/tied-project` via `resolveStoreRootFromEnv` + `PROJECT_DIR_NAME`; skip when store root resolves to same repo as client `project_root`.

**Store index row conventions** (align with existing mirrors in [`feedback.yaml`](../../feedback.yaml)):

- `context.source_origin: client_originated`
- `context.source_feedback_id` (client `fb-*`)
- `context.client_project` (slug)
- `context.body_ref` (relative to project root)
- `context.idempotency_key` when present
- Title pattern: `{title}` or `… (mirror {client_id})` — prefer concise title + full body in inbox file

### 2.3 IMPL pseudo-code

Sidecar: `tied-project/implementation-decisions/IMPL-TIED_CLIENT_FEEDBACK_STORE_INGEST-pseudocode.md`

Run **`pseudocode_validate`** before RED tests.

### 2.4 Test strategy

See [`test-strategy.md`](test-strategy.md). **RED before GREEN** per [`PROC-TIED_DEV_CYCLE`](../../tied-bundle/docs/processes.md).

### 2.5 Build-plan waves

| Wave | Action |
| --- | --- |
| 0 | Author REQ/ARCH/IMPL indexes + detail stubs; vocab; Kaizen addendum |
| 1 | IMPL sidecar + `pseudocode_validate` |
| 2 | RED: `feedback-upstream-store.test.ts` + capture/skill contract extensions |
| 3 | GREEN: `feedback-upstream-store.ts`, capture hook, MCP schema, skill |
| 4 | Add `client-feedback/README.md`; seed empty `inbox/.gitkeep` or first doc-only commit |
| 5 | `npx tsc -b`; targeted npm tests |
| 6 | `tied_validate_consistency`; advisory `verification` gate |
| 7 | Persist CITDP; `close_out`; traceable commit |

---

## 3. Implement boundary

| Refine (this pass) | `@build-plan` |
| --- | --- |
| PLAN + CITDP + tracker + test-strategy | Waves 0–7 |
| Vocab RECORD rows | Full REQ/ARCH/IMPL bodies |
| `pre_implementation` gate | Re-run if CITDP changes materially |
| No production code / RED files | All implementation |

---

## 4. Gate receipts (refine-plan)

| `pre_implementation` (pass 1) | **allowed: false** (advisory) | [`gates/pre_implementation-2026-11-29T00-35-16-007Z.json`](gates/pre_implementation-2026-11-29T00-35-16-007Z.json) |

Diagnostics: integrated depth pairing incomplete; tracker steps `risk-assessment`, `gate-pseudocode-validation`, `sub-adversarial-inquiry-pass` still **pending** — normal for refine-only. **`@build-plan`** must complete those subs and re-run gate before RED.

Detail: [`evidence/refine-plan-pass1.md`](evidence/refine-plan-pass1.md).

---

## 5. Satisfaction criteria (draft — mint at build-plan wave 0)

| Id | Criterion |
| --- | --- |
| SC-UPSTREAM-FLAG | `upstream_to_store` default false; true only when caller sets it |
| SC-SKILL-OPT-IN | `/feedback` SKILL requires `upstream_to_store: true` on capture |
| SC-INBOX-BODY | Store inbox markdown contains full witness description |
| SC-INDEX-LINK | Store `feedback.yaml` row links `source_feedback_id` + `body_ref` |
| SC-LOCAL-FIRST | Local capture ok when store leg fails |
| SC-IDEMPOTENT | Store replay does not duplicate inbox/store row |
| SC-SKIP-SAME-REPO | No store writes when client operates on store repo itself |

---

## 6. Related

| Artifact | Role |
| --- | --- |
| `REQ-TIED_CLIENT_FEEDBACK_CAPTURE` | Receipt discipline (complements transport) |
| `PLAN-TIED-KAIZEN-FEEDBACK-LOOP` | Prior Phase 3 deferral |
| `tools/bundled-record-gf-trial-skill` | Proxy ingest unchanged |
| Linked client env | `TIED_STORE_ROOT` in install `mcp.json` |