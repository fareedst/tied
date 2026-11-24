# [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP] [REQ-TIED_ADVERSARIAL_INQUIRY] [IMPL-TIED_VOCABULARY_REFRESH] [ARCH-TIED_VOCABULARY_LAYERS] [REQ-TIED_VOCABULARY_OWNERSHIP] [ARCH-MCP_USAGE_METRICS] [REQ-MCP_USAGE_METRICS] [IMPL-MCP_USAGE_METRICS]
# Summary: Bootstrap TIED layout from templates via tied-install.sh — indexes, guides, detail dirs, AGENTS.md family, layered methodology/client vocabulary ownership, managed prompt-type skills, feature-orchestration and adversarial-inquiry onboarding artifacts with closed verification, create-if-missing constitution example, attribute-preserving copies, source-date midnight timestamps on client copies, modification warnings, implementation pseudo-code sidecars, tied-yaml skill, and opt-in MCP metrics configuration.

# [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP]
# How: Contract — INPUT/OUTPUT/DATA for BOOTSTRAP_TIED below; these fields define the bootstrap boundary.
# [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP]
# How: INPUT — project root; template source directory (TIED repo templates/ or equivalent); TIED source root (SCRIPT_DIR).
# [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP]
# How: OUTPUT — created or updated files under tied/ and selected root files; process exit status.
# [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP]
# How: DATA — project indexes; inherited methodology tree; refreshable tied-bundle/vocab/*.md; durable client tied-project/vocab/*.md and handoffs; feature-orchestration onboarding and constitution artifacts; IMPL-*-pseudocode.md sidecars; managed .cursor/skills/ artifacts; source-date midnight metadata applied only to client copies; modification diagnostics; and the client .cursor/mcp.json when initialized, including opt-in metrics fields.


Grammar-Version: v2

procedure CALCULATE_SOURCE_DATE_MIDNIGHTS(sourcePath):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP]
  # How: Read source mtimes and calculate local calendar-date midnights without modifying source files.
  Contract:
    INPUT: sourcePath
    OUTPUT: source item→local-date midnight timestamp map
    DATA: source item mtimes; calculated timestamp map
    PRE: sourcePath exists and metadata is readable
    POST: every source item has a calculated local-date midnight; source content and metadata are unchanged
    EFFECTS: File I/O — reads metadata; Process — invokes portable Python datetime calculation
    FAILURE_MODES: SOURCE_MISSING; SOURCE_METADATA_UNREADABLE; TIMESTAMP_CALCULATION_FAILED
    DATA_TRANSITION: source mtime→calculated local-date midnight map; source unchanged
    TERMINATION: total — finite file tree
  RUN portable source timestamp calculation
  RETURN success


procedure NORMALIZE_COPIED_PATH_TIMESTAMPS(sourcePath, destinationPath):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP]
  # How: Apply each source item's local-date midnight to its corresponding copied destination item without changing source files or cp -p-preserved non-time attributes.
  Contract:
    INPUT: unchanged sourcePath; copied destinationPath
    OUTPUT: destinationPath with source-date midnight modification times
    DATA: source item→midnight map; destination file/tree
    PRE: sourcePath and destinationPath contain corresponding readable items
    POST: each destination item's modification time is the corresponding source item's local-date midnight; copied access times and other non-time attributes remain unchanged; source remains unchanged
    EFFECTS: File I/O — writes destination timestamps; Process — invokes portable Python os.utime traversal
    FAILURE_MODES: SOURCE_MISSING; DESTINATION_MISSING; PATH_MAPPING_FAILED; TIMESTAMP_NORMALIZATION_FAILED
    DATA_TRANSITION: cp-preserved source mtimes→source-date midnight destination mtimes; source unchanged
    TERMINATION: total — finite file tree
  RUN portable source-to-destination timestamp normalization
  RETURN success


procedure LINK_OR_MATERIALIZE_COPY(sourcePath, destinationPath):
  # [IMPL-TIED_FILES] [ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM] [REQ-TIED_SETUP] [REQ-TIED_RUNTIME_DISK_CONFIG] [REQ-TIED_LAYERED_CLIENT_INSTALL]
  # How: Prefer symlink; copy when OS denies symlink; no-op when resolved source equals dest (store self DOCS_TO_COPY).
  Contract:
    INPUT: sourcePath; destinationPath
    OUTPUT: void
    PRE: source may exist
    POST: when path.resolve(source)==path.resolve(dest) then no filesystem mutation; else dest materialized as symlink or copy
    EFFECTS: File I/O; symlink or copyTreeWithAttributes fallback on EPERM/EACCES
    FAILURE_MODES: symlink errors outside fallback set propagate
    TERMINATION: total
  IF path.resolve(sourcePath) equals path.resolve(destinationPath) THEN
    RETURN success
  TRY symlink source to dest
  ON EPERM|EACCES|EINVAL THEN copy with attributes


procedure COPY_WITH_ATTRIBUTES(sourcePath, destinationPath, recursive):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP]
  # How: Copy a managed file or tree with cp -p/cp -pR, then apply each source item's local-date midnight timestamp only to the copied path and descendants.
  Contract:
    INPUT: readable sourcePath; destinationPath; recursive flag
    OUTPUT: copied destination with preserved non-time attributes and source-date midnight timestamps
    DATA: source file/tree; destination file/tree; source mtime map; destination timestamp map
    CONTROL: recursive=true selects cp -pR; recursive=false selects cp -p; calculate source-date midnights before copy; normalize destination after copy
    PRE: sourcePath exists; destination parent is writable
    POST: destination contains the source snapshot; mode/ownership/flags are preserved where cp -p supports them; each copied item has the source item's local-date midnight timestamp; source metadata and content are unchanged
    EFFECTS: File I/O; Process — invokes cp and Python timestamp helper
    FAILURE_MODES: SOURCE_MISSING; DESTINATION_UNWRITABLE; COPY_FAILED; TIMESTAMP_CALCULATION_FAILED; TIMESTAMP_NORMALIZATION_FAILED
    DATA_TRANSITION: destination absent|stale→source snapshot with source-date midnight timestamps; source unchanged
    TERMINATION: total
  CALL CALCULATE_SOURCE_DATE_MIDNIGHTS(sourcePath)
  IF recursive:
    RUN cp -pR sourcePath destinationPath
  ELSE:
    RUN cp -p sourcePath destinationPath
  CALL NORMALIZE_COPIED_PATH_TIMESTAMPS(sourcePath, destinationPath)
  RETURN success


procedure WARN_ON_MODIFIED_COPY_TARGET(destinationPath):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP]
  # How: Before replacing an existing managed destination, report any file or descendant whose mtime is not truncated to local calendar-date midnight.
  Contract:
    INPUT: existing destinationPath
    OUTPUT: modification diagnostics or no diagnostic
    DATA: destination file/tree; local calendar-date midnight predicate; modified path list
    PRE: destinationPath may be absent or readable
    POST: absent destinations are silent; every non-midnight file is reported before overwrite
    EFFECTS: File I/O; stdout diagnostics
    FAILURE_MODES: DESTINATION_UNREADABLE
    TERMINATION: total — finite file tree
  IF destinationPath is absent:
    RETURN no diagnostic
  RUN portable midnight predicate for destinationPath
  IF any mtime is not local-date midnight:
    EMIT "Client-modified managed copy detected" with each path
  RETURN diagnostics


