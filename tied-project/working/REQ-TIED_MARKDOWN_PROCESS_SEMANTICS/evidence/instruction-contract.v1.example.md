# Example — instruction-contract.v1 (authority block)

Narrative above this section is informative only; agents must not treat it as binding.

## Step context

Review gate output before continuing implementation.

### Tasks

- Confirm `tied_config_get_base_path` matches this repo’s `tied-project/`.

```instruction-contract
schema: instruction-contract.v1
id: TASK-verify-tied-base-path
role: authority
executor: human
cwd: "{workspace_root}"
command: |
  # Paste in operator shell — do not run from agent unless policy allows
  echo "$TIED_BASE_PATH"
preconditions:
  - Cursor MCP tied-yaml server configured
success_criteria:
  - "Printed path ends with tied-project/"
repeatability: idempotent
```

### Expected outcomes

Base path verified for this session.