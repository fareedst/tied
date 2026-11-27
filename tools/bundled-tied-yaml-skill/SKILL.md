---
name: tied-yaml
description: Read and write TIED REQ/ARCH/IMPL YAML records via the tied-yaml CLI. Use when working with requirements.yaml, architecture-decisions.yaml, implementation-decisions.yaml, semantic-tokens.yaml, detail files under tied-project/, or any task involving REQ-*, ARCH-*, IMPL-* tokens, traceability, or TIED validation. This is the exclusive interface for TIED YAML mutations.
---
# TIED YAML Skill

In TIED-**client** checkouts, this skill is installed to **`.cursor/skills/tied-yaml/`** (via `tied-install.sh`). The path **`tools/bundled-tied-yaml-skill/`** exists only in the TIED **source** tree; do not look for it at the project root in client projects. **AGENTS.md** §1 describes the same `tied-cli` / `TIED_MCP_BIN` discovery path.

All reads and writes to REQ, ARCH, and IMPL **YAML** records (indexes, `IMPL-*.yaml` detail files, and other structured TIED YAML) **must** go through the `tied-yaml` tooling. Direct file edits (`Write`, `StrReplace`, `sed`, etc.) on those paths produce invalid output (unquoted colons, broken indentation, duplicate keys). The tied-yaml server emits safe, schema-conformant YAML every time. **Exception:** the plain-text **pseudo-code sidecar** `tied-project/implementation-decisions/IMPL-*-pseudocode.md` may be edited **directly** in the editor when that is most efficient, then run **`tied_validate_consistency`**; or use **`impl_detail_set_essence_pseudocode`** with an inline string, `essence_pseudocode_path`, or **`tied-cli.sh`** with `TIED_CLI_IMPL_ESSENCE_FILE` / `TIED_CLI_IMPL_ESSENCE_STDIN` (see the `tied-cli.sh` header). Do not re-encode the sidecar as JSON when a direct edit or file path is simpler. **Preference:** for non-trivial or growing IMPLs, the **sidecar** is the primary artifact (diffable, avoids YAML body pitfalls); a **canonical** hand-authored body template lives at `templates/impl-essence-pseudocode-template.md` (methodology repo) — see `tied-bundle/docs/pseudocode-writing-and-validation.md` and `tied-bundle/docs/pseudocode-format-and-practices.md`.

## Session bootstrap seam (before any YAML write)

Every session that mutates project REQ/ARCH/IMPL YAML must **`tied_config_get_base_path`** (IDE MCP or **`tied-cli.sh`**) and confirm the path is the intended **`tied-project/`** directory—especially in multi-root workspaces where a stale **`TIED_BASE_PATH`** writes the wrong tree. See bounded recommendation §1 in [Traefik harness/platform × TIED](../../docs/comparisons/traefik-harness-platform-vs-tied-agent-management.md). On transport or validation failures, **`tied-cli.sh`** may print **`DIAGNOSTIC: TIED_CLI_HINDRANCE`** ([REQ-TIED_TOOL_INPUT_COMPATIBILITY](../../tied-project/requirements/REQ-TIED_TOOL_INPUT_COMPATIBILITY.yaml)).

## Prerequisites

- **Node >= 18** on `PATH`.
- **Built MCP server**: a **`dist/index.js`** from the TIED `mcp-server` package (build in your TIED repository clone: `npm install && npm run build --prefix mcp-server`).

### Cursor MCP vs `tied-cli.sh`

