# @tied/agentstream (Phase 4 — TS-only)

[IMPL-TIED_UNIFIED_TOOLCHAIN] [ARCH-TIED_UNIFIED_TOOLCHAIN] [REQ-TIED_UNIFIED_TOOLCHAIN]

## Implementation coverage

| Surface | Status |
| --- | --- |
| **Dispatcher** | Shipped via `@tied/cli` **`tied agentstream`** (TypeScript entry only after Phase **4d**) |
| **TS pipeline** | Checklist run, live executor, dry-run, reconcile, previews — default (`TIED_AGENTSTREAM_IMPL=ts` or unset) |
| **Go legacy** | **Removed** — `TIED_AGENTSTREAM_IMPL=go` exits with reinstall hint; see [phase4d-go-oracle-freeze.json](../../../working/REQ-TIED_UNIFIED_TOOLCHAIN/phase4d-go-oracle-freeze.json) |
| **tiedpreflight** | `src/tiedpreflight.ts` |
| **Checklist resume from tracker (Wave 4 + LEAP unify)** | `@tied/checklist-resume` shared with MCP `tied_checklist_controller_resume_plan`; `src/checklist-resume-config.ts` + `apply-resume-from-tracker.ts`. Auto-apply when `tied-project/config.yaml` `checklist.resume_from_tracker: true` and `--checklist-tracker-yaml` is set; `false` blocks `--resume-from-tracker` (fail-closed). Key absent: CLI `--resume-from-tracker` only. |
| **DAE gate preflight (opt-in)** | `src/dae-gate-preflight.ts` — after static `tiedpreflight`, before first turn when `AGENTSTREAM_DAE_GATE_CHECK=1` or repo `tied-project/config.yaml` `dae.agentstream_gate_check: true`; spawns `tied gate check --phase pre_implementation` for batch `request_token` (`--checklist-var REQUEST=` or tracker `request_token`) |
| **Jev harness preflight (opt-in, W5)** | `src/jev-harness-preflight.ts` — after DAE gate preflight when `AGENTSTREAM_JEV_HARNESS=1` or `tied-project/config.yaml` `jev.agentstream_harness: true`; requires built `mcp-server/dist/jev/harness-tool-guard.js` under the **TIED store** (**missing-dist hard stop** / sponsor **2C**). Linked disposable clients: set **`TIED_MCP_BIN`** or **`TIED_REPO_ROOT`** to the store, or run the store-built CLI (package anchor). Bootstrap diagnostics and optional live smoke. Does **not** replace checklist gates or MCP YAML writes. |
| **Jev live tool gate (opt-in, W5 residual)** | `src/jev-harness-live-tool-gate.ts` + `executor-run.ts` — when harness is enabled, each blocking **`Shell`/`bash`** proposal parsed from agent **stream-json** is passed to `evaluateHarnessToolCall` (`mcp-server/dist/jev/harness-tool-guard.js`) **before** the turn continues; **`block`** terminates the subprocess (fail-closed without `JEV_API_KEY` per harness config). Composition fakes may emit `{ type: "agentstream_tool_proposal", tool, command }`. |
| **Golden fixtures** | `testdata/checklist/`, `testdata/live/`, frozen oracle outputs in `testdata/oracle/` |

## Preflight chain (compose, don't replace)

Agentstream runs **harness middleware** before live turns when operators opt in. None of these layers replace **`tied_checklist_gate_validate`**, project YAML write authority on the **TIED MCP** / **tied-cli** path, or sponsor **costly choice** on the consequence ladder.

