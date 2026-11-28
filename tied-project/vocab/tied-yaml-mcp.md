# TIED YAML MCP (canonical)

**Scope:** TIED YAML MCP server tools, `tied-cli.sh`, bundled tied-yaml skill, merge/read/write boundaries, validation, verify, cycles, backlog, scoped analysis, and traceability helpers. **Vocabulary only** — handler algorithms live in `mcp-server/src/` and IMPL pseudo-code where present.

**Traceability:** [REQ-TIED_SETUP](../requirements/REQ-TIED_SETUP.yaml) · [ARCH-TIED_STRUCTURE](../architecture-decisions/ARCH-TIED_STRUCTURE.yaml) · [IMPL-TIED_FILES](../implementation-decisions/IMPL-TIED_FILES.yaml) · [PROC-YAML_DB_OPERATIONS](../../tied-bundle/docs/processes.md) · [PROC-TIED_VERIFICATION_GATED](../../tied-bundle/docs/processes.md)

**See also:** [`domain-references.md`](domain-references.md) · [`tied-methodology.md`](tied-methodology.md) · [`tied-product-configuration.md`](tied-product-configuration.md) · [`feedback-to-tied.md`](feedback-to-tied.md) · [`leap-proposal-queue.md`](leap-proposal-queue.md) · [`external-investigation-mcp.md`](external-investigation-mcp.md) · [`../docs/vocabulary-index-analysis-and-standards.md`](../../tied-bundle/docs/vocabulary-index-analysis-and-standards.md)

---

## Preferred terms vs synonyms

