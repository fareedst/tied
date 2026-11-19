# Law-file proof-class operator checklist

**Traceability:** [REQ-TIED_BEND_PROOF_LAWS_WAVE3](PLAN.md) · [tests-vs-checker-backed-claims.md](../../../tied-bundle/docs/tests-vs-checker-backed-claims.md) (§ Law files, § Fast checker loop)

**Reference line:** [Bend proof-laws × TIED](../../../docs/comparisons/bend-lang-proof-laws-language-vs-tied-agent-management.md) · [Tests vs checker compose parent](../../../../tied-project/requirements/REQ-TIED_TESTS_CHECKER_CLAIM_COMPOSE.yaml)

| When | Signal (Bend-reported / client) | TIED action | Proof artifact |
| --- | --- | --- | --- |
| Handoff / comparison cite | Theorem checker pass | Label **Checker-backed claim** vs **empirical test pass** vs gate receipt | Claim-class column in sponsor brief |
| Client adopts `LAWS.bend` | Laws without tokens | Mirror each invariant to **REQ criteria** + IMPL **PRE/POST** | YAML + law file cross-ref |
| Pre-commit hook | `bend PROOF.bend` only | Still run project test suite + **`tied_verify`** when enrolled | CI log + gate JSON |
| AGENTS.md edit | Vendor Bend stanza | Compose beside TIED loader — **do not** replace methodology | File diff |
| Implement-complete claim | Bend demo / M4 charts | **`tied_checklist_gate_validate`** + receipts — **`not_measured`** for vendor benches | Gate JSON |

**CITDP prompt:** Name proof class in `change_definition` when client law files or external checkers apply — see [citdp-policy.md](../../../tied-bundle/docs/citdp-policy.md) § Law-file proof-class literacy.