procedure PATCH_TIED_CLI_REPO_ROOT(projectRoot):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP]
  # How: Resolve the installed CLI's repository marker once and leave already customized clients unchanged.
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP]
  # How: Replace TIED_REPO_ROOT placeholder in installed tied-cli.sh with realpath of TIED source so TIED_MCP_BIN resolves to TIED_SOURCE/mcp-server/dist/index.js on client projects.
  Contract:
    INPUT: projectRoot; TIED source real path
    OUTPUT: patched tied-cli.sh or an explicit non-fatal skip
    DATA: CLI text; TIED_REPO_ROOT marker
    CONTROL: replace the unsubstituted marker once; do not rewrite an already customized CLI
    PRE: projectRoot/.cursor/skills/tied-yaml/scripts/tied-cli.sh may exist and is readable if patching is required
    POST: an existing marker is replaced with the canonical TIED source path; missing CLI returns without mutation
    EFFECTS: File I/O — reads and conditionally rewrites one shell script; Process — runs inline Python replacement
    FAILURE_MODES: CLI_MISSING; CLI_UNREADABLE; MARKER_REPLACEMENT_FAILED; NON_FATAL_MARKER_ABSENT
    DATA_TRANSITION: marker placeholder→absolute TIED source path; absent CLI→unchanged
    TERMINATION: total — one file inspection and at most one replacement
  cliPath := projectRoot/.cursor/skills/tied-yaml/scripts/tied-cli.sh
  IF cliPath missing: RETURN
  IF cliPath contains unsubstituted marker /ABSOLUTE/PATH/TO/TIED/SOURCE/DIR:
    replace marker with realpath(TIED_SOURCE) once via python3 inline script
  ELSE IF marker line absent: warn and skip (non-fatal)


procedure PATCH_FEATURE_WRAPPER_REPO_ROOT(projectRoot):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP] [IMPL-FEAT_ONBOARDING_COMMANDS] [ARCH-FEAT_ONBOARDING_BOUNDARY] [REQ-FEAT_ONBOARDING_COMMANDS]
  # How: Replace the wrapper's unresolved TIED_REPO_ROOT marker with the bootstrap source realpath while leaving already customized clients unchanged.
  Contract:
    INPUT: projectRoot; TIED source real path
    OUTPUT: patched onboarding wrapper scripts or explicit non-fatal skip for an absent optional wrapper
    DATA: wrapper text; TIED_REPO_ROOT marker
    CONTROL: patch tied.sh when present; patch feature-orchestrator.sh when present; replace each marker once; do not rewrite resolved scripts
    PRE: installed skill directory is readable; wrapper scripts may be absent only when the bundle does not provide them
    POST: each present wrapper resolves TIED_REPO_ROOT to the canonical TIED source; absent optional wrapper is reported without mutation
    EFFECTS: File I/O — reads and conditionally rewrites managed scripts; Diagnostics — reports skipped optional paths
    FAILURE_MODES: WRAPPER_UNREADABLE; MARKER_REPLACEMENT_FAILED; NON_FATAL_OPTIONAL_WRAPPER_ABSENT
    DATA_TRANSITION: placeholder marker→absolute TIED source path; resolved marker→unchanged; absent optional wrapper→unchanged
    TERMINATION: total — finite wrapper list
  FOR each wrapper in tied.sh, feature-orchestrator.sh:
    IF wrapper is absent: continue
    IF wrapper contains unsubstituted marker: replace marker with realpath(TIED_SOURCE) once
    ELSE IF marker line absent: warn and skip (non-fatal)


procedure VERIFY_ADVERSARIAL_INQUIRY_METHODOLOGY(projectRoot):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP] [REQ-TIED_ADVERSARIAL_INQUIRY]
  # How: Fail closed unless the inherited adversarial inquiry REQ/ARCH/IMPL records, checklist record, and both pseudo-code sidecars are present.
  Contract:
    INPUT: projectRoot; required adversarial inquiry methodology artifact paths
    OUTPUT: success diagnostics or non-zero failure with missing paths
    DATA: client methodology adversarial inquiry records and pseudo-code sidecars
    CONTROL: require every inherited artifact; validation is read-only
    PRE: methodology refresh has completed and projectRoot/tied is readable
    POST: all six adversarial inquiry artifacts exist and are readable, or bootstrap exits non-zero with an actionable missing-artifact diagnostic
    EFFECTS: File I/O — reads file existence and permissions; Diagnostics — emits completion or failure guidance
    FAILURE_MODES: REQUIRED_ARTIFACT_MISSING; REQUIRED_ARTIFACT_UNREADABLE; ADVERSARIAL_INQUIRY_GATE_FAILED
    DATA_TRANSITION: unknown inquiry package→verified complete|verified incomplete; client files unchanged
    TERMINATION: total — finite required artifact list
  FOR each required adversarial inquiry artifact:
    IF artifact is absent or unreadable:
      report missing path and corrective command
      RETURN non-zero
  report read-only inquiry adoption path
  RETURN success


procedure VERIFY_PROMPT_TYPE_METHODOLOGY(projectRoot):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP] [REQ-TIED_METHODOLOGY_BUNDLE_CLOSURE] [REQ-PROMPT_TYPE_GLOBAL_SKILLS] [REQ-PROMPT_TYPE_SUBAGENT] [ARCH-PROMPT_TYPE_GLOBAL_SKILLS] [ARCH-PROMPT_TYPE_SUBAGENT] [IMPL-PROMPT_TYPE_GLOBAL_SKILLS] [IMPL-PROMPT_TYPE_SUBAGENT]
  # How: Fail closed unless manifest-listed prompt-type GLOBAL and SUBAGENT R+A+I records and both pseudo-code sidecars are present under the refreshed methodology snapshot.
  Contract:
    INPUT: projectRoot; PROMPT_TYPE_METHODOLOGY_REQUIRED_FILES from bootstrap manifest
    OUTPUT: success diagnostics or non-zero failure with missing paths
    DATA: client methodology prompt-type records and pseudo-code sidecars
    CONTROL: require every manifest-listed artifact; validation is read-only
    PRE: methodology refresh has completed and projectRoot/tied or tied-bundle is readable
    POST: all eight prompt-type artifacts exist and are readable, or bootstrap exits non-zero with an actionable missing-artifact diagnostic
    EFFECTS: File I/O — reads file existence and permissions; Diagnostics — emits completion or failure guidance
    FAILURE_MODES: REQUIRED_ARTIFACT_MISSING; REQUIRED_ARTIFACT_UNREADABLE; PROMPT_TYPE_GATE_FAILED
    DATA_TRANSITION: unknown prompt-type package→verified complete|verified incomplete; client files unchanged
    TERMINATION: total — finite required artifact list
  FOR each required prompt-type artifact from manifest:
    IF artifact is absent or unreadable:
      report missing path and corrective command
      RETURN non-zero
  RETURN success


procedure VERIFY_QMM_METHODOLOGY(projectRoot):
  # [IMPL-TIED_FILES] [ARCH-TIED_CLIENT_METHODOLOGY_RESOURCE_MANIFEST] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP] [REQ-TIED_QMM_METHODOLOGY_CLIENT_RESOURCES] [REQ-METHODOLOGY-LEARNING-EXPERIMENT] [REQ-METHODOLOGY-CONFORMANCE-EFFECTIVENESS-PAIRING] [REQ-METHODOLOGY-KAIZEN-EXPERIMENT-BRIDGE] [REQ-METHODOLOGY-PRODUCTION-SYSTEM-ENROLLMENT] [REQ-METHODOLOGY-SURFACE-EXPERIMENT-GATE]
  # How: Fail closed unless manifest-listed phase-1 QMM methodology R+A+I records and pseudo-code sidecars are present under the refreshed methodology snapshot.
  Contract:
    INPUT: projectRoot; QMM_METHODOLOGY_REQUIRED_FILES from bootstrap manifest
    OUTPUT: success diagnostics or non-zero failure with missing paths
    DATA: client methodology QMM records and pseudo-code sidecars
    CONTROL: require every manifest-listed artifact; validation is read-only
    PRE: methodology refresh has completed and projectRoot/tied or tied-bundle is readable
    POST: all QMM phase-1 artifacts exist and are readable, or bootstrap exits non-zero with an actionable missing-artifact diagnostic
    EFFECTS: File I/O — reads file existence and permissions; Diagnostics — emits completion or failure guidance
    FAILURE_MODES: REQUIRED_ARTIFACT_MISSING; REQUIRED_ARTIFACT_UNREADABLE; QMM_METHODOLOGY_GATE_FAILED
    DATA_TRANSITION: unknown QMM package→verified complete|verified incomplete; client files unchanged
    TERMINATION: total — finite required artifact list
  FOR each required QMM artifact from manifest:
    IF artifact is absent or unreadable:
      report missing path and corrective command
      RETURN non-zero
  RETURN success


