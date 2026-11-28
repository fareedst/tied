# risk-assessment — linked client MCP

**date:** 2026-11-28

## Profile

| Field | Value |
| --- | --- |
| **depth_tier** | `integrated` |
| **gate_policy** | `advisory` |
| **assurance_profile** | `baseline-functional` |

## Consequence ladder

| Choice | Classification |
| --- | --- |
| New REQ token | **Costly** — indexes, validation, close-out surface |
| Runtime dist hash vs build stamp | **Reversible** — v1 runtime hash |
| New MCP tool in core profile | **Reversible** |
| Misleading probe (file-only) | **Costly** if shipped — falsification P5 gates design |

## Counterexamples

- Sponsor treats UNRESOLVED inquiry as probe failure (mitigation: playbook documents semantic_fidelity boundary).
- Probe false negative when dist partially copied (mitigation: DIST_INCOMPLETE error).

## Pending integrated steps

- `sub-adversarial-inquiry-pass` remains **pending** until build + cross-repo smoke.