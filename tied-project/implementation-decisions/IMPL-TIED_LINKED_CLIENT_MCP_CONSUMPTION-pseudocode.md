# IMPL-TIED_LINKED_CLIENT_MCP_CONSUMPTION — essence pseudocode

```text
# [IMPL-TIED_LINKED_CLIENT_MCP_CONSUMPTION] [ARCH-TIED_LINKED_CLIENT_MCP_CONSUMPTION] [REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION]
# How: boot snapshot + disk SHA-256 + server_info extension + read-only probe for linked clients.

CAPTURE_ADVERSARIAL_BOOT_SNAPSHOT
  PRE: MCP factory starting; TIED_STORE_ROOT or infer store root
  DATA: distDir = storeRoot/mcp-server/dist/adversarial-inquiry
  EFFECTS: bootSnapshot.dist_fingerprint = SHA256(sorted *.js bodies)
  POST: bootSnapshot cached for process lifetime

BUILD_SERVER_INFO_ADVERSARIAL_EXTENSION
  INPUT: bootSnapshot, MODE_B_TEST_CLASSIFIERS constant
  OUTPUT: tool_revision, mode_b_test_classifiers, dist_fingerprint, captured_at
  EFFECTS: extension merged into server_info.extensions["tied.adversarial-inquiry"]

RUN_LINKED_MCP_CAPABILITY_PROBE
  INPUT: bootSnapshot, disk fingerprint (recomputed), server_info extension
  OUTPUT: { ok, stale, diagnostics[] }
  FAILURE_MODES: STALE_LINKED_MCP when boot fingerprint != disk or csharp classifier missing
  POST: diagnostics list empty when linked client MCP is fresh
```