- **Registering `tied-yaml` in Cursor** (`.cursor/mcp.json` / **Settings → MCP**) is for **in-editor** tool calls. It is **optional** for shell use.
- **`tied-cli.sh`** talks to the **same** server over **stdio** (`node …/dist/index.js`), using env from **`mcpServers.tied-yaml`** only (`TIED_MCP_TOOL_PROFILE=core`). An empty MCP server list in the IDE does **not** mean `tied-cli.sh` cannot run — enable **`tied-yaml`** (and optionally **`tied-yaml-optin`** for infrequent tools) in **Cursor Settings → MCP** after install writes `.cursor/mcp.json`.
- **Default MCP binary**: After **`tied-install.sh`**, **`tied-cli.sh`** resolves **`mcp-server/dist/index.js`** from **`.cursor/mcp.json`** (and store **`.tied/store.yaml`** when applicable)—not from shell **`TIED_MCP_BIN`** / **`TIED_REPO_ROOT`**. Run **`./tied-install.sh --refresh`** after moving checkouts.
- **Shell alone is not enough:** use **`tied-cli.sh`** under **`.cursor/skills/tied-yaml/scripts/`** (or the bundled copy under **`tools/bundled-tied-yaml-skill/scripts/`** in the store repo).

### On-disk runtime configuration

Global paths (**`tied-project/`**, store root, **`mcp-server/dist/index.js`**) come from install-managed **`.cursor/mcp.json`** / **`.mcp.json`** (`tied-yaml` entry: `args[0]` + `env.TIED_CLIENT_*`) and, at the methodology store, **`.tied/store.yaml`** plus gitignored **`.tied/store.local.yaml`** (written by **`tied-install` / `--refresh`**). **`tied-cli.sh`** ignores shell **`TIED_MCP_BIN`**, **`TIED_REPO_ROOT`**, and **`TIED_STORE_ROOT`**. **`tied_config_get_base_path`** also returns disk-resolved **`store_root`**, **`mcp_dist_path`**, and **`config_sources`** when the store bootstrap resolver is available (**SC-RDC-MCP-INTROSPECTION**); use **`env_TIED_STORE_ROOT`** for raw stdio env echo only. For a full operator catalog (toggles, provenance, ignored shell, secrets redaction), use **`node tools/bootstrap/tied-config-report-cli.mjs`**, **`tied-config-report.sh`**, or MCP **`tied_config_report`** (**[REQ-TIED_CONFIG_REPORT]**).

```bash
cd /path/to/client-repo
.cursor/skills/tied-yaml/scripts/tied-cli.sh yaml_index_list_tokens '{"index":"requirements"}'
```

- **Client corpus** — **`TIED_CLIENT_PROJECT_PATH`** in mcp.json; missing config fails closed with **`DIAGNOSTIC: TIED_CLI_MCP_BASE_PATH`** ([REQ-TIED_CLI_MCP_JSON_BASE_PATH](../../tied-project/requirements/REQ-TIED_CLI_MCP_JSON_BASE_PATH.yaml)).
- **`TIED_METHOD_ROOT`** — methodology bundle (**`tied-bundle/`**); from mcp **`TIED_CLIENT_BUNDLE_PATH`** when linked, else `<client_repo>/tied-bundle`.
- **`TIED_MCP_COLLECT_METRICS`** — set to `1` or `true` to append local usage metrics JSONL (default **off**). Works for **`tied-cli.sh`** and IDE MCP when the server inherits the same env.
- **`TIED_MCP_METRICS_PATH`** — optional override; default `~/.cursor/logs/tied-mcp-metrics.jsonl`.
- Analyze with **`scripts/analyze_tied_mcp_metrics.rb`** in the TIED repo (see `docs/conversation-analysis-tools.md`). Traceability: [REQ-MCP_USAGE_METRICS], [IMPL-MCP_USAGE_METRICS].

### Set vs ordered list keys (generation)

Before writing generated YAML, sort **set-like** string lists (`cross_references`, traceability token lists, etc.) lexically. Name **workflow sequences** with ordered-list keys (`_seq_*`, `*_seq`, `*_order`, `steps`, `tdd_sequence`, …) so `tied-yaml-canonical-v1` preserves list order. See `tied-bundle/docs/detail-files-schema.md` § Set vs ordered list keys and `yaml_format.ordered_list_key_pattern` from `tied_yaml_format`.

### Repository YAML scalar style

Put `scalar_style: unwrapped` or `scalar_style: wrapped` in `tied-project/config.yaml` at the client project root (the parent of `TIED_BASE_PATH`). Resolution precedence is:

