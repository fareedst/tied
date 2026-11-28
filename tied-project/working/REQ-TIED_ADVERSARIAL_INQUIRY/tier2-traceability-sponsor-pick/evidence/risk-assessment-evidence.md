# risk-assessment — tier2-traceability-sponsor-pick

| Field | Value |
| --- | --- |
| **depth_tier** | `minimal` |
| **gate_policy** | `advisory` |
| **profile_depth** | `minimal` |

## Consequence ladder

| Choice | Class |
| --- | --- |
| Resume inventory remap to `REQ-TIED_DURABLE_CHECKLIST_CONTROLLER` | **Costly** — frozen wave2 input + inventory must stay aligned |
| REQ traceability only (no new ARCH) | Reversible |
| Include `TS-AI-203` Pass B | Out of scope |

## Falsification

- After LEAP, all three blocker runs still return `MISSING_RECORD`