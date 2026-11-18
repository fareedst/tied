# [IMPL-TIED_MCP_INDEX_READ_INTROSPECTION] [ARCH-TIED_MCP_INDEX_READ_INTROSPECTION] [REQ-TIED_MCP_INDEX_READ_INTROSPECTION]

Grammar-Version: v2

## RESOLVE_METHODOLOGY_ROOT_METADATA
# [IMPL-TIED_MCP_INDEX_READ_INTROSPECTION] [REQ-TIED_MCP_INDEX_READ_INTROSPECTION] [REQ-TIED_TWO_FOLDER_LAYOUT]
# How: Ordered branch table for methodology read root with provenance source enum.

procedure RESOLVE_METHODOLOGY_ROOT_METADATA(basePath, processEnv):
  Contract:
    INPUT: absolute tied-project basePath; optional processEnv map
    OUTPUT: { root, source } where source identifies resolver branch
    PRE: basePath resolvable on disk
    POST: root is absolute methodology corpus or null; source matches winning branch
    FAILURE_MODES: none (null root is valid)
    EFFECTS: read-only filesystem probes
    TERMINATION: total
  branch env_bundle via TIED_CLIENT_BUNDLE_PATH
  branch install_json via tied-bundle/install.json
  branch client_bundle OR store_sibling via sibling tied-bundle sentinel
  branch templates via project_root/templates
  branch store_root_env via TIED_STORE_ROOT sentinels
  branch legacy_linked_degraded via .linked-methodology-view
  branch legacy_methodology_dir via tied-project/methodology
  RETURN first match or { root: null, source: null }

## resolveMethodologyRoot
# [IMPL-TIED_TWO_FOLDER_LAYOUT] [IMPL-TIED_MCP_INDEX_READ_INTROSPECTION]
# How: yaml-loader delegates root-only API to metadata helper.

procedure resolveMethodologyRoot():
  Contract:
    INPUT: getBasePath(), process.env
    OUTPUT: methodology read root or null
    PRE: getBasePath() cached or discoverable
    POST: equals RESOLVE_METHODOLOGY_ROOT_METADATA().root
    FAILURE_MODES: none
    EFFECTS: none
    TERMINATION: total
  RETURN RESOLVE_METHODOLOGY_ROOT_METADATA(getBasePath(), process.env).root

## ENRICH_CONFIG_BASE_PATH
# [IMPL-TIED_MCP_INDEX_READ_INTROSPECTION] [REQ-TIED_CONFIG_REPORT] [REQ-TIED_MCP_INDEX_READ_INTROSPECTION]
# How: Additive tied_config_get_base_path fields for operators.

procedure ENRICH_CONFIG_BASE_PATH(handler):
  Contract:
    INPUT: base_path, process.env, layout
    OUTPUT: JSON with methodology_root_source, index_read_mode, optional operator_note
    PRE: tied_config_get_base_path read-only handler
    POST: index_read_mode is merged iff meta.root non-null
    FAILURE_MODES: none
    EFFECTS: none
    TERMINATION: total
  meta := RESOLVE_METHODOLOGY_ROOT_METADATA(base_path, process.env)
  operator_note := deriveMethodologyOperatorNote when project_only

## HEALTH_METHODOLOGY_CORPUS_STORE
# [IMPL-TIED_MCP_INDEX_READ_INTROSPECTION] [REQ-MCP_SERVER_INFO]
# How: Store-mode sibling bundle health distinct from client BUNDLE_MISSING.

procedure HEALTH_METHODOLOGY_CORPUS_STORE:
  Contract:
    INPUT: clientMode flag, bundleRoot, project layout
    OUTPUT: HealthCheck id methodology_corpus
    PRE: health builder invoked from server_info
    POST: store layout never not_applicable when sibling sentinel exists
    FAILURE_MODES: BUNDLE_MISSING (client); STORE_BUNDLE_MISSING / STORE_BUNDLE_UNRESOLVED (store)
    EFFECTS: none
    TERMINATION: total
  IF clientMode THEN unchanged client branch
  ELSE evaluate sibling tied-bundle sentinel and bundleRoot resolution