procedure VERIFY_QA_EVIDENCE_CHAIN_METHODOLOGY(projectRoot):
  # [IMPL-TIED_FILES] [ARCH-TIED_CLIENT_METHODOLOGY_RESOURCE_MANIFEST] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP] [REQ-TIED_QMM_METHODOLOGY_CLIENT_RESOURCES] [REQ-EVIDENCE_CHAIN_REPORT] [ARCH-EVIDENCE_CHAIN_REPORT] [IMPL-EVIDENCE_CHAIN_REPORT]
  # How: Fail closed unless manifest-listed W4 evidence-chain report R+A+I records and pseudo-code sidecar are present under the refreshed methodology snapshot.
  Contract:
    INPUT: projectRoot; QA_EVIDENCE_CHAIN_METHODOLOGY_REQUIRED_FILES from bootstrap manifest
    OUTPUT: success diagnostics or non-zero failure with missing paths
    DATA: client methodology evidence-chain report records and pseudo-code sidecar
    CONTROL: require every manifest-listed artifact; validation is read-only
    PRE: methodology refresh has completed and projectRoot/tied or tied-bundle is readable
    POST: all W4 QA evidence-chain artifacts exist and are readable, or bootstrap exits non-zero with an actionable missing-artifact diagnostic
    EFFECTS: File I/O — reads file existence and permissions; Diagnostics — emits completion or failure guidance
    FAILURE_MODES: REQUIRED_ARTIFACT_MISSING; REQUIRED_ARTIFACT_UNREADABLE; QA_EVIDENCE_CHAIN_METHODOLOGY_GATE_FAILED
    DATA_TRANSITION: unknown W4 package→verified complete|verified incomplete; client files unchanged
    TERMINATION: total — finite required artifact list
  FOR each required QA evidence-chain artifact from manifest:
    IF artifact is absent or unreadable:
      report missing path and corrective command
      RETURN non-zero
  RETURN success


procedure VERIFY_QMM_COHORT_EXPORT_METHODOLOGY(projectRoot):
  # [IMPL-TIED_FILES] [ARCH-TIED_CLIENT_METHODOLOGY_RESOURCE_MANIFEST] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP] [REQ-TIED_QMM_METHODOLOGY_CLIENT_RESOURCES] [REQ-METHODOLOGY-LEARNING-COHORT-EXPORT] [ARCH-METHODOLOGY-LEARNING-COHORT-EXPORT] [IMPL-METHODOLOGY-LEARNING-COHORT-EXPORT]
  # How: Fail closed unless manifest-listed phase-2 cohort export R+A+I records and pseudo-code sidecar are present under the refreshed methodology snapshot (bundle graph trim does not omit these artifacts).
  Contract:
    INPUT: projectRoot; QMM_COHORT_EXPORT_METHODOLOGY_REQUIRED_FILES from bootstrap manifest
    OUTPUT: success diagnostics or non-zero failure with missing paths
    DATA: client methodology cohort export records and pseudo-code sidecar
    CONTROL: require every manifest-listed artifact; validation is read-only; skip when manifest key is empty
    PRE: methodology refresh has completed and projectRoot/tied or tied-bundle is readable
    POST: all phase-2 cohort export artifacts exist and are readable, or bootstrap exits non-zero with an actionable missing-artifact diagnostic
    EFFECTS: File I/O — reads file existence and permissions; Diagnostics — emits completion or failure guidance
    FAILURE_MODES: REQUIRED_ARTIFACT_MISSING; REQUIRED_ARTIFACT_UNREADABLE; QMM_COHORT_EXPORT_METHODOLOGY_GATE_FAILED
    DATA_TRANSITION: unknown cohort export package→verified complete|verified incomplete; client files unchanged
    TERMINATION: total — finite required artifact list
  FOR each required cohort export artifact from manifest:
    IF manifest list is empty:
      RETURN success
    IF artifact is absent or unreadable:
      report missing path and corrective command
      RETURN non-zero
  RETURN success


procedure VERIFY_VOCABULARY_OWNERSHIP_METHODOLOGY(projectRoot):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP] [REQ-TIED_VOCABULARY_OWNERSHIP] [ARCH-TIED_VOCABULARY_LAYERS] [IMPL-TIED_VOCABULARY_REFRESH]
  # How: Fail closed unless manifest-listed vocabulary ownership REQ/ARCH/IMPL records and the refresh pseudo-code sidecar are present under the refreshed methodology snapshot.
  Contract:
    INPUT: projectRoot; VOCABULARY_OWNERSHIP_METHODOLOGY_REQUIRED_FILES from bootstrap manifest
    OUTPUT: success diagnostics or non-zero failure with missing paths
    DATA: client methodology vocabulary ownership records and pseudo-code sidecar
    CONTROL: require every manifest-listed artifact; validation is read-only
    PRE: methodology refresh has completed and projectRoot/tied or tied-bundle is readable
    POST: all four vocabulary ownership artifacts exist and are readable, or bootstrap exits non-zero with an actionable missing-artifact diagnostic
    EFFECTS: File I/O — reads file existence and permissions; Diagnostics — emits completion or failure guidance
    FAILURE_MODES: REQUIRED_ARTIFACT_MISSING; REQUIRED_ARTIFACT_UNREADABLE; VOCABULARY_OWNERSHIP_GATE_FAILED
    DATA_TRANSITION: unknown vocabulary package→verified complete|verified incomplete; client files unchanged
    TERMINATION: total — finite required artifact list
  FOR each required vocabulary ownership artifact from manifest:
    IF artifact is absent or unreadable:
      report missing path and corrective command
      RETURN non-zero
  RETURN success


procedure VERIFY_FEATURE_ORCHESTRATION_METHODOLOGY(projectRoot):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP] [REQ-FEAT_ADOPTION_GUIDANCE] [IMPL-FEAT_ONBOARDING_COMMANDS] [ARCH-FEAT_ONBOARDING_BOUNDARY] [REQ-FEAT_ONBOARDING_COMMANDS]
  # How: Fail closed when the fresh-client orchestration contract is incomplete and report the exact wrapper, documentation, constitution, vocabulary, and build recovery paths.
  Contract:
    INPUT: projectRoot; required orchestration artifact paths
    OUTPUT: success diagnostics or non-zero failure with missing paths and corrective commands
    DATA: client methodology records; onboarding docs; constitution example; vocabulary; wrapper scripts; built entry points
    CONTROL: require files that bootstrap promises; allow no silent omission; validation is read-only
    PRE: bootstrap copy and skill installation have completed
    POST: every required artifact exists and is readable, or bootstrap exits non-zero with actionable diagnostics
    EFFECTS: File I/O — reads file existence and permissions; Diagnostics — emits completion or recovery guidance
    FAILURE_MODES: REQUIRED_ARTIFACT_MISSING; REQUIRED_ARTIFACT_UNREADABLE; FEATURE_ORCHESTRATION_GATE_FAILED
    DATA_TRANSITION: unknown package→verified complete|verified incomplete; client files unchanged
    TERMINATION: total — finite required artifact list
  FOR each required artifact:
    IF artifact is absent or unreadable:
      report missing path and corrective command
      RETURN non-zero
  report tied init, tied feature new, tied_validate_consistency, and manual/offline corrective paths
  RETURN success


