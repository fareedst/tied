# [IMPL-MCP_PROTOCOL_2026_07_28] [ARCH-MCP_PROTOCOL_2026_07_28] [REQ-MCP_PROTOCOL_2026_07_28]
# Summary: MCP wire revision negotiation, discover snapshot, and HTTP transport mode selection.

Grammar-Version: v2

## NEGOTIATE_PROTOCOL_VERSION

- [IMPL-MCP_PROTOCOL_2026_07_28] [ARCH-MCP_PROTOCOL_2026_07_28] [REQ-MCP_PROTOCOL_2026_07_28] How: Map host-requested wire revision to the effective supported set.
- procedure NEGOTIATE_PROTOCOL_VERSION(requestedRevision, effectiveSupported):
  - INPUT: requestedRevision string or null; effectiveSupported ordered date list.
  - PRE: effectiveSupported is non-empty.
  - OUTPUT: success yields chosenRevision string; error yields unsupported.
  - POST: success guarantees chosenRevision is member of effectiveSupported.
  - FAILURE_MODES: unsupported when requestedRevision not in effectiveSupported.
  - EFFECTS: pure.
  - IF requestedRevision is null OR empty THEN RETURN newest(effectiveSupported).
  - IF requestedRevision NOT IN effectiveSupported THEN RETURN error unsupported.
  - RETURN requestedRevision.

## SELECT_HTTP_TRANSPORT_MODE

- [IMPL-MCP_PROTOCOL_2026_07_28] [ARCH-MCP_PROTOCOL_2026_07_28] [REQ-MCP_PROTOCOL_2026_07_28] How: 2025-11-25 selects stateful session; 2026-07-28 selects stateless transport options.
- procedure SELECT_HTTP_TRANSPORT_MODE(negotiatedRevision):
  - INPUT: negotiatedRevision string.
  - PRE: negotiatedRevision is supported.
  - OUTPUT: mode in set { stateful, stateless }.
  - POST: mode matches revision policy table.
  - EFFECTS: pure.
  - IF negotiatedRevision equals MCP_PROTOCOL_2026_07_28 THEN RETURN stateless.
  - RETURN stateful.

## DISCOVER_SERVER

- [IMPL-MCP_PROTOCOL_2026_07_28] [ARCH-MCP_PROTOCOL_2026_07_28] [REQ-MCP_PROTOCOL_2026_07_28] How: Defer full server/discover RPC to SDK; snapshot lists effective supported set.
- procedure DISCOVER_SERVER(effectiveSupported, serverIdentity):
  - [IMPL-MCP_PROTOCOL_2026_07_28] [ARCH-MCP_PROTOCOL_2026_07_28] [REQ-MCP_PROTOCOL_2026_07_28] How: discover snapshot until SDK wires server/discover.
  - INPUT: effectiveSupported ordered date list; serverIdentity name and version.
  - OUTPUT: discover-shaped payload with supported versions and tied-yaml name.
  - POST: supported_protocol_versions equals effectiveSupported.
  - EFFECTS: pure.
  - RETURN supported_protocol_versions effectiveSupported AND server name tied-yaml.