| Layer | Opt-in | Role |
| --- | --- | --- |
| **Static tied-yaml preflight** (`tiedpreflight`) | `--tied-mcp-preflight` or **`AGENTSTREAM_TIED_MCP_PREFLIGHT=1`** (default **off**) | Validates `.cursor/mcp.json` layout and **`TIED_BASE_PATH`** before batch/live turns; skip via `--skip-tied-mcp-preflight`, **`AGENTSTREAM_SKIP_TIED_MCP_PREFLIGHT=1`**, or **`-y`**. Composes with session bootstrap **`tied_config_get_base_path`**—does not substitute for confirming the intended **`tied-project/`** tree before YAML mutation. |
| **DAE gate preflight** | **`AGENTSTREAM_DAE_GATE_CHECK=1`** or `dae.agentstream_gate_check: true` | Spawns **`tied gate check --phase pre_implementation`** for the batch `request_token`; checklist gate receipt authority stays on the platform-adjacent plane. |
| **Jev harness preflight + live tool gate** | **`AGENTSTREAM_JEV_HARNESS=1`** or `jev.agentstream_harness: true` | Fail-closed **`Shell`/`bash`** proposals via `evaluateHarnessToolCall`; **does not** waive checklist gates or MCP YAML writes. |

Cross-links: [agentstream vocab](../../../tied-project/vocab/agentstream.md), [Traefik harness/platform seam](../../../docs/comparisons/traefik-harness-platform-vs-tied-agent-management.md), [authority-boundary operator checklist](../../../tied-project/working/REQ-TIED_HARNESS_PLATFORM_SEAM/authority-boundary-operator-checklist.md).

## Environment

- **`TIED_AGENTSTREAM_IMPL`** — `ts` (default). Value **`go`** is rejected (Phase **4d**); emergency legacy Go: checkout commit in [phase4d-go-oracle-freeze.json](../../../working/REQ-TIED_UNIFIED_TOOLCHAIN/phase4d-go-oracle-freeze.json).
- **`AGENTSTREAM_TIED_MCP_PREFLIGHT=1`** — opt-in static **`tiedpreflight`** (same as `--tied-mcp-preflight`); default remains skip unless flag or env set. See **Preflight chain** above.
- **`AGENTSTREAM`** — optional path override for shell drivers (`scripts/run-feature-batch-agentstream.sh`, etc.).
- **`AGENTSTREAM_DAE_GATE_CHECK=1`** — opt-in DAE gate pre-turn (requires tied-yaml MCP preflight **not** skipped). Disable via unset env and `dae.agentstream_gate_check: false` (default). **`AGENTSTREAM_SKIP_TIED_MCP_PREFLIGHT=1`**, **`--skip-tied-mcp-preflight`**, or **`-y` / `--yes`** follow the same semantics as static `tiedpreflight` (including exit **2** misconfig bypass with `-y`).
- **`AGENTSTREAM_JEV_HARNESS=1`** — opt-in Jev harness bootstrap ([REQ-TIED_JEV_DECISION_COPROCESSOR](../../../tied-project/requirements/REQ-TIED_JEV_DECISION_COPROCESSOR.yaml)); also `jev.agentstream_harness: true` in `tied-project/config.yaml`. **Build prerequisite (S2/2C):** when the harness is enabled, agentstream **exits 1** (dry-run and live) unless store-root `mcp-server/dist/jev/harness-tool-guard.js` exists — run **`./build-workspace.sh`** from the TIED store that owns the CLI (not `cd mcp-server` inside a linked client). **`TRADITIONAL_FOUR_PHASE_JEV_HARNESS=1`** preserves harness env for four-phase trials; the default wrapper clears `AGENTSTREAM_JEV_HARNESS`. Set **`JEV_API_KEY`** for live `/v1/decide` smoke; without a key, **`bash`/`Shell`** tool guard paths fail-closed when the harness is enabled elsewhere. Live tool gate runs on **Cursor** (`runAgent`) and **Claude** (`collectClaudeStreamFromSpawn`) NDJSON streams. **`confirm`** decisions log-only locally; **`CI=true`** or **`AGENTSTREAM_JEV_HARNESS_CONFIRM_STRICT=1`** also aborts the turn on `confirm` (S3/G3).
- **`TIED_OPERATOR_EPOCH_MS`** — orchestrator wall-clock ms shared across WF trial subprocesses; agentstream prefixes operator **`DEBUG:`** / **`DIAGNOSTIC:`** lines with **`SSSS LEVEL:`** (zero-padded elapsed seconds). **`AGENTSTREAM_OPERATOR_ELAPSED=0`** restores legacy unprefixed lines. See [REQ-AGENTSTREAM_OPERATOR_STDERR_ELAPSED](../../../tied-project/requirements/REQ-AGENTSTREAM_OPERATOR_STDERR_ELAPSED.yaml) and `src/operator-stderr-line.ts`.