| Preferred | Avoid | Notes |
|-----------|-------|-------|
| **configured project identity** | project name, repo name | Opaque pseudonymous ID from `TIED_MCP_PROJECT_ID` after trim + hash |
| **path-fallback identity** | base path id | Path-hash when env ID unset/invalid; stable only for stable canonicalized path |
| **project identity marker** | id file, repo id yaml | On-disk `project-identity.v1.yaml` under **`tied-project/`** with `writable_root` and opaque `project_id` · [REQ-TIED_PROJECT_IDENTITY_WRITE_BINDING](../requirements/REQ-TIED_PROJECT_IDENTITY_WRITE_BINDING.yaml) |
| **write binding** | identity enforce, corpus guard | Fail-closed check before project corpus writes; Path 2 startup + `writeSerializedAtomic` hook · [IMPL-TIED_PROJECT_IDENTITY_WRITE_BINDING](../implementation-decisions/IMPL-TIED_PROJECT_IDENTITY_WRITE_BINDING.yaml) |
| **startup binding** | process bind | First resolve per `tied-project/` root compares live env/cwd identity to marker before mutations |
| **identity mismatch** | wrong tree write | `DIAGNOSTIC: TIED_IDENTITY_WRITE_BINDING_MISMATCH` when marker ≠ resolved base or `project_id` |
| **marker-only routing** | Path 3, ignore env at runtime | When `identity.routing: marker_only`, cwd-upward discovery uses marker **`writable_root`**; env project path is **ignored** when it does not resolve to a corpus with `requirements.yaml` (stale/wrong MCP path); explicit env to another **valid** tied-project still wins (tests, intentional clone) · Wave 6 [PLAN-WAVE6-PATH3](../working/REQ-TIED_INTENT_CONTROL_PLANE/PLAN-WAVE6-PATH3-MARKER-ONLY-ROUTING.md) |
| **path routing mode** | identity routing | `env_dual_read` (default, Path 2) vs `marker_only` (Path 3); independent of **`write_binding`** opt-out |
| **base path source** | resolved_from | `tied_config_get_base_path` provenance: `marker` \| `env` \| `discover` — which input won for writable root |
| **isolated verification runner** | dedicated local runner, execution runner | `quality_evidence_collect_manifest` spawns `isolated-verification-runner` child when `verification.isolated_runner: true`; manifest records `execution_runner` · [REQ-TIED_ISOLATED_VERIFICATION_RUNNER](../requirements/REQ-TIED_ISOLATED_VERIFICATION_RUNNER.yaml) |
| **verify manifest provenance** | trusted pass list | `tied_verify` binds `passed_*` tokens to `verification-evidence-manifest.v1` `covered_tokens` · [REQ-TIED_VERIFICATION_EVIDENCE_PROVENANCE](../requirements/REQ-TIED_VERIFICATION_EVIDENCE_PROVENANCE.yaml) |
| **verification manifest freshness** | stale verify evidence | Optional `current_commit` on `tied_verify` rejects manifest when `commit` disagrees (CASE-005) |
| **identity source** | id type, id origin | Profile metadata: `configured` or `path_fallback` |
| **signature coverage** | top-k metadata | Analyzer YAML: `bound` / `considered` / `emitted` / `omitted` / `status` for bounded aggregation. `exact_within_bound` means the complete visible candidate set fits the bound; `approximate` discloses per-file truncation or visible aggregate overflow and never claims hidden candidates were globally ranked. |
| **TIED YAML MCP** | yaml mcp, project-0-stdd-tied-yaml (alone) | IDE may show project-specific label; same tool surface |
| **Cursor MCP display label** | stdd button, metrics client label | Customize → MCP inner control; inner label may show workspace basename until product ships stable `tied` / `tied-optin` names — see [README § manual MCP acceptance](../../README.md#manual-mcp-acceptance) |
| **tool profile** | MCP profile, core/opt-in split | `TIED_MCP_TOOL_PROFILE` on stdio entry: `core` (~101 tools), `optin` (~37), `full`/unset (138) · [REQ-MCP_USAGE_METRICS](../requirements/REQ-MCP_USAGE_METRICS.yaml) |
| **streamable HTTP transport** | remote HTTP MCP, LAN MCP | MCP Streamable HTTP via `tied mcp serve` / `dist/http-entry.js`; TLS at reverse proxy; bearer `TIED_MCP_HTTP_BEARER_TOKEN` · [REQ-MCP_HTTPS_REMOTE_ACCESS](../requirements/REQ-MCP_HTTPS_REMOTE_ACCESS.yaml) |
| **negotiated protocol revision** | MCP semver, wire semver | Date-shaped MCP wire version (`2025-11-25` \| `2026-07-28`) chosen per request or discover — distinct from **tool_contract_version** and **methodology semver** · preview via `TIED_MCP_PROTOCOL_2026_PREVIEW` · [REQ-MCP_PROTOCOL_2026_07_28](../requirements/REQ-MCP_PROTOCOL_2026_07_28.yaml) |
| **stateless Streamable HTTP** | no session HTTP, 2026 transport | 2026-07-28 transport profile without `Mcp-Session-Id`; full multi-request interop deferred until ephemeral server factory · [IMPL-MCP_PROTOCOL_2026_07_28](../implementation-decisions/IMPL-MCP_PROTOCOL_2026_07_28.yaml) |
| **remote MCP URL** | http mcp url | `mcpServers.*.url` plus optional `headers.Authorization` for Cursor or Claude; additive to stdio · same REQ |
| **bearer gate** | HTTP MCP auth | App-layer `Authorization: Bearer` before `/mcp` JSON-RPC when token configured · [IMPL-MCP_HTTP_SERVER](../implementation-decisions/IMPL-MCP_HTTP_SERVER.yaml) |
| **`tied-yaml-optin`** | opt-in MCP server | Second stdio entry in `.cursor/mcp.json` / `.mcp.json` for infrequent tools; enable in **Settings → MCP** |
| **`TIED_MCP_TOOL_PROFILE`** | tool profile env | `core` on `tied-yaml`; `optin` on `tied-yaml-optin`; invalid value fails fast at startup |
| **tied-cli** | mcp curl, raw node invoke | Shell wrapper: `.cursor/skills/tied-yaml/scripts/tied-cli.sh` |
| **structured record input** | native object, JSON object payload | Non-array JSON object passed directly on MCP `tools/call` for record-shaped write fields · [REQ-TIED_TOOL_INPUT_COMPATIBILITY](../requirements/REQ-TIED_TOOL_INPUT_COMPATIBILITY.yaml) |
| **input normalization** | payload coercion, record resolver | Shared `normalizeRecordPayload`: object pass-through or legacy string via `parseRecordOrYaml` before canonical YAML write · [IMPL-TIED_TOOL_INPUT_NORMALIZATION](../implementation-decisions/IMPL-TIED_TOOL_INPUT_NORMALIZATION.yaml) |
| **CLI hindrance diagnostic** | cli error json, transport diagnostic | `DIAGNOSTIC: TIED_CLI_HINDRANCE` stderr JSON from `tied-mcp-stdio-client.cjs`; adjunct to ERROR lines; exit codes unchanged · [REQ-TIED_TOOL_INPUT_COMPATIBILITY](../requirements/REQ-TIED_TOOL_INPUT_COMPATIBILITY.yaml) |
| **activation collect** | gate JSON assembly, hand-built activation | `tied_checklist_activation_collect` — read-only assembly of `{ receipt, artifacts, expected }` from phase artifact dirs |
| **TIED base path** | repo root, workspace | Absolute path to **`tied-project/`**; `tied_config_get_base_path` confirms writable project root |
| **config report** | config dump, env print | Read-only **`tied-config-report.v1`** from **`tied-config-report-cli.mjs`**, **`tied-config-report.sh`**, or MCP **`tied_config_report`** (**[REQ-TIED_CONFIG_REPORT](../requirements/REQ-TIED_CONFIG_REPORT.yaml)**); default redacts **`JEV_API_KEY`**; complements **`tied_config_get_base_path`** |
| **server_info** | server snapshot, MCP preflight | Read-only MCP **`server_info`** — contract v1 under **`mcp-server/contracts/server_info/`**; **`structuredContent`** plus JSON text; identity, compatibility, redacted configuration, runtime, health · **[REQ-MCP_SERVER_INFO](../requirements/REQ-MCP_SERVER_INFO.yaml)** |
| **linked MCP consumption** | store dist client, TIED_STORE_ROOT MCP | Linked client **`mcp.json`** runs store **`mcp-server/dist/index.js`** with **`TIED_STORE_ROOT`** and client **`TIED_CLIENT_*`** paths; adapter behavior is store-owned · **dist freshness gap** when stdio MCP lags **`npm run build`** · **`tied_linked_mcp_capability_probe`** + **`server_info.extensions["tied.adversarial-inquiry"]`** (`mode_b_test_classifiers`, `dist_fingerprint`) · **[REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION](../working/REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION/PLAN.md)** |
| **tool_contract_version** | MCP tool surface semver | Application semver for the whole TIED YAML MCP tool surface (distinct from **`server_info`** response **`schema_version`**) |
| **client project path env** | `TIED_BASE_PATH` (legacy name) | Canonical env **`TIED_CLIENT_PROJECT_PATH`** (recorded choice; implementation pending) — absolute **`tied-project/`** |
| **client bundle path env** | `TIED_METHODOLOGY_BUNDLE_PATH` (legacy name) | Canonical env **`TIED_CLIENT_BUNDLE_PATH`** (recorded choice; implementation pending) — absolute **`tied-bundle/`** or pinned methodology corpus |
| **client project root** | repo root (alone), workspace | Directory containing **`tied-project/`** (or legacy **`tied/`**); parent of **TIED base path**; anchor for `tied_token_rename` `extra_globs` / `extra_extensions` |
| **default TIED rename scope** | yaml rename | Built-in `tied_token_rename` targets: project YAML indexes, detail files, pseudo-code sidecars, detail filename renames |
| **extra substitution targets** | extra files, glob rename | Client-repo files outside default TIED rename scope; selected via `extra_globs` and `extra_extensions` on `tied_token_rename` |
| **project YAML write** | any yaml under tied | MCP writes **only** project indexes/detail dirs; never `tied-bundle/` |
| **dual MCP seam** | two MCPs, dual server | Optional **external investigation MCP** beside **TIED YAML MCP** in one client — write authority stays on TIED only; define once in [`external-investigation-mcp.md`](external-investigation-mcp.md) |
| **TIED MCP write authority** | yaml write plane | Same as **project YAML write** at the seam: external investigation tools must not mutate `tied-project/` YAML |
| **project index write isolation** | merged write bleed, full-index materialization | Index mutations persist **only** keys touched in `tied-project/{requirements,architecture-decisions,implementation-decisions,semantic-tokens}.yaml`; never the merged methodology ∪ project map |
| **methodology index duplication** | index pollution, duplicated methodology row | Identical copy of an inherited methodology index row in a project index file; prune candidate; not an **override row** |
| **override row** | project override, intentional collision | Single project index row for a token that **differs** from methodology (by design); one key on disk |
| **merged view** | full yaml read | Methodology + project for read/validate; writes target project only |
| **index_read_mode** | merge mode, read model | `merged` when methodology root resolves; `project_only` when resolver root is null — surfaced on **`tied_config_get_base_path`** · [REQ-TIED_MCP_INDEX_READ_INTROSPECTION](../requirements/REQ-TIED_MCP_INDEX_READ_INTROSPECTION.yaml) |
| **methodology_root_source** | bundle provenance, resolver branch | Enum matching **`resolveMethodologyRootWithMetadata`** branch order (`env_bundle`, `store_sibling`, `store_root_env`, `legacy_linked_degraded`, …) · same REQ |
| **operator_note** | degraded read hint | Optional **`tied_config_get_base_path`** string when **`index_read_mode: project_only`** with actionable refresh/env guidance · same REQ |
| **consistency validation** | lint only | `tied_validate_consistency` — graph + schema, not just YAML syntax |
| **consistency report profile** | report_format alone | MCP `report_profile`: `agent_summary` (default) \| `full` \| `agent_summary_spill`; legacy `report_format` agent\|full aliases one release · [REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT](../requirements/REQ-TIED_VALIDATE_CONSISTENCY_AGENT_OUTPUT.yaml) |
| **report head** | ok first key | v2 agent payloads: `schema_version`, `report_profile`, `ok`, `index`, `index_token_summary`, `issue_counts` in JSON text order |
| **report tail** | rerun hint | v2 tail group: optional `full_report_path`, `full_report_sha256`, `generated_at`, `rerun` |
| **issue parity** | summary vs full | Profile payloads must match full `ConsistencyReport` on `ok` and issue row identity sets |
| **full report artifact** | spill file | Complete internal consistency JSON at `report_out_path` when `agent_summary_spill` |
| **MCP config preservation** | MCP config refresh, MCP config merge | `tied-install.sh` creates `.cursor/mcp.json` only when absent; an existing file remains byte-for-byte unchanged |
| **Claude MCP safe merge** | repo mcp overwrite | Repo-root `.mcp.json` create-if-absent or add `mcpServers.tied-yaml` only when missing; Cursor create-only policy unchanged · [REQ-TIED_CLAUDE_HARNESS](../requirements/REQ-TIED_CLAUDE_HARNESS.yaml); Windows smoke asserts owned by [REQ-TIED_CLAUDE_BOOTSTRAP_OPS](../requirements/REQ-TIED_CLAUDE_BOOTSTRAP_OPS.yaml) |
| **`TIED_MCP_HARNESS`** | harness env, client id suffix | Bootstrap-generated MCP env dimension `cursor` \| `claude` for usage metrics cohorts · [REQ-TIED_CLAUDE_HARNESS](../requirements/REQ-TIED_CLAUDE_HARNESS.yaml) |
| **essence_pseudocode sidecar** | inline yaml pseudocode | Prefer `IMPL-*-pseudocode.md` or `impl_detail_set_essence_pseudocode` |
| **essence pseudocode source resolution** | validate path input, read sidecar for validate | Read-only choice among inline `pseudocode`, path under **TIED base path**, or **default sidecar resolution** before Layer B `pseudocode_validate` · working [PLAN](../working/REQ-PSEUDOCODE_VALIDATE_PATH_INPUT/PLAN.md) |
| **default sidecar resolution** | token-only validate, auto sidecar | Token-only `pseudocode_validate` loads `implementation-decisions/{TOKEN}-pseudocode.md` when `{TOKEN}` matches `IMPL-*` · same plan |
| **`pseudocode_path`** (MCP alias) | pseudocode validate path | Ergonomic alias for **`essence_pseudocode_path`** on **`pseudocode_validate`** only; canonical name remains **`essence_pseudocode_path`** · same plan |
| **TIED methodology repository** | TIED repo, source repo | Git checkout that ships `mcp-server/`, `tied-install.sh`, `tools/bundled-tied-yaml-skill/`; distinct from **client project root** |
| **bundled skill** | .cursor skill source | Git-tracked canonical: `tools/bundled-tied-yaml-skill/`; installed to client `.cursor/skills/tied-yaml/` |
| **yaml_semantic_compare** | YAML equality check (alone) | `scripts/yaml_semantic_compare.rb` — semantic value compare for post-sort validation and directory diffs; see [`tied-methodology.md`](tied-methodology.md) |
| **compare_yaml_dirs** | recursive yaml directory diff | `scripts/compare_yaml_dirs.rb` — pairs YAML by relative path across two dirs; see [`tied-methodology.md`](tied-methodology.md) |
| **YAML canonicalization** (rename) | independent rename serialization | `tied_token_rename` delegates substituted YAML to the shared `tied-yaml-canonical-v1` profile and preserves original files on parse or serialization failure |
| **format metadata** | serializer details | Successful rename and other YAML writes return the stable `yaml_format` object for the active profile, including `recursive_key_order`, `string_list_rule`, and `record_list_rule` |
| **scalar-style resolution** | quote configuration, YAML style | Shared repository-over-global policy used by MCP writers, `tied-cli.sh`, and `yaml_tool.sh` |
| **repository YAML style** | local style config | `tied-project/config.yaml` at the parent of `TIED_BASE_PATH`; `scalar_style` is `unwrapped` or `wrapped`; `tied-install.sh` seeds the file at project root when absent (starter from `tied-bundle/templates/config.yaml`) |
| **wrapped** | quoted scalars | Double-quote string scalars only; preserve boolean, number, and null types |
| **unwrapped** | plain scalars | Default plain-when-safe string emission; preserve typed scalar values |
| **client YAML styling** | post-write formatting, YAML prettify | Presentation-only stage after baseline canonical formatting; optional `client_formatter` hook in `tied-project/config.yaml` |
| **styling_status** | format state, style configured flag | `configured` when `client_formatter` runs; `not_configured` when baseline canonical alone is effective |
| **client_formatter** | yaml hook, external formatter | Optional repository hook in `tied-project/config.yaml`; must preserve semantics and stay within project-owned `./tied/` |
| **vocabulary explorer** | term browser, glossary explorer | Read-only analysis + offline HTML viewer; not domain glossary authoring ([PROC-VOCABULARY_INDEX]) · [REQ-VOCABULARY_EXPLORER](../requirements/REQ-VOCABULARY_EXPLORER.yaml) |
| **significant term** | important term, keyword | Identifier or TIED token included after policy filters · [REQ-VOCABULARY_ANALYSIS](../requirements/REQ-VOCABULARY_ANALYSIS.yaml) |
| **normalized vocabulary** | merged terms, term list | Merged, sorted, versioned in-memory model before HTML projection · [ARCH-VOCABULARY_DATA_CONTRACT](../architecture-decisions/ARCH-VOCABULARY_DATA_CONTRACT.yaml) |
| **offline HTML artifact** | static HTML export | Single self-contained `.html` generated view with explicit proof boundary · [ARCH-VOCABULARY_OFFLINE_VIEW](../architecture-decisions/ARCH-VOCABULARY_OFFLINE_VIEW.yaml) |
| **vocabulary-explorer.v1** | explorer schema v1 | Versioned envelope schema for explorer JSON and golden tests · [ARCH-VOCABULARY_DATA_CONTRACT](../architecture-decisions/ARCH-VOCABULARY_DATA_CONTRACT.yaml) |
| **methodology-only record** | methodology token | Token in `tied-bundle/` index absent from project index; `isMethodologyOnlyIndexToken` |
| **scoped walk** | file walk, directory scan | Reuse `.tiedanalysis.yaml` roots, `.tiedignore`, symlink policy from `scoped-analysis.ts` · [IMPL-VOCABULARY_ANALYSIS](../implementation-decisions/IMPL-VOCABULARY_ANALYSIS.yaml) |
| **AST identifier extraction** | language-server extraction, parse tree | TypeScript compiler API extraction for `.ts`/`.tsx`/`.js`/`.jsx`/`.mjs`; lexical fallback for other extensions · [REQ-VOCABULARY_ANALYSIS](../requirements/REQ-VOCABULARY_ANALYSIS.yaml) |
| **tied_vocabulary_explorer_run** | vocabulary MCP tool | Read-only MCP tool returning `vocabulary-explorer.v1` envelope and optional HTML · [REQ-VOCABULARY_EXPLORER](../requirements/REQ-VOCABULARY_EXPLORER.yaml) |

---

## Recorded sponsor choice: client path env names (2026-10-29)

**Status:** **Implemented** — bootstrap refresh writes canonical keys and strips legacy keys; runtime dual-read (canonical first, legacy fallback for process.env and unmigrated mcp.json).

| Role | Canonical env (chosen) | Legacy env (today) | Resolves to |
|------|------------------------|--------------------|-------------|
| Writable project traceability root | **`TIED_CLIENT_PROJECT_PATH`** | `TIED_BASE_PATH` | Absolute **`tied-project/`** |
| Read-only methodology corpus root | **`TIED_CLIENT_BUNDLE_PATH`** | `TIED_METHODOLOGY_BUNDLE_PATH` | Absolute **`tied-bundle/`** (or linked pin) |

**Rationale (sponsor):** Names **`CLIENT_*`** mark trees owned by the **implementation checkout**, without colliding with **`TIED_STORE_ROOT`** (methodology store git root) or the vague label “base path.”

**Rejected for this pair:** `TIED_STORE_PROJECT_PATH` / `TIED_STORE_BUNDLE_PATH` — “store” overload with **`TIED_STORE_ROOT`**.

**Implementation policy (when built):** Dual-read (canonical first, legacy fallback), **`tied-install`** MCP refresh writes canonical keys, deprecation window for legacy names; LEAP from [REQ-TIED_CLI_MCP_JSON_BASE_PATH](../requirements/REQ-TIED_CLI_MCP_JSON_BASE_PATH.yaml) and two-folder layout tokens as needed.

**Committed record:** [../working/TIED-CLIENT-PATH-ENV-NAMES/decision-record.md](../working/TIED-CLIENT-PATH-ENV-NAMES/decision-record.md)

---

## Naming bridge: environment and paths

| Concept | Doc label | Storage | Env / flag | Code |
|---------|-----------|---------|------------|------|
| TIED root | TIED base | `tied-project/` | **`TIED_CLIENT_PROJECT_PATH`** (chosen); **`TIED_BASE_PATH`** (legacy) | `getBasePath()` in `yaml-loader.ts` |
| Client methodology bundle | tied-bundle | `tied-bundle/` | **`TIED_CLIENT_BUNDLE_PATH`** (chosen); **`TIED_METHODOLOGY_BUNDLE_PATH`** (legacy) | `resolveBundledMethodologyPath()` in `yaml-loader.ts` |
| Client project root | client repo | parent of `tied-project/` | derived | `getClientProjectRoot()` in `yaml-loader.ts` |
| MCP server binary | dist index | `mcp-server/dist/index.js` | `TIED_MCP_BIN` | stdio MCP entry |
| Bundled skill (source) | bundled skill | `tools/bundled-tied-yaml-skill/` | — | copied to `.cursor/skills/tied-yaml/` |
| TIED source root | TIED methodology repo | — | `TIED_REPO_ROOT` (baked by `tied-install.sh` into installed tied-cli) | default for `TIED_MCP_BIN` |
| Client project root | client repo | — | derived in tied-cli (`REPO_ROOT`) | parent of project path env; `getClientProjectRoot()` for extra rename globs |
| IDE MCP config | mcp.json | `.cursor/mcp.json` | `env.TIED_CLIENT_PROJECT_PATH` (chosen) / `env.TIED_BASE_PATH` (legacy) | Cursor Settings → MCP |
| Methodology store root | TIED store | store git checkout | `TIED_STORE_ROOT` | Linked install; distinct from **client** path env pair |
| Bootstrap metrics configuration | new `.cursor/mcp.json` metrics fields | `tied-install.sh` | `TIED_MCP_COLLECT_METRICS=1`, `TIED_MCP_METRICS_CLIENT` | [IMPL-TIED_FILES](../implementation-decisions/IMPL-TIED_FILES.yaml) · [REQ-MCP_USAGE_METRICS](../requirements/REQ-MCP_USAGE_METRICS.yaml) |
| MCP stdio diagnostics | stderr DEBUG lines | — | `TIED_MCP_DIAGNOSTICS=1` (or `true` / `yes`) | When unset, `console.log` / `console.debug` / `console.info` in the MCP server process are no-ops (stdout stays JSON-RPC only). When set, same calls format to **stderr** only · [REQ-MCP_STDIO_CONSOLE_GUARD](../requirements/REQ-MCP_STDIO_CONSOLE_GUARD.yaml) |
| Configured project identity | env project ID | — | `TIED_MCP_PROJECT_ID` | `mcp-server/src/project-identity.ts`; shared by usage metrics + evidence-chain profile |
| Path-fallback identity | path-derived project ID | — | unset/invalid `TIED_MCP_PROJECT_ID` | SHA-256→16-hex of `path.resolve(TIED_BASE_PATH)`; not relocation-stable |
| Identity source | identity provenance | profile `identity_source` | — | `configured` or `path_fallback`; opaque hashed `project_id` in artifacts |
| MCP config preservation | preserve existing MCP config | `.cursor/mcp.json` | `tied-install.sh` initializes only when absent | [IMPL-TIED_FILES](../implementation-decisions/IMPL-TIED_FILES.yaml) |
| Large CLI args | args file | temp file | `TIED_CLI_ARGS_FILE` | `@/path/to/payload.json` |
| IMPL body from file | essence file | `IMPL-*-pseudocode.md` | `TIED_CLI_IMPL_ESSENCE_FILE` | `impl_detail_set_essence_pseudocode` |
| MCP usage metrics | metrics JSONL | `~/.cursor/logs/tied-mcp-metrics.jsonl` | `TIED_MCP_COLLECT_METRICS`, `TIED_MCP_METRICS_PATH`, `TIED_MCP_METRICS_CLIENT` | `usage-metrics.ts` `wrapToolHandler` |
| YAML canonicalization | canonical YAML profile | shared MCP writer path | `tied-yaml-canonical-v1` | [IMPL-TIED_YAML_CANONICALIZER](../implementation-decisions/IMPL-TIED_YAML_CANONICALIZER.yaml) |
| Scalar style | scalar_style / style_source | `tied-project/config.yaml`, `TIED_YAML_STYLE`, XDG fallback | repository > environment > XDG > unwrapped | [ARCH-TIED_YAML_STYLE_RESOLUTION](../architecture-decisions/ARCH-TIED_YAML_STYLE_RESOLUTION.yaml) |
| Format metadata | yaml_format | MCP write response | profile, scalar style, and configuration source | [REQ-TIED_YAML_STYLE_CONFIGURATION](../requirements/REQ-TIED_YAML_STYLE_CONFIGURATION.yaml) |

---

## MCP usage metrics (opt-in)

**Preferred terms:** **usage metrics**, **metrics JSONL**, **args_signature** (not telemetry export, not hook log).

| Env | When set | Notes |
|-----|----------|-------|
| `TIED_MCP_COLLECT_METRICS` | `1` or `true` locally | Default **off**; enables append-only JSONL per tool call |
| `TIED_MCP_METRICS_PATH` | optional | Default `~/.cursor/logs/tied-mcp-metrics.jsonl` |
| `TIED_MCP_METRICS_CLIENT` | optional | IDE default `cursor-mcp`; **tied-cli** preserves env, accepts `--client NAME`, auto-detects `/dev/test/{id}` from JSON `project_root`, else `tied-cli` when collection enabled |
| `TIED_MCP_PROJECT_ID` | optional | Relocation-stable pseudonymous identity when set; trim → SHA-256→16-hex hash. Unset, empty, or invalid → **path-fallback identity**. No silent re-key of historical path-hash records. Repo-local ID file deferred. |

Records contain a hashed `project_id`, not the raw base path or raw configured ID; error snippets redact absolute paths. Offline analysis validates record shape, reports syntax/schema errors separately, applies **bounded top-50** signature aggregation with **signature coverage** metadata (`bound`, `considered`, `emitted`, `omitted`, `status`), and deterministic tie ordering: [`scripts/analyze_tied_mcp_metrics.rb`](../../scripts/analyze_tied_mcp_metrics.rb) — see [`docs/conversation-analysis-tools.md`](../../docs/conversation-analysis-tools.md).

**Traceability:** [REQ-MCP_USAGE_METRICS](../requirements/REQ-MCP_USAGE_METRICS.yaml) · [ARCH-MCP_USAGE_METRICS](../architecture-decisions/ARCH-MCP_USAGE_METRICS.yaml) · [IMPL-MCP_USAGE_METRICS](../implementation-decisions/IMPL-MCP_USAGE_METRICS.yaml)

---

## MCP tool catalog (`yaml_*` and `tied_*`)

Exact tool names registered in `mcp-server/src/tools/index.ts`:

### Index operations

| Tool | Purpose |
|------|---------|
| `yaml_index_read` | Read one index row |
| `yaml_index_list_tokens` | List tokens in an index |
| `yaml_index_filter` | Filter index rows |
| `yaml_index_validate` | Validate index file |
| `yaml_index_insert` | Insert index row |
| `yaml_index_update` | Update index row |

### Detail operations

| Tool | Purpose |
|------|---------|
| `yaml_detail_read` | Read one detail file |
| `yaml_detail_read_many` | Batch read details |
| `yaml_detail_list` | List detail files for token type |
| `yaml_detail_create` | Create detail file |
| `yaml_detail_update` | Update detail file |
| `yaml_detail_delete` | Delete detail file |
| `yaml_detail_append_implementation_approach_details` | Append approach detail section |
| `impl_detail_set_essence_pseudocode` | Set `essence_pseudocode` (inline or path) |

### Traceability and tokens

| Tool | Purpose |
|------|---------|
| `get_decisions_for_requirement` | REQ → ARCH/IMPL |
| `get_requirements_for_decision` | ARCH/IMPL → REQ |
| `tied_token_create_with_detail` | Create token + detail + registry |
| `tied_token_rename` | Rename token across tree; optional `extra_globs` / `extra_extensions` from **client project root** |
| `tied_yaml_format` | Read-only description of the active canonical YAML profile and resolved scalar style |
| `tied_import_summary` | Import/summary helper |

### Validation and verification

| Tool | Purpose |
|------|---------|
| `tied_validate_consistency` | Full consistency check |
| `tied_verify` | Verification-gated status update |
| `tied_config_get_base_path` | Confirm effective `TIED_BASE_PATH` |
| `tied_checklist_gate_validate` | Fail-closed Tracker + CITDP + optional activation gate |
| `tied_checklist_activation_collect` | Read-only activation assembly from `working/{REQ}/adversarial-inquiry/phase-{phase}/` |
| `tied_adversarial_inquiry_run` | Read-only adversarial inquiry with optional phase persistence |

### Analysis and planning

| Tool | Purpose |
|------|---------|
| `tied_cycles` | Dependency cycle report; response includes `ok` where `ok === !has_cycles` |
| `tied_backlog` | Backlog view |
| `tied_scoped_analysis_run` | Scoped analysis pass |
| `tied_plumb_diff_impact_preview` | Diff impact preview |
| `requirement_list_state_guide` | REQ state guide |
| `citdp_record_write` | Write CITDP YAML record |

### Batch updates

| Tool | Purpose |
|------|---------|
| `yaml_updates_apply` | Apply batched YAML mutations (Wave 2: snapshot/rollback on failure — **atomic batch**) |

Feedback and LEAP proposal tools are documented in sibling glossaries ([`feedback-to-tied.md`](feedback-to-tied.md), [`leap-proposal-queue.md`](leap-proposal-queue.md)).

---

## Index file names (exact)

| Index key | File under `tied/` |
|-----------|-------------------|
| `requirements` | `requirements.yaml` |
| `architecture` | `architecture-decisions.yaml` |
| `implementation` | `implementation-decisions.yaml` |
| `semantic-tokens` | `semantic-tokens.yaml` |

---

## Pseudo-code block names

| Preferred term | UPPER_SNAKE block | Owning IMPL |
|----------------|-------------------|-------------|
| bounded signature aggregation | `ANALYZE_TIED_MCP_METRICS` | [IMPL-MCP_USAGE_METRICS](../implementation-decisions/IMPL-MCP_USAGE_METRICS.yaml) |
| scoped source file collection | `COLLECT_SCOPED_SOURCE_FILES` | [IMPL-VOCABULARY_ANALYSIS](../implementation-decisions/IMPL-VOCABULARY_ANALYSIS.yaml) |
| source term analysis | `ANALYZE_SOURCE_TERMS` | [IMPL-VOCABULARY_ANALYSIS](../implementation-decisions/IMPL-VOCABULARY_ANALYSIS.yaml) |
| v1 envelope projection | `PROJECT_VOCABULARY_EXPLORER_V1` | [IMPL-VOCABULARY_PROJECTION](../implementation-decisions/IMPL-VOCABULARY_PROJECTION.yaml) |
| offline HTML render | `RENDER_VOCABULARY_EXPLORER_HTML` | [IMPL-VOCABULARY_HTML_RENDERER](../implementation-decisions/IMPL-VOCABULARY_HTML_RENDERER.yaml) |
| MCP vocabulary explorer | `RUN_VOCABULARY_EXPLORER_MCP` | [IMPL-VOCABULARY_ANALYSIS](../implementation-decisions/IMPL-VOCABULARY_ANALYSIS.yaml) |

---

## Alphabetical index

| Term | Section |
|------|---------|
| activation collect | Preferred terms |
| ANALYZE_TIED_MCP_METRICS | Pseudo-code block names |
| args_signature | MCP usage metrics |
| bootstrap metrics configuration | Naming bridge |
| bounded signature aggregation | Pseudo-code block names |
| canonical YAML profile | Preferred terms |
| citdp_record_write | MCP catalog |
| client project root | Preferred terms |
| compare_yaml_dirs | Preferred terms |
| default TIED rename scope | Preferred terms |
| extra substitution targets | Preferred terms |
| format metadata | Preferred terms |
| getClientProjectRoot | Naming bridge |
| impl_detail_set_essence_pseudocode | MCP catalog |
| merged view | Preferred terms |
| MCP config preservation | Preferred terms |
| metrics JSONL | MCP usage metrics |
| signature coverage | Preferred terms |
| dual MCP seam | Preferred terms |
| TIED base path | Preferred terms |
| TIED MCP write authority | Preferred terms |
| client bundle path env | Preferred terms |
| client project path env | Preferred terms |
| TIED_CLIENT_BUNDLE_PATH | Recorded sponsor choice |
| TIED_CLIENT_PROJECT_PATH | Recorded sponsor choice |
| TIED methodology repository | Preferred terms |
| TIED_REPO_ROOT | Naming bridge |
| tied-cli | Preferred terms |
| TIED_MCP_BIN | Naming bridge |
| TIED_MCP_COLLECT_METRICS | MCP usage metrics |
| TIED_MCP_METRICS_CLIENT | MCP usage metrics |
| TIED_MCP_METRICS_PATH | MCP usage metrics |
| TIED YAML MCP | Preferred terms |
| tied_yaml_format | MCP catalog |
| tied_validate_consistency | MCP catalog |
| tied_verify | MCP catalog |
| usage metrics | MCP usage metrics |
| vocabulary explorer | Preferred terms |
| significant term | Preferred terms |
| normalized vocabulary | Preferred terms |
| offline HTML artifact | Preferred terms |
| vocabulary-explorer.v1 | Preferred terms |
| methodology-only record | Preferred terms |
| scoped walk | Preferred terms |
| AST identifier extraction | Preferred terms |
| tied_vocabulary_explorer_run | Preferred terms |
| COLLECT_SCOPED_SOURCE_FILES | Pseudo-code block names |
| ANALYZE_SOURCE_TERMS | Pseudo-code block names |
| PROJECT_VOCABULARY_EXPLORER_V1 | Pseudo-code block names |
| RENDER_VOCABULARY_EXPLORER_HTML | Pseudo-code block names |
| RUN_VOCABULARY_EXPLORER_MCP | Pseudo-code block names |
| yaml_detail_update | MCP catalog |
| yaml_index_insert | MCP catalog |
| yaml_semantic_compare | Preferred terms |
| YAML canonicalization | Preferred terms |