1. repository `tied-project/config.yaml`;
2. global `TIED_YAML_STYLE`;
3. `$XDG_CONFIG_HOME/tied/yaml-format.yaml`;
4. `unwrapped` default.

Repository configuration is authoritative. `wrapped` means double-quoted string scalars only; booleans, numbers, and null remain typed YAML scalars. Invalid explicit configuration fails rather than falling back. `yaml_tool.sh`, `tied-cli.sh`, and MCP writers use the same resolved policy; `tied_yaml_format` and successful writes expose `scalar_style` and `style_source` in `yaml_format`. Use `scripts/yaml_tool.sh --check <file>` for a read-only canonical-style gate.

### Optional client_formatter hook

Repository `tied-project/config.yaml` may declare an optional presentation hook:

```yaml
scalar_style: unwrapped          # optional when file exists; defaults unwrapped if client_formatter present
client_formatter:
  command: "scripts/my_formatter.rb"
  args: ["--in-place"]           # optional string list
  version: "team-formatter-1.0"  # optional evidence string
```

When `client_formatter` is absent, record `styling_status: not_configured` and keep baseline canonical formatting. When present, run the hook explicitly via MCP `tied_client_yaml_styling_apply` or checklist `sub-client-yaml-styling` after baseline canonical bytes exist. MCP writers do **not** auto-invoke the hook. The hook runs with `shell: false` from the client project root on one guarded project-owned `./tied-project/` path; `tied-bundle/**` is rejected. Acceptance requires post-hook YAML parse, `scripts/yaml_semantic_compare.rb` equivalence against the pre-hook snapshot, and a byte-identical second pass.

### Do not substitute Python for TIED validation

Do **not** replace `tied-cli.sh` tools (especially **`tied_validate_consistency`**) with ad-hoc **`python3` + PyYAML** parsing when the goal is TIED consistency — that skips schema and graph checks. If neither Node nor a built server is available, follow **`tied-bundle/docs/using-tied-without-mcp.md`** for the documented manual project-YAML workflow instead of inventing a parser script.

## The CLI wrapper

All operations use the wrapper script at `.cursor/skills/tied-yaml/scripts/tied-cli.sh`. It speaks MCP JSON-RPC over stdio to the same binary Cursor uses when the **`tied-yaml`** MCP server is enabled.

```bash
.cursor/skills/tied-yaml/scripts/tied-cli.sh <tool_name> '<args_json>'
```

**Args from file (no nested shell escaping):** if the second argument starts with `@`, the rest is a path to a UTF-8 JSON file used as the tool arguments object (e.g. `tied-cli.sh tied_token_create_with_detail @/tmp/payload.json`).

**Large payloads:** any arguments other than exactly `{}` are written to a **temp file** and passed to the MCP stdio client as **`TIED_CLI_ARGS_FILE`** (not `TIED_CLI_ARGS_JSON`), so **`tied_token_create_with_detail`** and other tools are not limited by **`execve` environment size** (often ~128KB–2MB per process). The client builds the JSON-RPC `tools/call` line with **`JSON.stringify`**. Prefer **`@file`** for rich REQ/ARCH/IMPL creates.

## Routing mandate

| Rule | Action |
|------|--------|
| **DO** | Use `tied-cli.sh` for every read and write of TIED **YAML** and structured TIED data (the paths the MCP server manages). |
| **DO** | For IMPL pseudo-code **body** only, you may edit `tied-project/implementation-decisions/IMPL-*-pseudocode.md` directly, or set it via `impl_detail_set_essence_pseudocode` / `tied-cli` file or stdin; then `tied_validate_consistency`. |
| **DO NOT** | Use `Write`, `StrReplace`, `apply_patch`, or shell `sed`/`awk` on TIED **YAML** or index files under **`tied-project/`** (see **CITDP** and **exception** below). The pseudo-code sidecar `.md` is plain UTF-8, not YAML—MCP/CLI is still available but not mandatory for the body. |
| **DO NOT** | Use ad-hoc Python YAML parsing instead of **`tied-cli.sh`** / **`tied_validate_consistency`** for TIED consistency checks. |
| **NEVER** | Edit files under `tied-bundle/` -- that tree is read-only. |
| **Exception** | If no tool supports the operation, document the gap (one line), direct-edit the minimal file, then validate. |
| **CITDP** | For `tied-project/citdp/CITDP-*.yaml` records, use MCP tool **`citdp_record_write`** when available; otherwise document the one-line gap, write the minimal CITDP file, then run **`lint_yaml`** per the checklist. |

