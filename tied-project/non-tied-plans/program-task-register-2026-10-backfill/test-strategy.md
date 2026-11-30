# Test strategy — program-task-register-2026-10-backfill

**Approach:** Manual review (refine pass 1, 2026-11-29).

| Id | Check |
| --- | --- |
| T1 | `evidence/register-inventory-2026-10.v1.md` with `classification` column |
| T2 | §4 has **November 2026 (primary)** and **October 2026 (complement)** subsections |
| T3 | No duplicate top-level slug between Nov and Oct tables |
| T4 | **≥12** Oct complement §4 rows (rollup LG P1–P4 counts as 1) **and** **≥6** archive lines dated 2026-10 |
| T5 | §6 cites scan count (~58) and links Oct inventory |
| T6 | `git diff --stat` limited to register + this slug evidence (+ optional dogfood inventory pointer) |
| T7 | Every new Oct §4 row has handoff or PLAN link |
| T8 | §3 P-row changes ≤ 2 (if any, must cite inventory P-row delta) |