# translate-sponsor-intent — mode-b-fidelity-spec-join (ring P1)

**Ring P1:** `fb-mx2h1asq-p4d5kx` · client `fb-mx2h1asm-kngvsn` · LEAP `lp-2026-11-29T23-41-50-394Z-fc5ab09f8814`

**Resolved intent (pass 2):**

- After v1 id join, pointer validation still shows **orphan `statement-1`..`statement-6`** completeness alongside satisfied `S-01`..`S-12`.
- Sponsor rejects **double obligation** (tagged + legacy `statement-N` in one sidecar).
- When pseudo sidecar contains **any** `S-nn`, completeness targets **S-nn only** — untagged lines are non-obligating prose.
- **Do not** relax `compareDirection` value equality.
- Document expected behavior in adoption doc.

**v1 intent (unchanged):** `fb-mx0jr2s0-7jzzoy` id join for tagged lines remains the base.