procedure COPY_FEATURE_ORCHESTRATION_ARTIFACTS(projectRoot):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP] [REQ-FEAT_ADOPTION_GUIDANCE] [IMPL-FEAT_ONBOARDING_COMMANDS] [ARCH-FEAT_ONBOARDING_BOUNDARY] [REQ-FEAT_ONBOARDING_COMMANDS]
  # How: Publish the client-facing constitution example and onboarding guide additively, then verify the complete orchestration package without overwriting project-owned YAML or existing documentation.
  Contract:
    INPUT: projectRoot; canonical TIED source
    OUTPUT: constitution example when absent; onboarding guide when absent; verification result
    DATA: source constitution example; source onboarding guide; client tied/ and tied-bundle/docs/ paths; required orchestration artifact list
    CONTROL: create-if-missing for constitution; copy-when-missing for docs; inherited methodology remains refreshable; existing client content is preserved
    PRE: projectRoot/tied/ is writable or creatable; canonical source artifacts are readable
    POST: fresh clients contain the example and guide; brownfield clients retain existing bytes; verification fails closed when any required package artifact is absent
    EFFECTS: File I/O — conditionally creates client artifacts; Diagnostics — reports package completeness and corrective commands
    FAILURE_MODES: CONSTITUTION_SOURCE_MISSING; ONBOARDING_DOC_SOURCE_MISSING; CLIENT_DESTINATION_UNWRITABLE; FEATURE_ORCHESTRATION_PACKAGE_INCOMPLETE
    DATA_TRANSITION: absent client package→published package; existing client artifact→same bytes; incomplete package→non-zero bootstrap
    TERMINATION: total — finite artifact list
  IF projectRoot/tied/constitution.example.yaml is absent:
    copy canonical tied/constitution.example.yaml
  IF projectRoot/tied-bundle/docs/tied-feature-onboarding.md is absent:
    copy canonical tied-bundle/docs/tied-feature-onboarding.md
  CALL VERIFY_FEATURE_ORCHESTRATION_METHODOLOGY(projectRoot)
  RETURN verification result


procedure REFRESH_BOOTSTRAP_VOCABULARY(projectRoot, mergeVocab):
  # [IMPL-TIED_FILES] [IMPL-TIED_VOCABULARY_REFRESH] [ARCH-TIED_STRUCTURE] [ARCH-TIED_VOCABULARY_LAYERS] [REQ-TIED_SETUP] [REQ-TIED_VOCABULARY_OWNERSHIP]
  # How: Delegate refreshable methodology vocabulary, durable client vocabulary, handoff creation, and report-first legacy migration to the vocabulary ownership implementation.
  Contract:
    INPUT: projectRoot; optional mergeVocab flag
    OUTPUT: layered vocabulary refresh result
    DATA: methodology vocabulary snapshot; client vocabulary and handoffs
    CONTROL: preserve client-owned files; exclude source-only glossaries; replace stale methodology files
    PRE: projectRoot and TIED source vocabulary are readable and writable as required
    POST: inherited methodology vocabulary is current; client vocabulary remains durable; handoffs exist when absent
    EFFECTS: File I/O; Diagnostics
    FAILURE_MODES: SOURCE_MISSING; DESTINATION_UNWRITABLE; COPY_FAILED; HANDOFF_WRITE_FAILED
    DATA_TRANSITION: methodology old|absent→current snapshot; client vocabulary→preserved client layer plus absent handoffs
    TERMINATION: total
  RUN REFRESH_VOCABULARY(projectRoot, mergeVocab) per IMPL-TIED_VOCABULARY_REFRESH sidecar contract
  RETURN success


procedure COPY_IMPLEMENTATION_PSEUDOCODE_SIDECARS(projectRoot):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP]
  # How: Refresh inherited IMPL sidecars from templates while leaving project-owned implementation decisions untouched.
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP]
  # How: Copy template IMPL-*-pseudocode.md files into projectRoot/tied-bundle/implementation-decisions/ on every refresh so inherited Active IMPL behavior remains available to merged-view validation.
  Contract:
    INPUT: projectRoot; template implementation-decision sidecar directory
    OUTPUT: refreshed inherited pseudo-code sidecars under projectRoot/tied-bundle/implementation-decisions/
    DATA: canonical IMPL sidecars; inherited client sidecars
    CONTROL: overwrite inherited sidecars from canonical templates; do not touch project-owned implementation decisions
    PRE: template sidecar directory is readable; destination is writable or creatable
    POST: every canonical IMPL-*-pseudocode.md has a matching current inherited copy
    EFFECTS: File I/O — creates destination and overwrites inherited sidecars
    FAILURE_MODES: SIDECAR_SOURCE_MISSING; SIDECAR_DESTINATION_UNWRITABLE; SIDECAR_COPY_FAILED
    DATA_TRANSITION: inherited sidecars old|absent→canonical current set
    TERMINATION: total — finite canonical sidecar files
  FOR each IMPL-*-pseudocode.md in TIED_SOURCE/templates/implementation-decisions/:
    copy file to projectRoot/tied-bundle/implementation-decisions/ overwriting inherited copy


procedure CANONICALIZE_YAML_FILE(path):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP] [IMPL-TIED_YAML_CANONICALIZER] [ARCH-TIED_YAML_CANONICAL_PROFILE] [REQ-TIED_YAML_CANONICALIZATION] [PROC-YAML_EDIT_LOOP]
  # How: Delegate one YAML file to the shared tied-yaml-canonical-v1 profile; preserve IMPL pseudo-code sidecars as opaque text.
  Contract:
    INPUT: one YAML file path
    OUTPUT: canonicalized YAML file; shared profile result and yaml_format metadata
    DATA: YAML mapping or sequence at path
    CONTROL: one path per invocation; tied-yaml-canonical-v1
    PRE: path exists and is a regular writable project YAML file
    POST: shared canonicalizer rewrites valid output atomically; failures preserve original bytes
    EFFECTS: File I/O; Exn
    FAILURE_MODES: PATH_MISSING; PATH_NOT_REGULAR; INVALID_YAML; WRITE_FAILED
    DATA_TRANSITION: valid YAML non-canonical→valid canonical YAML; invalid or inaccessible→unchanged with failure
    TERMINATION: total
  RETURN IMPL-TIED_YAML_CANONICALIZER.CANONICALIZE_YAML_FILE(path)


procedure LINT_YAML_PATHS(paths):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP] [IMPL-TIED_YAML_CANONICALIZER] [ARCH-TIED_YAML_CANONICAL_PROFILE] [REQ-TIED_YAML_CANONICALIZATION] [PROC-YAML_EDIT_LOOP]
  # How: Attempt each YAML path independently through the shared canonicalizer and aggregate results; compatibility flags remain accepted by the frontend.
  Contract:
    INPUT: finite list of YAML paths
    OUTPUT: aggregate lint result with yaml_format metadata
    DATA: per-path canonicalization statuses
    CONTROL: invoke shared canonicalization independently for every path; retain the latest non-zero status
    PRE: paths is finite; each path is intended to be validated independently
    POST: every supplied path was attempted; zero means all paths passed, non-zero identifies at least one failure
    EFFECTS: File I/O; Exn
    FAILURE_MODES: EMPTY_PATH_LIST; PATH_VALIDATION_FAILED; INVALID_YAML; WRITE_FAILED
    DATA_TRANSITION: input paths→per-path statuses→aggregate status
    TERMINATION: total
  rc := 0
  FOR each path in paths:
    st := CALL CANONICALIZE_YAML_FILE(path)
    IF st != 0: rc := st
  RETURN rc


procedure VERIFY_INHERITED_DETAIL_FILES(client_tied_dir):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_BOOTSTRAP_DETAIL_INTEGRITY] [REQ-TIED_SETUP]
  # How: After methodology copy, require bootstrap-critical detail artifacts and verify every usable indexed detail_file resolves under tied-bundle/ without traversal.
  Contract:
    INPUT: client tied/ directory with refreshed methodology snapshot
    OUTPUT: exit status 0 when complete; diagnostic messages on failure
    DATA: methodology index YAML rows; required artifact relative paths
    CONTROL: fail closed; skip sentinel detail_file values; reject .. traversal
    PRE: tied-install.sh has populated tied-bundle/ indexes and detail trees
    POST: required artifacts exist; every usable indexed path resolves in-bound
    EFFECTS: Process — read-only verification; no client project YAML mutation
    FAILURE_MODES: MISSING_REQUIRED_ARTIFACT; UNRESOLVED_INDEX_PATH; TRAVERSAL_REJECTED
    DATA_TRANSITION: copied methodology→verified integrity or bootstrap abort
    TERMINATION: total — finite required list plus finite index scan
  FOR each required relative path in INHERITED_DETAIL_REQUIRED:
    IF file missing under client_tied_dir/methodology: RETURN error
  FOR each methodology index in [requirements, architecture-decisions, implementation-decisions]:
    FOR each token row with usable detail_file:
      IF resolved path escapes methodology boundary OR contains ..: RETURN error
      IF resolved file missing: RETURN error
  EMIT completion guidance for tied_validate_consistency
  RETURN success