### Qualified argv (`TIED_AGENTSTREAM_IMPL=ts`)

| Mode | Required / allowed flags |
| --- | --- |
| Tracker preview | `-c` / `--lead-checklist-yaml`, `--checklist-tracker-preview PATH` |
| Checklist render preview | `-c`, `--preview-lead-checklist`; optional bounds, `--checklist-var`, `--lead-checklist-skip-sub` |
| Feature batch preview | `--preview-feature-spec-batch-yaml PATH`, optional `-o` |
| Pipeline dry-run | `-d`, `-w`, optional `-c`, `-b`, `-p`, `-o`, checklist bounds/vars, `--skip-tied-mcp-preflight` |
| Extended dry-run | `--prompts-file`, `--tdd-yaml`, `--verify-session`, `--non-compact-html`, `--instruction-contract-v1`, argv after `--` |
| Adherence reconcile | `adherence-reconcile` subcommand or standalone `--tracker` with reconcile flags. MCP `tied_adherence_reconcile_run` spawns this entry from the **TIED store** on linked clients (no per-repo `ADHERENCE_RECONCILE_BIN` when store dist is built). |
| Live checklist + tracker | `-c`, `--checklist-tracker-yaml`, tracker vars, optional `--adherence-ledger`, `--enforce-envelope` |
| Resume from Authoritative Tracker (Wave 4, [REQ-TIED_DURABLE_CHECKLIST_CONTROLLER](../../../tied-project/requirements/REQ-TIED_DURABLE_CHECKLIST_CONTROLLER.yaml)) | `--resume-from-tracker` with `--checklist-tracker-yaml` — derives `--first-turn` from pending step dispositions; fills `--session-id` from latest `state_history` when omitted |
| Harness profile (Phase 2) | `--harness cursor\|claude` selects **AgentDriver** profile; **`--agent-path`** remains Cursor executable override only (not a Claude adapter). Dry-run command rendering uses placeholder bin **`claude`** when `--harness claude` and `--agent-path` is unset. |
| Claude live driver ([REQ-TIED_CLAUDE_LIVE_DRIVER](../../../tied-project/requirements/REQ-TIED_CLAUDE_LIVE_DRIVER.yaml)) | Live `--harness claude` routes through **SELECT_LIVE_DRIVER** → **CLAUDE_AGENT_DRIVER** with frozen oracles under `fixtures/claude/`. **CI:** fixture-only unit/composition tests (no live Claude subprocess). **Operator live:** set `AGENTSTREAM_CLAUDE_LIVE_OK=1` after local `npm test` is green; optional manual smoke only. |

### Claude CLI pin (fixture contract)

| Field | Value |
| --- | --- |
| Pinned CLI | `2.1.273` (see `fixtures/claude/README.md`; captured 2026-09-24, sanitized NDJSON) |
| Oracle root | `fixtures/claude/` (`stream-assistant-basic.ndjson`, `stream-session-id.ndjson`, `stream-error-exit.ndjson`) |
| Proof boundary | No live Claude subprocess in CI |

### Dry-run vs live (`--harness claude`)

