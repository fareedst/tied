# translate-sponsor-intent — kind-class

**Feedback:** `fb-mx0nem3a-5cwple` (client `feedback.yaml`)

**Resolved intent:**

- Tag-bound direction-A **satisfaction** = shared `statementId` (S-nn) + **kind class** (`behavior` vs `failure`).
- **Do not** compare `observation.value` to prose `statement.value` when `evidenceBinding: statement_tag`.
- **Silent** on value drift (no informational finding).
- Kind mismatch → reliability remains.
- Untagged → strict kind + value unchanged.
- Order mismatch → **skip** on tag-bound direction A.
- Token shape: **amend** [REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH] only.