procedure VERIFY_METHODOLOGY_PSEUDOCODE_TOKEN_REFS(client_tied_dir):
  # [IMPL-TIED_FILES] [ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM] [REQ-TIED_SETUP]
  # How: Scan inherited methodology IMPL sidecars for [REQ-*]/[ARCH-*]/[IMPL-*] references and fail closed when any token is absent from the matching methodology index.
  Contract:
    INPUT: client tied/ directory with refreshed methodology snapshot
    OUTPUT: exit status 0 when every referenced token resolves; deterministic missing-token diagnostics on failure
    DATA: methodology requirements/architecture/implementation index keys; IMPL-*-pseudocode.md sidecar bodies
    CONTROL: validate REQ/ARCH/IMPL bracket tokens only; dedupe repeated references per sidecar
    PRE: methodology indexes and sidecars copied under client_tied_dir/methodology/
    POST: every referenced methodology token exists in the appropriate index or bootstrap exits non-zero naming token and sidecar path
    EFFECTS: Process — read-only verification; no client project YAML mutation
    FAILURE_MODES: MISSING_INDEX_TOKEN; SIDECAR_UNREADABLE; METHODOLOGY_PSEUDOCODE_TOKEN_GATE_FAILED
    DATA_TRANSITION: copied methodology→verified token refs or bootstrap abort
    TERMINATION: total — finite sidecar list
  FOR each IMPL sidecar under client_tied_dir/methodology/implementation-decisions:
    FOR each unique [REQ-*]/[ARCH-*]/[IMPL-*] token reference in sidecar body:
      IF token absent from matching methodology index: RETURN error naming token and sidecar path
  RETURN success


procedure REPORT_MODIFIED_PATHS(result):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP] [IMPL-TIED_YAML_CANONICALIZER] [ARCH-TIED_YAML_CANONICAL_PROFILE] [REQ-TIED_YAML_CANONICALIZATION] [PROC-YAML_EDIT_LOOP]
  # How: Emit normal stdout only for paths whose list or map ordering changed; retain stderr diagnostics for failures.
  Contract:
    INPUT: one sorter result with list and map modification counts
    OUTPUT: normal stdout for modified paths; no normal stdout for unchanged paths
    PRE: result contains groups_modified and maps_modified counts
    POST: unchanged paths are silent; changed paths retain validation and modification summaries
    EFFECTS: stdout emission only
    TERMINATION: total
  modified := result.groups_modified > 0 OR result.maps_modified > 0
  IF modified is false:
    RETURN no normal stdout
  IF result.validated:
    EMIT semantic validation passed
  EMIT modification summary


procedure RESOLVE_BOOTSTRAP_METRICS_CLIENT(projectRoot, env):
  # [IMPL-TIED_FILES] [IMPL-MCP_USAGE_METRICS] [REQ-TIED_SETUP] [REQ-MCP_USAGE_METRICS]
  # How: Derive TIED_MCP_METRICS_CLIENT for newly generated MCP config so disposable bootstrap dirs are not labeled with the operator shell override.
  Contract:
    INPUT: projectRoot; process environment
    OUTPUT: non-empty metrics client label string
    DATA: projectRoot basename; normalized path; optional TIED_MCP_METRICS_CLIENT env
    CONTROL: when path is under dev/test/{basename} or basename is ten-digit unix seconds, return basename and ignore inherited env; else honor non-empty env override or basename
    PRE: projectRoot is a resolvable directory path
    POST: returned label is non-empty and stable for the disposable vs named-project rules above
    EFFECTS: none — pure derivation
    TERMINATION: total
  basename := basename(projectRoot)
  IF normalized(projectRoot) contains "/dev/test/" + basename OR basename matches ten-digit unix seconds:
    RETURN basename
  IF env.TIED_MCP_METRICS_CLIENT is non-empty:
    RETURN trim(env.TIED_MCP_METRICS_CLIENT)
  RETURN basename


procedure INITIALIZE_TIED_MCP_CONFIG(projectRoot):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP] [ARCH-MCP_USAGE_METRICS] [REQ-MCP_USAGE_METRICS] [IMPL-MCP_USAGE_METRICS]
  # How: Create the default TIED MCP configuration only when the client has no .cursor/mcp.json; when TIED_MCP_COLLECT_METRICS is exactly 1, add metrics fields and derive the client label from an explicit override or the project basename; preserve an existing configuration byte-for-byte.
  Contract:
    INPUT: projectRoot; built TIED MCP server path; absolute project TIED base path; optional TIED_MCP_COLLECT_METRICS and TIED_MCP_METRICS_CLIENT environment values
    OUTPUT: newly initialized projectRoot/.cursor/mcp.json or unchanged existing configuration
    DATA: MCP server command, TIED_MCP_BIN args, TIED_BASE_PATH environment, optional TIED_MCP_COLLECT_METRICS and TIED_MCP_METRICS_CLIENT environment values, existing client MCP configuration
    CONTROL: initialize only when .cursor/mcp.json is absent; when collection equals 1, set TIED_MCP_COLLECT_METRICS to 1 and derive TIED_MCP_METRICS_CLIENT via disposable-aware resolution (dev/test/{id} or ten-digit unix-seconds directory names use that basename and ignore inherited shell env; otherwise non-empty TIED_MCP_METRICS_CLIENT override or basename(projectRoot)); never merge, rewrite, or normalize an existing file
    PRE: projectRoot/.cursor/ is writable when initialization is needed; built MCP server and TIED base path are resolvable
    POST: absent configuration becomes a valid TIED MCP config; when collection equals 1 its env contains both metrics fields; otherwise metrics fields are absent; existing configuration retains its original bytes
    EFFECTS: File I/O — conditionally creates one JSON file; Process — resolves paths and emits diagnostics
    FAILURE_MODES: MCP_SERVER_DIST_MISSING; MCP_CONFIG_PARENT_UNWRITABLE; MCP_CONFIG_WRITE_FAILED
    DATA_TRANSITION: config absent→default TIED MCP config with optional metrics fields; config present→same bytes
    TERMINATION: total — one existence check and at most one initialization
  IF projectRoot/.cursor/mcp.json exists:
    RETURN preserved
  IF TIED_MCP_COLLECT_METRICS equals "1":
    metricsClient := RESOLVE_BOOTSTRAP_METRICS_CLIENT(projectRoot, env)
    include TIED_MCP_COLLECT_METRICS := "1" and TIED_MCP_METRICS_CLIENT := metricsClient in the generated env
  CALL _refresh_tied_mcp_json(projectRoot)
  RETURN initialized


procedure INSTALL_TIED_YAML_SKILL(projectRoot):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP]
  # How: Install the canonical or explicitly permitted fallback skill, then patch its TIED repository root.
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP]
  # How: Copy tied-yaml skill from tools/bundled-tied-yaml-skill/ (canonical); dev fallback .cursor/skills/tied-yaml only if bundle incomplete; overwrite each run; chmod tied-cli.sh executable.
  Contract:
    INPUT: projectRoot; canonical bundled skill; development fallback skill
    OUTPUT: installed projectRoot/.cursor/skills/tied-yaml/ with executable tied-cli.sh
    DATA: skill files; TIED_REPO_ROOT marker
    CONTROL: canonical bundle preferred; fallback allowed only when bundle is incomplete; overwrite inherited skill files
    PRE: projectRoot is writable; at least one complete skill source is readable
    POST: installed skill is complete, tied-cli.sh is executable, and its repository-root marker is patched
    EFFECTS: File I/O — copies and modifies skill files; Process — invokes chmod and CLI-root patching
    FAILURE_MODES: BUNDLED_SKILL_INCOMPLETE; FALLBACK_SKILL_INCOMPLETE; SKILL_COPY_FAILED; CLI_PATCH_FAILED
    DATA_TRANSITION: skill absent|stale→installed current skill; marker unresolved→resolved
    TERMINATION: total — evaluate finite source candidates and one patch operation
  IF bundled skill at TIED_SOURCE/tools/bundled-tied-yaml-skill/scripts/tied-cli.sh is complete:
    copy bundled skill to projectRoot/.cursor/skills/tied-yaml/
  ELSE IF dev fallback at TIED_SOURCE/.cursor/skills/tied-yaml/scripts/tied-cli.sh is complete:
    warn non-canonical fallback; copy dev skill to projectRoot/.cursor/skills/tied-yaml/
  ELSE:
    exit non-zero with recovery instructions
  CALL PATCH_TIED_CLI_REPO_ROOT(projectRoot)
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP]
  # How: Do not create projectRoot/scripts/tied-cli.sh; canonical stdio client is projectRoot/.cursor/skills/tied-yaml/scripts/tied-cli.sh only.


