# Sponsor review plane operator checklist

**Traceability:** [REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3](PLAN.md) · [plannotator-sponsor-review-plane-compose.md](../../../tied-bundle/docs/plannotator-sponsor-review-plane-compose.md)

**Reference:** [Plannotator review & Inbox × TIED](../../../docs/comparisons/plannotator-review-inbox-vs-tied-agent-management.md)

| When | Signal (Plannotator-reported / client) | TIED action | Proof artifact |
| --- | --- | --- | --- |
| Plan review hook fires | Browser approve | Record sponsor **reversible choice**; run **`pre_implementation`** gate when tracker requires | Gate JSON + linked **PLAN.md** in git |
| Deny with annotations | Feedback only in UI | Mirror scope edits in **PLAN.md** / CITDP | Git diff |
| Inbox question | Non-blocking thread | Compose with **`tied_sponsor_questions`** if REQ scope changes | MCP + tracker note |
| Dual MCP session | Plannotator + TIED servers | **`tied_config_get_base_path`** before YAML writes | Config receipt |
| Diff / PR review LGTM | Informal approve string | **`tied_checklist_gate_validate`** for implement-complete | Gate JSON |
| Encrypted share link | External plan egress | Sponsor **costly choice**; not evidence envelope | Policy note in CITDP |

**CITDP prompt:** See compose guide [§ CITDP prompt](../../../tied-bundle/docs/plannotator-sponsor-review-plane-compose.md#citdp-prompt).