# change-definition — Option C informational

**Current:** Tag-bound kind mismatch → `reliability` → `UNRELIABLE` (19 rows on ParsePayload post rejection-chain).

**Desired:** Default kind mismatch → `informational`; polarity contradiction → `reliability`; verdict **PASS** when completeness satisfied and no reliability rows.

See [CITDP](../CITDP-Mode-B-Tag-Bound-Kind-Informational.yaml).

**Non-goals:** Option A, client IMPL edits, adapter changes, informational value drift.