# IMPL-TIED_MCP_INDEX_READ_INTROSPECTION — essence pseudocode (refine sketch)

[REQ-TIED_MCP_INDEX_READ_INTROSPECTION] [ARCH-TIED_MCP_INDEX_READ_INTROSPECTION] [IMPL-TIED_MCP_INDEX_READ_INTROSPECTION]

Build-plan: promote to canonical sidecar on disk; run `pseudocode_validate` before RED.

---

```text
# RESOLVE_METHODOLOGY_ROOT_METADATA — [REQ-TIED_MCP_INDEX_READ_INTROSPECTION] [REQ-TIED_TWO_FOLDER_LAYOUT] [IMPL-TIED_MCP_INDEX_READ_INTROSPECTION]
# PRE: process.env and getBasePath() resolvable
# POST: { root: string | null, source: MethodologyRootSource }
RESOLVE_METHODOLOGY_ROOT_METADATA():
  IF env bundle path valid -> RETURN { root, source: env_bundle }
  IF install.json bundle_path valid -> RETURN { root, source: install_json }
  IF client tied-bundle sentinel -> RETURN { root, source: client_bundle }
  IF templates sentinel at project_root -> RETURN { root, source: templates }
  IF store sibling tied-bundle sentinel -> RETURN { root, source: store_sibling }
  IF TIED_STORE_ROOT resolves AND store tied-bundle sentinel -> RETURN { root, source: store_root_env }
  IF linked-methodology-view marker AND still no root -> RETURN { root: null, source: legacy_linked_degraded }
  IF legacy methodology dir -> RETURN { root, source: legacy_methodology_dir }
  RETURN { root: null, source: null }

# DELEGATE — [IMPL-TIED_TWO_FOLDER_LAYOUT]
resolveMethodologyRoot():
  RETURN RESOLVE_METHODOLOGY_ROOT_METADATA().root

# ENRICH_CONFIG_BASE_PATH — [REQ-TIED_CONFIG_REPORT] [REQ-TIED_MCP_INDEX_READ_INTROSPECTION]
tied_config_get_base_path handler:
  meta := RESOLVE_METHODOLOGY_ROOT_METADATA()
  index_read_mode := meta.root ? merged : project_only
  operator_note := OPTIONAL_HINT(meta.source, env, layout)
  RETURN existing fields PLUS methodology_root_source, index_read_mode, operator_note

# HEALTH_METHODOLOGY_CORPUS_STORE — [REQ-MCP_SERVER_INFO]
methodology_corpus health check:
  IF client install.json present:
    USE bundle_root null -> BUNDLE_MISSING (unchanged)
  ELSE store layout:
    IF sibling tied-bundle exists -> ok
    ELSE degraded with code pointing at committed corpus
```