## Quick start

**List all requirement tokens:**

```bash
.cursor/skills/tied-yaml/scripts/tied-cli.sh yaml_index_list_tokens '{"index":"requirements"}'
```

**Read a single index record:**

```bash
.cursor/skills/tied-yaml/scripts/tied-cli.sh yaml_index_read '{"index":"requirements","token":"REQ-TIED_SETUP"}'
```

**Read a detail file:**

```bash
.cursor/skills/tied-yaml/scripts/tied-cli.sh yaml_detail_read '{"token":"REQ-TIED_SETUP"}'
```

**Create a new token (index + detail in one step):**

```bash
.cursor/skills/tied-yaml/scripts/tied-cli.sh tied_token_create_with_detail '{
  "token": "REQ-MY_FEATURE",
  "index_record": "{\"name\":\"My Feature\",\"category\":\"Functional\",\"priority\":\"P1\",\"status\":\"Planned\"}",
  "detail_record": "{\"name\":\"My Feature\",\"category\":\"Functional\",\"priority\":\"P1\",\"status\":\"Planned\",\"description\":\"What this feature does\",\"rationale\":{\"why\":\"Why it is needed\"},\"satisfaction_criteria\":[{\"criterion\":\"Measurable outcome\"}]}"
}'
```

**Validate consistency:**

```bash
.cursor/skills/tied-yaml/scripts/tied-cli.sh tied_validate_consistency '{}'
```

## Core operations

### Reading

| Goal | Tool | Key args |
|------|------|----------|
| Read entire index or one record | `yaml_index_read` | `index` (required), `token` (optional). **Index rows do not include `essence_pseudocode`;** use `yaml_detail_read` / `yaml_detail_read_many` for IMPL bodies and pseudo-code. |
| List all tokens | `yaml_index_list_tokens` | `index`; optional `type` for semantic-tokens |
| Filter by field value | `yaml_index_filter` | `index`, `field`, `value` |
| Read one detail file | `yaml_detail_read` | `token`. For IMPL, `essence_pseudocode` is merged from `tied-project/implementation-decisions/IMPL-*-pseudocode.md` when that file exists. |
| Read many details at once | `yaml_detail_read_many` | `tokens` array or `type` (`requirement`, `architecture`, `implementation`) |
| List tokens that have detail files | `yaml_detail_list` | `type` |

Index names: `requirements`, `architecture`, `implementation`, `semantic-tokens`.

### Writing

| Goal | Tool | Key args |
|------|------|----------|
| Insert new index row | `yaml_index_insert` | `index`, `token`, `record` (native JSON **object** recommended; JSON/YAML string still supported) |
| Merge fields into index row | `yaml_index_update` | `index`, `token`, `updates` (object recommended; string compatible) |
| Create detail file | `yaml_detail_create` | `token`, `record` (object recommended); `sync_index` (default true) |
| Merge fields into detail | `yaml_detail_update` | `token`, `updates` (object recommended) |
| Append bullets to `implementation_approach.details` | `yaml_detail_append_implementation_approach_details` | `token`, `details_lines` (array of strings)—appends without dropping existing lines |
| Delete detail file | `yaml_detail_delete` | `token`; `sync_index` (default true) |
| Create token + index + detail | `tied_token_create_with_detail` | `token`, `index_record`, `detail_record` (objects recommended; strings compatible) |
| Rename a token everywhere | `tied_token_rename` | `old_token`, `new_token`; optional `dry_run`, `include_markdown`, `extra_globs`, `extra_extensions` |

