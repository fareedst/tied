# Session handoff — appendLedger disposition round-trip

## Build changelog (2026-11-28)

- GREEN: `ingestExistingLedgerLine` in `checklist-integration.ts`; disposition skipped, unknown kind throws `unknown_ledger_line_kind:*`.
- Tests: `appendLedger disposition round-trip` in `checklist-integration.test.ts` (T-APPEND-D1/D2/D3).
- Verified: `npx tsc -b`; 12 tests pass in checklist-integration + finding-disposition suites; `npm run build`.

## Plan refine changelog (2026-11-28)

- RED harness: `persistWorkingArtifacts` double-call with seeded disposition line (no `appendLedger` export).
- Unknown kind diagnostic: `unknown_ledger_line_kind:{kind}`.
- Optional `ledger-line-kinds.ts` for replay/append parity.
- Mode B parent PLAN: `plan_phase: close-out-ready` with explicit blocker link.

## Plan execution steps

1. `@build-plan` — RED `T-APPEND-D1`–`D4` in `checklist-integration.test.ts`.
2. GREEN `appendLedger` + `LedgerLine` union in `checklist-integration.ts`.
3. LEAP amend `IMPL-TIED_ADVERSARIAL_INQUIRY` pseudo-code (`APPEND_FINDING_LEDGER`).
4. `npm test` + `tsc -b` under `mcp-server/`.
5. Retest client disposition smoke from predecessor folder when dist rebuilt.

## Paths

- PLAN: `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/append-ledger-disposition-roundtrip/PLAN.md`
- CITDP: `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/append-ledger-disposition-roundtrip/CITDP-Append-Ledger-Disposition-Roundtrip.yaml`
- Tracker: `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/append-ledger-disposition-roundtrip/checklist-tracker.yaml`