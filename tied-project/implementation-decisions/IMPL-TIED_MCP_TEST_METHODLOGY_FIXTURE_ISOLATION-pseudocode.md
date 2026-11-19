# [IMPL-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] [ARCH-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] [REQ-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION]

Grammar-Version: v2

## Store root env keys

- [IMPL-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] [ARCH-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] [REQ-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] How: named harness env keys sorted for test isolation helpers.
- Contract:
  - DATA: STORE_ROOT_ENV_KEYS lists TIED_STORE_ROOT and TIED_MCP_TEST_REPO_ROOT

## CLEAR_STORE_ROOT_ENV

- [IMPL-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] [ARCH-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] [REQ-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] How: remove harness store-root keys from process env before ephemeral methodology reads.
procedure CLEAR_STORE_ROOT_ENV:
  # [IMPL-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] [ARCH-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] [REQ-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] How: delete each harness store-root key from env.
  Contract:
    INPUT: env binding defaulting to process environment
    PRE: caller intends local methodology or fixture-only merged view
    OUTPUT: success
    POST: success => neither STORE_ROOT_ENV_KEY present on env
    EFFECTS: State
  FOR key IN STORE_ROOT_ENV_KEYS:
    DELETE env[key]
  TERMINATION: total

## DISK_PARITY_PROBE

- [IMPL-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] [ARCH-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] [REQ-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] How: disk branch of compareDiskAndBundledParity clears bundle env and store roots before captureMethodologyReadProbe.
procedure RUN_DISK_PARITY_PROBE:
  # [IMPL-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] [ARCH-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] [REQ-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] How: configure disk-only env then probe.
  Contract:
    INPUT: tiedBasePath, reqTokens
    PRE: tiedBasePath is ephemeral fixture with optional methodology subtree
    PRE: useBundle is false
    OUTPUT: MethodologyReadProbe
    POST: success => probe used legacy_methodology_dir when present
    EFFECTS: State
  SET TIED_BASE_PATH = tiedBasePath
  UNSET TIED_METHODOLOGY_BUNDLE_PATH
  CALL CLEAR_STORE_ROOT_ENV()
  CLEAR base path cache
  RETURN captureMethodologyReadProbe(reqTokens)

## TEST_SUITE_ISOLATION

- [IMPL-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] [ARCH-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] [REQ-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] How: beforeEach snapshot store roots, clear, afterEach restore.
procedure TEST_BEFORE_EACH_ISOLATE_STORE_ROOT:
  # [IMPL-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] [ARCH-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] [REQ-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] How: isolate harness store roots for one test case.
  Contract:
    INPUT: none
    PRE: harness may set TIED_MCP_TEST_REPO_ROOT globally
    OUTPUT: saved store-root snapshot handle
    POST: success => store-root keys absent until restore
    EFFECTS: State
  saved := snapshotStoreRootEnv()
  CALL CLEAR_STORE_ROOT_ENV()
  CLEAR base path cache
  RETURN saved

procedure TEST_AFTER_EACH_RESTORE_STORE_ROOT:
  # [IMPL-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] [ARCH-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] [REQ-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION] How: restore prior harness store roots after test.
  Contract:
    INPUT: saved store-root snapshot
    OUTPUT: success
    POST: env store-root keys match saved snapshot
    EFFECTS: State
  restoreStoreRootEnv(saved)
  CLEAR base path cache