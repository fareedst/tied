# risk-assessment — kind-class

**depth_tier:** `integrated` · **gate_policy:** `advisory`

| Choice | Ladder |
| --- | --- |
| Skip value compare on tag-bound A | **Costly** — LEAP reverses abc advisory `tag_bound_semantic` on value mismatch; prose/multi-assertion specs lose automated value drift signal |
| Skip order on tag-bound A | **Reversible** — sponsor can narrow to value-only skip later |
| Amend-only token shape | **Reversible** — no new REQ surface |

**Residual risks:** Wrong `kind` on adapter or spec → false satisfaction; kind taxonomy edge cases on Assert variants.

**Integrated pairing:** `sub-adversarial-inquiry-pass` deferred to build-plan structural/pre-RED per AGENTS.md §3.3.1.