procedure INSTALL_FEATURE_ORCHESTRATION_WRAPPERS(projectRoot):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP] [IMPL-FEAT_ONBOARDING_COMMANDS] [ARCH-FEAT_ONBOARDING_BOUNDARY] [REQ-FEAT_ONBOARDING_COMMANDS]
  # How: Distribute the onboarding wrapper with the managed tied-yaml skill and bake the canonical TIED source root so fresh clients can invoke feature orchestration without duplicating runtime logic.
  Contract:
    INPUT: projectRoot; canonical bundled tied-yaml skill; TIED source real path
    OUTPUT: executable projectRoot/.cursor/skills/tied-yaml/scripts/tied.sh and optional feature-orchestrator.sh
    DATA: wrapper scripts; TIED_REPO_ROOT marker; onboarding and orchestration entry-point paths
    CONTROL: canonical bundle is copied by INSTALL_TIED_YAML_SKILL; replace only the unsubstituted repository marker; preserve client-owned files outside the managed skill
    PRE: bundled wrapper source exists; built onboarding and orchestration entry points are available in the TIED source when invoked
    POST: client wrapper scripts are present, executable, and resolve the absolute TIED source root; missing build remains an actionable runtime failure
    EFFECTS: File I/O — copies managed scripts and patches marker; Process — invokes chmod and inline marker replacement
    FAILURE_MODES: WRAPPER_SOURCE_MISSING; WRAPPER_COPY_FAILED; WRAPPER_MARKER_REPLACEMENT_FAILED; ENTRYPOINT_BUILD_MISSING
    DATA_TRANSITION: wrapper absent|stale→managed wrapper with resolved source root; client-owned non-wrapper files unchanged
    TERMINATION: total — finite wrapper list and one marker replacement pass
  CALL PATCH_FEATURE_WRAPPER_REPO_ROOT(projectRoot)
  RUN chmod executable on each installed wrapper
  RETURN success


procedure LOAD_BOOTSTRAP_MANIFEST():
  # [IMPL-TIED_FILES] [ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM] [REQ-TIED_SETUP]
  # How: Read tools/bootstrap/manifest.json as the single source for DOCS_TO_COPY, skill dirs, verify lists, and TIED_CLI_REPO_ROOT_MARKER.
  Contract:
    INPUT: TIED source repository root
    OUTPUT: parsed manifest object
    DATA: manifest.json file lists and marker constants
    PRE: tools/bootstrap/manifest.json exists and is readable JSON
    POST: engine uses manifest values for all bootstrap list-driven steps
    EFFECTS: File I/O — read manifest once per bootstrap invocation
    FAILURE_MODES: MANIFEST_MISSING; MANIFEST_PARSE_FAILED
    TERMINATION: total
  READ tools/bootstrap/manifest.json relative to TIED source root
  RETURN manifest


procedure LINT_CLIENT_TIED_YAML(clientDir, sourceRoot):
  # [IMPL-TIED_FILES] [ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM] [REQ-TIED_SETUP]
  # How: lint_yaml.sh -F tied parity — glob tied/**/*.yaml under client cwd; node mcp-server/dist/cli/yaml-canonicalizer.js per file.
  Contract:
    INPUT: clientDir; sourceRoot
    OUTPUT: canonicalized tied YAML files; process exit status
    DATA: tied/**/*.yaml paths under clientDir
    CONTROL: fail if canonicalizer missing; process each file independently
    PRE: mcp-server/dist/cli/yaml-canonicalizer.js exists under sourceRoot
    POST: every tied/**/*.yaml file canonicalized in place
    EFFECTS: File I/O; Process — node canonicalizer per YAML path
    FAILURE_MODES: CANONICALIZER_MISSING; LINT_FILE_FAILED
    TERMINATION: total — finite YAML file list
  FOR each yamlPath in glob(clientDir/tied/**/*.yaml):
    RUN node sourceRoot/mcp-server/dist/cli/yaml-canonicalizer.js yamlPath
  RETURN success


procedure RESOLVE_CURSOR_CLI_NAME(env, spawn):
  # [REQ-TIED_SETUP] [ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM] [IMPL-TIED_FILES]
  # How: Basename for `<cli> mcp enable tied-yaml`; TIED_CURSOR_AGENT_CMD override; CURSOR_CLI_NAME default agent; probe fallbacks.
  Contract:
    INPUT: env; spawn (which/where.exe)
    OUTPUT: CLI basename string
    PRE: env may contain TIED_CURSOR_AGENT_CMD, CURSOR_CLI_NAME
    POST: override wins; else preferred from CURSOR_CLI_NAME or "agent"; first successful probe among deduped [preferred, agent, cursor]; else preferred
    EFFECTS: Process — probe only
    FAILURE_MODES: none (returns preferred when not on PATH)
    TERMINATION: total
  IF env.TIED_CURSOR_AGENT_CMD trimmed non-empty: RETURN trimmed
  LET preferred = env.CURSOR_CLI_NAME trimmed OR "agent"
  FOR cmd IN unique([preferred, "agent", "cursor"]):
    IF probe(cmd): RETURN cmd
  RETURN preferred


procedure RUN_NEW_TIED_CLIENT_PIPELINE(clientDir, sourceRoot):
  # [IMPL-TIED_FILES] [ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM] [REQ-TIED_SETUP]
  # How: Mirror scripts/build-commands.sh _new_tied_test_client — mkdir parent, bootstrap cwd, lint tied YAML, optional agent MCP enable, git init/commit.
  Contract:
    INPUT: clientDir; sourceRoot; optional skipLint; skipMcpEnable; skipGit; forceMcpEnable
    OUTPUT: bootstrapped disposable or explicit client; process exit status
    DATA: client project tree; git repository; linted tied/**/*.yaml files
    CONTROL: fail-fast on any step; auto-skip agent mcp enable on non-TTY unless forceMcpEnable; git commit message is tiedBaselineCommitMessage(sourceRoot) e.g. TIED 3.0.0 from AGENTS.md methodology version
    PRE: clientDir writable; sourceRoot contains tied-install entry, AGENTS.md version line, and built yaml-canonicalizer when lint enabled
    POST: tied/ bootstrapped; tied YAML canonicalized when lint enabled; git commit uses versioned baseline message when git enabled
    EFFECTS: File I/O; Process — spawn tied-install entry, lint helper, agent CLI, git
    FAILURE_MODES: COPY_FILES_FAILED; LINT_FAILED; AGENT_MISSING; GIT_FAILED; CANONICALIZER_MISSING
    DATA_TRANSITION: empty|explicit clientDir→bootstrapped client with optional git repo
    TERMINATION: total — finite pipeline steps
  CALL mkdir -p dirname(clientDir) and create empty clientDir when disposable
  RUN tied-install entry with cwd=clientDir and no args
  CALL LINT_CLIENT_TIED_YAML(clientDir, sourceRoot) unless skipLint
  IF not skipMcpEnable AND (stdin is TTY OR forceMcpEnable):
    RUN resolveCursorAgentCli(env) mcp enable tied-yaml with cwd=clientDir
  ELSE IF not skipMcpEnable:
    WARN auto-skip agent mcp enable on non-TTY
  UNLESS skipGit:
    LET baselineMessage = tiedBaselineCommitMessage(sourceRoot)
    RUN git init; git add .; git commit -m baselineMessage with cwd=clientDir
  RETURN success


