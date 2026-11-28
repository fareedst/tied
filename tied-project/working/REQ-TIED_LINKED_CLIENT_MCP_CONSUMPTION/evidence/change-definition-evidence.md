# change-definition — linked client MCP

**date:** 2026-11-28

## Current behavior

- Store ships C# Mode B in `mcp-server/src` and `dist` after build.
- `server_info` exposes `tied.adversarial-inquiry.tool_revision` only.
- No operator probe for stale MCP vs dist.

## Desired behavior

- Advertise `mode_b_test_classifiers` and `dist_fingerprint` on running server.
- `tied_linked_mcp_capability_probe` compares runtime vs disk.
- Adoption playbook for clipboard-file-deployment.

## Success criteria

See CITDP `SC-LINKED-MCP-*` rows.

## Non-goals

Per PLAN § Non-goals.