# Harness arena operator checklist

**Traceability:** [REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3](PLAN.md) · [aws-mchc-harness-arena-compose.md](../../../tied-bundle/docs/aws-mchc-harness-arena-compose.md)

**Reference:** [AWS MCHC × TIED](../../../docs/comparisons/aws-multi-coding-harness-compare-vs-tied-agent-management.md)

| When | Signal (AWS-reported / client) | TIED action | Proof artifact |
| --- | --- | --- | --- |
| Three-harness comparison finishes | Strands acceptance pass | Record **Kaizen** observation; do **not** skip gates | Gate JSON + tests when scope locks |
| Bedrock judge highest score | Arena ranking | Label **`not_measured`** for TIED effectiveness | Observation receipt only |
| **`AUTO_APPROVE=true`** enabled | In-sandbox harness permissions | Sponsor **costly choice** in CITDP | Policy note |
| **`bootstrap.sh --deploy`** | AgentCore IAM/S3/runtimes | Explicit sponsor authorization before AWS create | Human consent in tracker |
| HMEP import of arena JSON | Client pilot | Scoped **`add-feature`**; manifest-only rows explicit | HMEP import receipt |
| Single harness chosen from bake-off | Sponsor preference | Continue TIED session on one harness; REQ unchanged unless LEAP | Git + YAML |

**CITDP prompt:** See compose guide [§ CITDP prompt](../../../tied-bundle/docs/aws-mchc-harness-arena-compose.md#citdp-prompt).