procedure CREATE_DISPOSABLE_TIED_CLIENT(testRoot, sourceRoot, optionalTag):
  # [IMPL-TIED_FILES] [ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM] [REQ-TIED_SETUP]
  # How: Allocate testRoot/<clientId> where clientId is unix-seconds or unix-seconds-tag when optionalTag is set; run the full new-client pipeline.
  Contract:
    INPUT: testRoot; sourceRoot; optional skip flags for lint, MCP enable, git; optionalTag (letters, digits, hyphens only)
    OUTPUT: disposable client directory path; process exit status
    DATA: clientId directory basename (epoch or epoch-tag); bootstrapped client tree
    CONTROL: default testRoot is %USERPROFILE%/Documents/dev/test or $HOME/Documents/dev/test; epoch is seconds not milliseconds; --tag and --out-path require --disposable
    PRE: testRoot parent is writable; sourceRoot contains bootstrap entry points; optionalTag validates before mkdir
    POST: client directory exists with bootstrapped tied/ layout; on success prints Disposable TIED client path with clientId unless --out-path (then stderr progress + single absolute clientDir line on stdout via TIED_BOOTSTRAP_OUT_PATH)
    EFFECTS: File I/O; Process — invokes RUN_NEW_TIED_CLIENT_PIPELINE
    FAILURE_MODES: UNWRITABLE_TEST_ROOT; INVALID_DISPOSABLE_TAG; PIPELINE_STEP_FAILED
    TERMINATION: total
  LET timestamp = floor(now_ms / 1000) as decimal string
  IF optionalTag is set:
    VALIDATE optionalTag matches ^[a-zA-Z0-9]+(-[a-zA-Z0-9]+)*$
    LET clientId = timestamp + "-" + optionalTag
  ELSE:
    LET clientId = timestamp
  LET clientDir = join(testRoot, clientId)
  IF --out-path: SET env TIED_BOOTSTRAP_OUT_PATH=1 for pipeline (sayOk/sayWarn → stderr)
  CALL RUN_NEW_TIED_CLIENT_PIPELINE(clientDir, sourceRoot, disposable=true)
  IF --out-path: PRINT path.resolve(clientDir) on stdout only
  ELSE: PRINT "Disposable TIED client: {testRoot}/{clientId}"
  RETURN clientDir


procedure BOOTSTRAP_TIED_NODE(projectRoot, mergeVocab):
  # [IMPL-TIED_FILES] [ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM] [REQ-TIED_SETUP]
  # How: Node >=18 implementation of BOOTSTRAP_TIED with parity to the legacy bash contract; uses manifest-driven lists and copy-managed.mjs helpers.
  Contract:
    INPUT: projectRoot; optional mergeVocab flag; process environment for MCP metrics
    OUTPUT: bootstrapped or refreshed client layout; process exit status
    DATA: same as BOOTSTRAP_TIED
    CONTROL: preserve client project YAML, existing vocabulary, and existing .cursor/mcp.json byte-for-byte; overwrite inherited methodology and managed skill content
    PRE: Node >=18 available; mcp-server/dist/index.js built; projectRoot writable
    POST: same as BOOTSTRAP_TIED
    EFFECTS: File I/O and subprocess-free bootstrap on Windows and Unix
    FAILURE_MODES: same as BOOTSTRAP_TIED plus NODE_MISSING; MANIFEST_MISSING
    TERMINATION: total
  CALL LOAD_BOOTSTRAP_MANIFEST()
  RUN tools/bootstrap/lib/bootstrap.mjs orchestration using manifest lists
  RETURN success


procedure RUN_BOOTSTRAP_ENTRYPOINT(platform, projectRoot, mergeVocab):
  # [IMPL-TIED_FILES] [ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM] [REQ-TIED_SETUP]
  # How: Platform entry points (tied-install.cmd, tied-install.sh) delegate to BOOTSTRAP_TIED_NODE; bash is not a second implementation.
  Contract:
    INPUT: platform in {node, bash, cmd}; projectRoot; optional mergeVocab
    OUTPUT: bootstrap result via shared Node engine
    DATA: entrypoint script path; Node CLI path tools/bootstrap/tied-install-dispatch.mjs
    CONTROL: bash and cmd wrappers exec Node; no duplicate bootstrap logic in shell
    PRE: Node on PATH for all entrypoints
    POST: identical bootstrap outputs regardless of entrypoint when Node engine succeeds
    EFFECTS: Process — exec node tied-install-dispatch.mjs with parsed argv
    FAILURE_MODES: NODE_MISSING; ENTRYPOINT_SCRIPT_MISSING
    TERMINATION: total
  IF platform is cmd OR bash:
    EXEC node tools/bootstrap/tied-install-dispatch.mjs with projectRoot and flags
  ELSE IF platform is node:
    CALL BOOTSTRAP_TIED_NODE(projectRoot, mergeVocab)
  ELSE:
    RETURN unsupported platform error
  RETURN success


procedure BOOTSTRAP_TIED(projectRoot):
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP] [REQ-TIED_ADVERSARIAL_INQUIRY]
  # How: Bootstrap or refresh the client layout while preserving client-owned project YAML, existing vocabulary, and any existing MCP configuration; managed copies retain attributes, receive source-date midnight timestamps, warn before overwriting a changed client copy, initialize optional metrics fields only for a new MCP configuration when collection is explicitly enabled, and fail closed if the inherited adversarial inquiry contract is incomplete.
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_SETUP]
  # How: Ensure tied/ exists; copy template indexes, detail YAML, and implementation pseudo-code sidecars; copy guide/schema docs from tied-bundle/docs/ in the TIED source per tied-install.sh; create detail subdirs; copy AGENTS.md, .cursorrules, and tied-project/config.yaml to project root (create-if-absent; templates-first via resolveTemplateFile).
  # [REQ-TIED_YAML_STYLE_CONFIGURATION] How: Seed repo-root tied-project/config.yaml only when absent so operators can configure scalar_style without authoring from scratch; bootstrap never overwrites an existing client file.
  Contract:
    INPUT: projectRoot: string where length(projectRoot) > 0; template source; TIED source root; optional merge-vocab flag
    OUTPUT: bootstrapped or refreshed client layout; process exit status
    DATA: project YAML; inherited methodology files; client vocabulary files; client MCP configuration
    CONTROL: preserve client project YAML, existing vocabulary, and existing .cursor/mcp.json byte-for-byte; overwrite inherited methodology and managed skill content; use cp -p or cp -pR and normalize only destination timestamps
    PRE: projectRoot is a writable client directory; template source and required TIED source paths are readable
    POST: required TIED indexes, docs, detail directories, managed prompt-type skills, feature-orchestration artifacts, and vocabulary policy outputs exist; copied managed files have their source item's local-date midnight timestamp; modification warnings precede managed overwrites; source files remain unchanged; failure returns non-zero
    EFFECTS: File I/O — creates or updates selected client files; Process — invokes helper copy and patch operations
    FAILURE_MODES: MISSING_TEMPLATE_SOURCE; UNWRITABLE_DESTINATION; SKILL_INSTALL_FAILED; COPY_FAILED; VOCABULARY_SOURCE_MISSING; FEATURE_ORCHESTRATION_PACKAGE_INCOMPLETE; MCP_CONFIG_INIT_FAILED
    DATA_TRANSITION: client layout absent|stale→bootstrapped|refreshed; inherited methodology old→current; source mtimes→destination local-date midnight mtimes; non-midnight managed destination→warning then current source; client project YAML and existing MCP configuration unchanged; source files unchanged
    TERMINATION: total — finite target list and finite vocabulary/file loops
  ON missing template source or unwritable destination: exit non-zero with actionable message
  FOR each tied-install.sh target: apply copy or merge policy; never overwrite client project-only YAML with empty templates where script forbids
  CALL INITIALIZE_TIED_MCP_CONFIG(projectRoot)
  CALL INSTALL_TIED_YAML_SKILL(projectRoot)
  CALL INSTALL_FEATURE_ORCHESTRATION_WRAPPERS(projectRoot)
  # [IMPL-TIED_FILES] [IMPL-TIED_VOCABULARY_REFRESH] [ARCH-TIED_STRUCTURE] [ARCH-TIED_VOCABULARY_LAYERS] [REQ-TIED_SETUP] [REQ-TIED_VOCABULARY_OWNERSHIP]
  # How: Delegate layered vocabulary refresh so methodology files are replaced with stale-file pruning while client glossaries and absent handoffs remain durable.
  CALL REFRESH_BOOTSTRAP_VOCABULARY(projectRoot, mergeVocab)
  CALL VERIFY_FIDELITY_METHODOLOGY(projectRoot)
  CALL VERIFY_ADVERSARIAL_INQUIRY_METHODOLOGY(projectRoot)
  CALL VERIFY_VOCABULARY_OWNERSHIP_METHODOLOGY(projectRoot)
  CALL VERIFY_PROMPT_TYPE_METHODOLOGY(projectRoot)
  CALL VERIFY_QMM_METHODOLOGY(projectRoot)
  CALL VERIFY_QA_EVIDENCE_CHAIN_METHODOLOGY(projectRoot)
  CALL VERIFY_QMM_COHORT_EXPORT_METHODOLOGY(projectRoot)
  CALL VERIFY_FEATURE_ORCHESTRATION_METHODOLOGY(projectRoot)
  CALL VERIFY_INHERITED_DETAIL_FILES(projectRoot)
  CALL VERIFY_METHODOLOGY_PSEUDOCODE_TOKEN_REFS(projectRoot)
  RETURN success