The `record`, `updates`, `index_record`, and `detail_record` parameters accept a **native JSON object** (recommended for IDE MCP and `@path` args files) or a **JSON/YAML string** (legacy `tied-cli` quoting). On **`tied-cli`** transport/validation failures, stderr may include **`DIAGNOSTIC: TIED_CLI_HINDRANCE`** JSON (adjunct to **`ERROR:`** lines; exit codes unchanged).

**Nested `updates`:** Current **mcp-server** deep-merges one level for `metadata`, `traceability`, `related_requirements`, `related_decisions`, `rationale`, and `implementation_approach` (partial `metadata` keeps `metadata.created`; when `metadata.last_updated` / `metadata.last_validated` are objects on both sides, sub-keys merge one level). Arrays such as `cross_references` still replace wholesale—send the full array when updating.

**`implementation_approach.details`:** Under `yaml_detail_update` / `yaml_index_update`, `implementation_approach` is merged one level, so the **`details` array is replaced in full** whenever your `updates` include `implementation_approach.details`. To add lines without re-sending the whole list, use **`yaml_detail_append_implementation_approach_details`**. If you use `yaml_detail_update`, send the **complete** `details` list (same rule as `cross_references`). Keep **index** and **detail** `implementation_approach` in sync when your project duplicates that block on both.

Re-read after critical writes; on older server builds, merge client-side per `docs/yaml-update-mcp-runbook.md` §2.1. For IMPL-only pseudo-code edits, prefer **`impl_detail_set_essence_pseudocode`** (writes the **`IMPL-*-pseudocode.md` sidecar**, not inline YAML) or open-edit that `.md` and validate. For several writes in one process, use **`yaml_updates_apply`** (`dry_run: true` first to preview). **`yaml_detail_read`** for IMPL-* may show `essence_pseudocode: null` only when the field is absent; use detail reads, not index reads, for pseudo-code text.

### Traceability

| Goal | Tool | Key args |
|------|------|----------|
| REQ -> ARCH/IMPL decisions | `get_decisions_for_requirement` | `requirement_token` |
| ARCH/IMPL -> REQs | `get_requirements_for_decision` | `decision_token` |

### Validation

| Goal | Tool | Key args |
|------|------|----------|
| YAML syntax check | `yaml_index_validate` | (none) |
| Full consistency check | `tied_validate_consistency` | optional: `include_detail_files`, `include_pseudocode`, `require_detail_record`, `report_profile` (default `agent_summary`; `full` for legacy inventory; `agent_summary_spill` + `report_out_path` for disk spill) |
| Detect dependency cycles | `tied_cycles` | optional `graph`: `requirements` or `implementation` |

### Planning and analysis

| Goal | Tool | Key args |
|------|------|----------|
| Backlog views | `tied_backlog` | `view`: `order`, `quick-wins`, `blockers`, or `critical` |
| Scoped analysis | `tied_scoped_analysis_run` | `mode`: `walk_summary`, `token_scan`, `gap_report`, `impact_preview`, `traceability_gap_report` |
| Git diff impact | `tied_plumb_diff_impact_preview` | optional `selection`: `staged`, `unstaged`, or `both` |
| Evidence chain profile | `evidence_chain_profile_generate` | `profile_depth` (`integrated` \| `human_research`); optional `project_root`, `tied_base_path`, `scope`, `change_context`, `output_path`. Read-only. See `tied-bundle/docs/evidence-chain-profile.md`. |

```bash
TIED_BASE_PATH=/absolute/client/tied \
  .cursor/skills/tied-yaml/scripts/tied-cli.sh \
  evidence_chain_profile_generate @profile-args.json > working/evidence-chain/profile.json
```

### Status from test results

**Do not** call `tied_verify` with only `{ "update": true }` (or passed tokens alone) **without** `checklist_gate` — the tool fails closed with `missing_checklist_gate`. Before status mutation, follow checklist sub-procedure **`sub-checklist-gate-before-verify-update`** ([REQ-TIED_VERIFICATION_GATED]): run `tied_checklist_gate_validate` with `receipt_persistence`, then pass **`checklist_gate`** using the **unwrapped inner CITDP body** (not the YAML wrapper key alone).

