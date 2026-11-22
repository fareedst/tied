# Example — instruction-contract.v1 (authority block)

### Tasks

```instruction-contract
schema: instruction-contract.v1
id: TASK-verify-tied-base-path
role: authority
executor: human
command: echo "$TIED_BASE_PATH"
success_criteria:
  - "Printed path ends with tied-project/"
repeatability: idempotent
```