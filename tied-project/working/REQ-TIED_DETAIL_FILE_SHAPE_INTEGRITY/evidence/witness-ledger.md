# Witness ledger — hl7receiver double-wrap Kaizen (epistemic gate)

**date:** 2026-11-29  
**request_token:** REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY

Receipt ingest: **complete** (local + store IDs). Store **did not** validate causes (`observation_kind`/`impact` unknown; `evidence_refs_validated` empty). Rows below stay **witness-only** until Phase 0 tests mark **confirmed** or **refuted**.

| Store ID | Local ID | Theme | Witness test | Status |
| --- | --- | --- | --- | --- |
| fb-mx1dkpme-q5uehl | fb-mx1dkpmb-1eebla | Loader/updater accepts double-wrap | R0.1 | confirmed |
| fb-mx1dkpz4-nle3mq | fb-mx1dkpz3-lwc4xb | Consistency misses inner refs | R0.2 | confirmed |
| fb-mx1dkqbm-dyoxa6 | fb-mx1dkqbl-nrzkwe | Lint + repair command | R1, R4, store scan R0.3 | confirmed |
| fb-mx1dkqny-42esbh | fb-mx1dkqnx-3fzbqv | Agent hand-edited YAML | Process checklist in PLAN §0 | confirmed (process) |

**Store corpus measurement (R0.3 support):** 229 / 944 detail YAMLs under store `tied-project/` show nested token key (2026-11-29 script). Confirms witness scale; does not alone confirm loader failure mode.

**Outcome recording:** Complete (2026-11-29) — `tied_feedback_outcome_record` ×4; `outcome: improved`; `countermeasure_ref: REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY` (append `@{commit}` on traceable-commit).

| Store ID | observation_id |
| --- | --- |
| fb-mx1dkpme-q5uehl | oo-mx1et01b-4fru2s |
| fb-mx1dkpz4-nle3mq | oo-mx1et0sl-3a8ala |
| fb-mx1dkqbm-dyoxa6 | oo-mx1et1n2-flcxx8 |
| fb-mx1dkqny-42esbh | oo-mx1et28s-wwytes |