```bash
.cursor/skills/tied-yaml/scripts/tied-cli.sh tied_verify '{
  "passed_requirement_tokens": ["REQ-MY_FEATURE"],
  "passed_impl_tokens": ["IMPL-MY_FEATURE"],
  "update": true,
  "checklist_gate": {
    "phase": "verification",
    "allowed": true,
    "tracker_path": "tied-project/working/REQ-MY_FEATURE/checklist-tracker.yaml",
    "citdp": { "record_identity": { "change_request_id": "REQ-MY_FEATURE" } }
  }
}'
```

Replace the `citdp` object with the **inner body** loaded from your `CITDP-REQ-*.yaml` file (value under the top-level `CITDP-…` key). This sets matching REQ status to `Implemented` and IMPL status to `Active` when verify-gated mode applies. Use optional `set_unpassed_reqs_to_planned` / `set_unpassed_impl_to_planned` to demote others.

## Validation loop

After any write operation:

1. Run `tied_validate_consistency` and inspect the output.
2. Fix any reported issues using the appropriate write tool.
3. Repeat until validation passes.
4. Only then mark the TIED work complete.

```bash
.cursor/skills/tied-yaml/scripts/tied-cli.sh tied_validate_consistency '{}'
```

## Working with `semantic-tokens.yaml`

The token registry is an index like the others. Keep it in sync when you add or rename tokens:

```bash
# Read the registry
.cursor/skills/tied-yaml/scripts/tied-cli.sh yaml_index_read '{"index":"semantic-tokens","token":"REQ-MY_FEATURE"}'

# Insert a new token entry
.cursor/skills/tied-yaml/scripts/tied-cli.sh yaml_index_insert '{
  "index": "semantic-tokens",
  "token": "REQ-MY_FEATURE",
  "record": "{\"type\":\"REQ\",\"name\":\"My Feature\",\"status\":\"Active\",\"description\":\"Short description\",\"cross_references\":[\"ARCH-MY_FEATURE\"],\"source_index\":\"requirements.yaml\"}"
}'
```

## Error handling

| Symptom | Fix |
|---------|-----|
| "MCP server not built" | Build in the TIED repo (`npm run build --prefix mcp-server`) and/or set **`TIED_MCP_BIN`** to that **`dist/index.js`** |
| IDE shows no MCP servers | Normal for some environments; **`tied-cli.sh`** still works via **`TIED_MCP_BIN`** + Node — see Prerequisites |
| "No response from tool" | Check tool name spelling; verify `args_json` is valid JSON |
| Invalid JSON in `record`/`updates` | Fix quoting -- inner values must be a JSON string, e.g. `"{\"key\":\"val\"}"` |
| "Methodology" / "read-only" error | You are targeting `tied-bundle/` -- only project YAML is writable |
| Validation fails after write | Fix via the appropriate MCP write tool; do not direct-edit |

## TIED data layout

```
tied/
  requirements.yaml                 # REQ index
  architecture-decisions.yaml       # ARCH index
  implementation-decisions.yaml     # IMPL index
  semantic-tokens.yaml              # token registry
  requirements/REQ-*.yaml           # REQ detail files
  architecture-decisions/ARCH-*.yaml # ARCH detail files
  implementation-decisions/IMPL-*.yaml # IMPL detail files
  methodology/                      # READ-ONLY (inherited from TIED)
  docs/detail-files-schema.md       # schema for detail YAML files
```

## Checklist gate operator path

When running **pre_implementation**, **verification**, or **close_out** checklist gates, prefer **path-based** composition — not shell pipes or repo-root `node -e` YAML builders.

### Forbidden anti-pattern

Do **not** run `node -e "… require('yaml') …"` at the repo root and pipe stdout into:

```bash
.cursor/skills/tied-yaml/scripts/tied-cli.sh tied_checklist_gate_validate
```

Root `node -e` has no `yaml` package; failed or empty stdin yields JSON-RPC **-32602** (`phase` enum + missing `citdp` record). That failure class is **operator procedure** (witness `fb-mw6d3pz5`), not [REQ-TIED_TOOL_INPUT_COMPATIBILITY] record coercion.

