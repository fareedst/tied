# Test strategy — REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST

**CITDP:** [`CITDP-REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST.yaml`](CITDP-REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST.yaml)  
**Depth:** `integrated` · **gate_policy:** `advisory`  
**Authority:** RED in `@build-plan` only (no test files in refine-plan).

---

## Module boundaries

| Module | Responsibility | Mock strategy |
| --- | --- | --- |
| `feedback-upstream-store` | Resolve store `tied-project/`, write inbox markdown, append store `feedback.yaml` mirror, idempotency | Temp `mkdtemp` client + store trees; env `TIED_STORE_ROOT` |
| `feedback-capture` | After local write, invoke upstream module when flagged; merge `upstream` into receipt | Mock `ingestFeedbackToStore` or temp dirs |
| MCP `tied_feedback_capture_observation` | Pass `upstream_to_store` through normalize + capture | Handler composition test pattern from `feedback-capture` tests |

---

## RED themes (unit) — `feedback-upstream-store.test.ts`

| Id | Theme | Assert |
| --- | --- | --- |
| U1 | Happy path | Store inbox file exists; store `feedback.yaml` row has `context.body_ref`, `source_feedback_id`, `source_origin: client_originated` |
| U2 | `skipped_not_requested` | `upstream_to_store: false` → no store files |
| U3 | `skipped_no_store` | No `TIED_STORE_ROOT` or store root === client project root |
| U4 | `skipped_privacy` | Privacy tier not `operator_local` |
| U5 | `failed` local ok | Simulated store write error → capture still `ok: true` locally; `upstream.disposition: failed` |
| U6 | Idempotent replay | Same `idempotency_key` → `idempotent_replay`; no second inbox file |
| U7 | Path safety | `client_slug` with `../` rejected or sanitized |
| U8 | Body content | Inbox markdown contains title, description, client receipt id, ISO timestamps |

---

## RED themes — extend `feedback-capture.test.ts`

| Id | Theme | Assert |
| --- | --- | --- |
| C1 | Receipt shape | `receipt.upstream` object present when flag true |
| C2 | Flag normalization | `delivery.upstream_to_store` in event accepted |

---

## Contract / e2e (no new UI)

| File | Assert |
| --- | --- |
| `e2e/feedback-skill.test.ts` | SKILL step 8 passes `upstream_to_store: true`; step 9 documents `store_feedback_id` / `body_ref` |
| `e2e/client-feedback-capture-contract.test.ts` | Close-out / skill references filesystem store ingest or `client-feedback/inbox` |

---

## Composition

Optional: extend `feedback-capture` MCP test or add `feedback-upstream-store.mcp.test.ts` if handler wiring needs isolation.

---

## Security / proof boundaries

- No network transport in v1 — filesystem only.
- No secrets in inbox markdown; skill redaction rules unchanged.
- Store writes confined under `{TIED_STORE_ROOT}/tied-project/` (never `tied-bundle/`).

---

## Verification gate (build-plan)

- `npx tsc -b` in `mcp-server`
- Targeted: `npm test -- feedback-upstream-store feedback-capture feedback-skill client-feedback-capture`
- `tied_validate_consistency` after REQ/ARCH/IMPL index writes
- `tied_verify` when REQ status uses verification-gated mode

---

## Out of scope for tests

- GitHub issue creation
- Notification channels
- Historical mirror backfill
- `tied_feedback_analysis_digest` consuming `body_ref` (manual smoke only if needed)