procedure HOIST_YAML_SEMANTIC_COMPARE_CONSTANTS():
  # [IMPL-TIED_FILES] [ARCH-TIED_STRUCTURE] [REQ-TIED_YAML_COMPARE_RUBY_LOAD] [REQ-TIED_SETUP] [PROC-YAML_EDIT_LOOP]
  # How: Define DEFAULT_RECORD_LIST_KEYS on YamlSemanticCompare before DifferenceWalker default keyword references YamlSemanticCompare::DEFAULT_RECORD_LIST_KEYS at class load time.
  Contract:
    INPUT: scripts/yaml_semantic_compare.rb source
    OUTPUT: load-safe module; compare_yaml_dirs.rb require succeeds
    PRE: DifferenceWalker initialize uses record_list_keys default referencing YamlSemanticCompare::DEFAULT_RECORD_LIST_KEYS
    POST: ruby scripts/compare_yaml_dirs.rb --help exits 0; regression test loads CLI and runs minimal pair compare
    EFFECTS: File I/O — reorder or hoist constant assignment only; no semantic compare behavior change
    FAILURE_MODES: LOAD_NAME_ERROR if constant still referenced before definition
    TERMINATION: total
  MOVE or ASSIGN DEFAULT_RECORD_LIST_KEYS immediately after class YamlSemanticCompare opening (before DifferenceWalker) OR hoist to file top under module YamlSemanticCompare
  RETURN success


procedure PARSE_BOOTSTRAP_TOOL_FLAGS(argv, env):
  # [REQ-TIED_SETUP] [ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM] [IMPL-TIED_FILES]
  # How: Normalize CLI and env mirrors into toolUseProfile for tied-install-dispatch.mjs, new-tied-client.mjs, and tied bootstrap CLI.
  Contract:
    INPUT: argv from bootstrap entrypoints; optional process env
    OUTPUT: toolUseProfile { jev, dae, bbce, fullTools, forceToolConfig }; remaining argv
    PRE: argv is a string array
    POST: --full-tools expands to jev+dae+bbce; explicit CLI flags override env mirrors
    EFFECTS: none — pure parse
    FAILURE_MODES: unknown flags pass through to downstream parsers
    TERMINATION: total
  READ env TIED_BOOTSTRAP_* mirrors when CLI flag absent
  PARSE --full-tools, --with-jev, --with-dae, --with-bbce, --tools list, --force-tool-config
  RETURN toolUseProfile and remaining argv


procedure APPLY_CLIENT_TOOL_USE_PROFILE(projectRoot, toolUseProfile):
  # [REQ-TIED_SETUP] [IMPL-TIED_FILES]
  # How: After BASE_FILES create-if-absent, merge jev/dae keys into tied-project/config.yaml and copy BBCE analysis starters from templates/tied/analysis/.
  Contract:
    INPUT: projectRoot; toolUseProfile; tiedYamlPreExisting flag from bootstrap
    OUTPUT: optional YAML merge; additive tied/analysis/ files when bbce
    PRE: bootstrapTied completed BASE_FILES loop
    POST: fresh create or --force-tool-config merges jev.plan_skills and dae.crap_threshold only; never default dae.branch_check or dae.agentstream_gate_check
    EFFECTS: File I/O — merge tool keys only; copy ANALYSIS_STARTER_FILES create-if-absent
    FAILURE_MODES: existing tied-project/config.yaml without forceToolConfig skips YAML mutation; missing template starter throws MISSING_ANALYSIS_STARTER
    DATA_TRANSITION: templates/tied-project/config.yaml → client root with profile patches; templates/tied/analysis/* → client tied/analysis/
    TERMINATION: total
  IF NOT toolUseProfile selects jev, dae, or bbce: RETURN noop
  IF jev OR dae AND (NOT tiedYamlPreExisting OR forceToolConfig): deep-merge tool keys; preserve scalar_style and unrelated keys
  IF bbce: copy manifest ANALYSIS_STARTER_FILES without deleting client files
  RETURN success


function CHILD_PROCESS_SPAWN_OPTIONS(options):
  # [IMPL-TIED_FILES] [ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM] [REQ-TIED_SETUP]
  # How: On win32 merge windowsHide true into spawn/spawnSync options so bootstrap subprocesses do not flash console windows.
  Contract:
    INPUT: optional SpawnOptions or SpawnSyncOptions partial
    OUTPUT: options unchanged on non-win32; on win32 shallow copy with windowsHide true
    PRE: none
    POST: every bootstrap spawnSync/spawn passes through this helper on Windows
    EFFECTS: none — pure object merge
    FAILURE_MODES: none
    TERMINATION: total
  IF process.platform is not win32: RETURN options
  RETURN { ...options, windowsHide: true }


function INVOKE_TIED_CLI_MCP_TOOL(projectRoot, storeRoot, toolName, argsJson, env):
  # [IMPL-TIED_FILES] [ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM] [REQ-TIED_SETUP]
  # How: Invoke tied-yaml MCP tools via bundled tied-mcp-stdio-client.cjs and store mcp-server/dist without bash tied-cli.sh.
  Contract:
    INPUT: client projectRoot; methodology storeRoot; MCP tool name; optional JSON args; optional env overrides
    OUTPUT: { ok, status, stdout, stderr } from stdio client exit
    DATA: TIED_BASE_PATH projectRoot/tied-project; TIED_MCP_BIN storeRoot/mcp-server/dist/index.js
    PRE: clientJs exists under storeRoot tools/bundled-tied-yaml-skill/scripts/tied-mcp-stdio-client.cjs; dist built
    POST: tool JSON on stdout when ok; non-zero status surfaces stderr
    EFFECTS: Process — one spawnSync of node client with CHILD_PROCESS_SPAWN_OPTIONS
    FAILURE_MODES: CLIENT_MISSING; MCP_BIN_MISSING; SPAWN_FAILED; non-zero client exit
    TERMINATION: total
  RESOLVE clientJs and mcpBin under storeRoot
  IF missing client or dist: RETURN ok false with actionable message
  SPAWN node client with toolName, argsJson, env including TIED_BASE_PATH and TIED_MCP_BIN via CHILD_PROCESS_SPAWN_OPTIONS
  RETURN parsed result from exit code and stdout/stderr