### Preferred — CLI `tied gate check`

From **git repo root** (`project_root`); paths relative to that root:

```bash
node mcp-server/packages/cli/dist/index.js gate check \
  --request-token REQ-EXAMPLE \
  --phase pre_implementation \
  --tracker tied-project/working/REQ-EXAMPLE/checklist-tracker.yaml \
  --citdp tied-project/working/REQ-EXAMPLE/CITDP-REQ-EXAMPLE.yaml \
  --project-root . \
  --persist-receipt \
  --run-id operator-gate-check
```

### Preferred — MCP `tied_gate_check`

Same fields: `request_token`, `phase`, `citdp_path`, `tracker_path`, `project_root`. The composition layer loads YAML from disk.

### Direct `tied_checklist_gate_validate` only when needed

That tool expects a full inline **`citdp` record** object (or coerced JSON string per compatibility rules), **not** a filesystem path. Use `tied_gate_check` / `tied gate check` when you have paths only.

Traceability: [REQ-TIED_CHECKLIST_GATE_OPERATOR_PATH](../../tied-project/requirements/REQ-TIED_CHECKLIST_GATE_OPERATOR_PATH.yaml) · compose [REQ-TIED_DAE_INCORPORATION](../../tied-project/requirements/REQ-TIED_DAE_INCORPORATION.yaml).

## Close-out recovery (Wave 5 completion pass)

When machine close-out looks green but Tracker dispositions, envelope, or reconcile lag, run recovery on the **same** `request_token` before YAML status updates or completion claims. Full handoff slug and checklist order: [close-out-wave5-completion-pass.md](../bundled-prompt-type-skills/prompt-shared/close-out-wave5-completion-pass.md).

1. **`tied_config_get_base_path`** — confirm writes target the intended `tied-project/`.
2. **`project_root`** — git repo root (parent of `tied-project/`), not `TIED_BASE_PATH` alone, for `tied_adherence_reconcile_run` and `run-close-out-gates.mjs`.
3. **Gate runner** (from repo root; paths relative to `project_root`):

```bash
node tools/bootstrap/templates/run-close-out-gates.mjs \
  --project-root "$REPO_ROOT" \
  --request-token REQ-EXAMPLE \
  --tracker-path tied-project/working/REQ-EXAMPLE/checklist-tracker.yaml \
  --citdp-path tied-project/working/REQ-EXAMPLE/CITDP-REQ-EXAMPLE.yaml \
  --phase close_out \
  --envelope-blocking \
  --sync-dispositions \
  --reconcile
```

4. **MCP parity** — `tied_gate_check` / `tied_checklist_gate_validate` with the same paths and `project_root`; `tied_adherence_reconcile_run` with `include_process_grade: true` when the checklist requires ledger correlation.
5. **Receipts** — persist `evidence/closeout-run-close-out-gates.json`; dual-write Tracker `execution_evidence` and `steps[].tracking` in one pass.
6. **Bootstrap deps** — ensure repo root artifacts the close-out tooling expects exist (e.g. root `VERSION` when envelope tooling requires it) before re-running gates.
7. **After recovery** — three completion signals per [completion-signals-handoff.md](../bundled-prompt-type-skills/prompt-shared/completion-signals-handoff.md); then `tied_validate_consistency` if project YAML changed.

Do not use ad-hoc gate MCP calls as a substitute for disposition sync when `sub-close-out-evidence-sync` is still pending.

## Additional resources

- **Central index (easiest YAML update paths):** in this repository, [tied-bundle/docs/tied-yaml-agent-index.md](../../tied-bundle/docs/tied-yaml-agent-index.md) links the skill, MCP runbook, checklist, schema, and payload guidance in one place.
- For the complete catalog of tools with full parameter schemas, see [reference.md](reference.md).
- For detail file field schemas, read `tied-bundle/docs/detail-files-schema.md`.
- For the TIED methodology and agent obligations, read `AGENTS.md` at the repo root.