| Mode | Behavior |
| --- | --- |
| **Dry-run** (`-d` / `--dry-run`) | Renders shell argv with placeholder bin `claude`; no subprocess. |
| **Live (CI)** | Not run — tests use mocked `launch_fn` and frozen NDJSON only. |
| **Live (operator)** | Fixture-gated: unit + composition suites green locally, then `AGENTSTREAM_CLAUDE_LIVE_OK=1` for real Claude CLI subprocess. |

### Operator live smoke (not CI)

1. **Preflight:** `npm test` in this package (must be all green).
2. **Dry-run argv** from repo root (no subprocess):

```bash
cd /path/to/your-repo
TIED_AGENTSTREAM_IMPL=ts node mcp-server/packages/agentstream/dist/index.js \
  -d -w "$(pwd)" --harness claude --skip-tied-mcp-preflight \
  -- "Reply with exactly: smoke-ok"
```

3. **One-turn live** (human operator only; requires `claude` on PATH; Claude Code 2.x uses `--verbose` for stream-json — wired automatically when `--harness claude`). With `AGENTSTREAM_CLAUDE_LIVE_OK=1`, agentstream adds **`--dangerously-skip-permissions`** (Cursor `--trust`/`--force` parity for non-interactive `--print`), **`--add-dir`** for **`TIED_STORE_ROOT`**, and **`--strict-mcp-config` / `--mcp-config`** for the client `.cursor/mcp.json` or `.mcp.json` (aligned with `runClaudeCodeInteractiveSmoke`). Set **`AGENTSTREAM_CLAUDE_STRICT_MCP=0`** to omit strict-only; **`AGENTSTREAM_CLAUDE_KEEP_PERMISSIONS=1`** to omit skip-permissions.

**Cursor harness batch argv** ([REQ-WF_TRIAL_MODEL_EFFORT](../../../tied-project/requirements/REQ-WF_TRIAL_MODEL_EFFORT.yaml)): default **`--approve-mcps`** (opt-out **`AGENTSTREAM_CURSOR_KEEP_MCPS=1`**), **`--add-dir`** for linked store root, **`--model`** catalog slug with hyphen effort tier when **`--model-effort`** / **`MODEL_EFFORT`** set (preserves `thinking` / `-fast`; `composer-2.5*` unchanged). Opt-out rewrite: **`AGENTSTREAM_CURSOR_MODEL_BRACKET_EFFORT=0`**. Optional **`AGENTSTREAM_CURSOR_AUTO_REVIEW=1`** and **`AGENTSTREAM_CURSOR_STREAM_PARTIAL=1`**.

**Dual-harness WF-03 parity (CI dry):** `scripts/dual-harness-wf03-parity-smoke.sh --dry-run-only` asserts Claude argv MCP flags on the four-phase batch. Manual live wf-03: `HARNESS=claude AGENTSTREAM_CLAUDE_LIVE_OK=1` via `scripts/workflow-trial-agentstream.sh wf-03` at the same `MODEL_SLUG` as the Cursor gold cell; optional **`AGENTSTREAM_HARNESS_TRACE=1`** writes `tied-project/working/{REQ}/evidence/harness-turn-trace.jsonl`.

```bash
export AGENTSTREAM_CLAUDE_LIVE_OK=1
TIED_AGENTSTREAM_IMPL=ts node mcp-server/packages/agentstream/dist/index.js \
  -w "$(pwd)" --harness claude --skip-tied-mcp-preflight \
  -- "Reply with exactly: smoke-ok"
```

Receipt example: [`working/REQ-TIED_CLAUDE_DOC_REMAINDER/evidence/operator-live-claude-smoke-r5.md`](../../../working/REQ-TIED_CLAUDE_DOC_REMAINDER/evidence/operator-live-claude-smoke-r5.md).

Unqualified argv **exit with an error** (no Go forward).

## Tests

`npm test` in this package compares TS output to **frozen oracle fixtures** under `testdata/oracle/` (RISK-UNIFIED-007). Go is not required.
