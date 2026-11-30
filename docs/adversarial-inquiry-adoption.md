# Adversarial inquiry adoption

This guide applies to `[REQ-TIED_ADVERSARIAL_INQUIRY]`,
`[ARCH-TIED_ADVERSARIAL_INQUIRY]`, and
`[IMPL-TIED_ADVERSARIAL_INQUIRY]`.

Checklist integration is owned by `[PROC-AGENT_REQ_CHECKLIST]` and uses the
focused `[IMPL-TIED_ADVERSARIAL_INQUIRY_CHECKLIST]`. It does not create a
second process token or workflow.

## Checklist integration

Adversarial inquiry extends the canonical agent requirement implementation checklist
(`tied-bundle/docs/agent-req-implementation-checklist.yaml`) through existing step slugs and
`sub-adversarial-inquiry-pass` — no parallel workflow.

| Step slug | Integration role |
|---|---|
| `session-bootstrap` | PRELOAD `fidelity-research.md` and `quality-assurance.md` when work touches fidelity or obligation evidence |
| `translate-sponsor-intent` | Anti-examples, ambiguity probes, unchanged-behavior checklist |
| `change-definition` | Counterexamples and falsification questions for success criteria |
| `impact-discovery` | Obligation inventory; proof-boundary class per matrix row |
| `author-requirement` | Positive and negative (counterexample) case per satisfaction criterion |
| `author-architecture` | REQ criterion → ARCH constraint; invalid-state analysis |
| `catalog-pseudocode-contracts` | Closed failure/state/ordering/termination catalog per block |
| `flag-insufficient-specs` / `flag-contradictory-specs` | Counterexample-derived findings → ledger; CALL sub-procedure (`structural`) |
| `gate-pseudocode-validation` | CALL sub-procedure (`pre_red`); no runtime claim |
| `risk-assessment` | Adversarial depth tier; strict-eligibility prerequisites |
| `test-strategy` | Independent oracle sources; bounded command rows (`RUN_BOUNDED_COMMAND`) |
| `unit-test-red` | Fault matrix row with expected failure reason |
| `unit-test-green` / `three-way-alignment-unit` | Bidirectional adapter check (warn-only) |
| `composition-integration` | Binding-local cases; controlled fault rows (`CONTROLLED_COMPOSITION_FAULT`) |
| `verification-gate` | Full fidelity matrix; CALL sub-procedure (`verification`); scoped strict blocking |
| `sync-tied-stack` | LEAP only for **confirmed** findings |
| `traceable-commit` | Evidence provenance, open findings, waivers, proof boundaries |
| `persist-citdp-record` | Pilot evidence when gate policy is strict-candidate or strict-approved |
| `sub-adversarial-inquiry-pass` | Binds the five IMPL checklist blocks behind one CALL |

Full step-by-step table: [`tied-project/vocab/fidelity-research.md`](../tied-project/vocab/fidelity-research.md) § Checklist integration.

## Three independent dimensions

Do not conflate:

1. **Research profile** — `integrated-agent` for ordinary warn-first work or
   `human-research` for a complete evidence-rich study.
2. **Assurance profile** — `baseline-functional` by default, with specialized
   profiles selected only by risk trigger.
3. **Gate policy** — `advisory`, `strict-candidate`, or `strict-approved`.

The default policy is `advisory`. `strict-candidate` remains warn-only.
`strict-approved` can block only the declared scope after strict eligibility
and an explicit human approval record are both valid.

## Activation maturity model

“Specified” and “activated” are different states. Checklist text, inherited
tokens, and a registered MCP tool prove that the capability exists; they do not
prove that a feature used it.

| State | Meaning | Observable signals |
|---|---|---|
| **Specified** | The checklist, vocabulary, and MCP surface describe inquiry. | Template text and registered `tied_adversarial_inquiry_run`; no request-scoped artifacts required. |
| **Conventional risk** | Ordinary CITDP and test planning consider normal risks without adversarial inquiry. | `baseline-functional`, risks or scenarios, but no inquiry call or finding ledger. |
| **Activated (minimal)** | Manual adversarial thinking is recorded without requiring MCP. | Negative cases and falsification questions; `depth_tier: minimal`. |
| **Activated (integrated)** | Tool-backed inquiry produces auditable request-scoped evidence. | An MCP inquiry call with matching `request_token`, all four bounded artifacts, and a completed checklist pass at integrated depth. |
| **Activated (strict)** | Eligible evidence supports scoped blocking. | Integrated signals plus strict eligibility, human approval, and a scoped `gate-result.json` with blocking policy. |

The default for behavior-changing work is `minimal`; `baseline-functional` is
an assurance profile, not an activation signal. Integrated activation is
incomplete when a `tied_adversarial_inquiry_run` call lacks the four artifacts
under `working/{REQ-TOKEN}/adversarial-inquiry/`. Metrics should therefore
report the MCP call and artifact presence as paired signals. Observed findings
remain review-gated and do not trigger LEAP.

## Depth upgrade path (minimal → integrated)

Integrated activation has two distinct validation surfaces:

1. **Open-record persistence** (`citdp_record_write`) — records the selected
   `depth_tier` and upgrade history. At `integrated` depth, activation may be
   **omitted** while the request is still pre-inquiry. When upgrading from an
   on-disk `minimal` record, set `prior_depth_tier: minimal` in
   `risk_analysis.adversarial_inquiry`. Subsequent overwrites preserve
   `prior_depth_tier` when the incoming payload omits it.
2. **Progression gates** (`tied_checklist_gate_validate`) — unchanged fail-closed
   behavior at `verification` and `close_out`. Integrated depth still requires
   paired inquiry receipt and four phase-scoped artifacts unless a valid
   close-out inquiry waiver applies.

**Operator replay script** (1787507684 / REQ-ROOTJOBS; working folder, not CI):
`working/client-1787507684-activation-audit/replay-integrated-activation.sh`
supports `--dry-run` and `--check`, runs three phases (inquiry → collect → gate)
with distinct `run_id`s, and optionally aggregates metrics. H5 completion still
requires a human-verified live run and audit findings update — see
[`integrated-activation-enforcement-operator-friction-plan.md`](integrated-activation-enforcement-operator-friction-plan.md)
§9 rollout.

**H5 status (safe default):** Batch 2 Slice 3 adoption proof is **recorded as
shipped** for client `1787507684` / `REQ-ROOTJOBS` (2026-08-24) in
[`working/client-1787507684-activation-audit/findings-report.yaml`](../working/client-1787507684-activation-audit/findings-report.yaml).
Treat that audit file as the canonical “H5 complete” signal for methodology rollout;
do not infer completion from `--dry-run` or `--check` alone. Re-run the live replay
and have a human update the findings report only after gate/collect/persistence
changes that invalidate the prior pilot, or when claiming a fresh integrated pilot.
Ordinary **`depth_tier: minimal`** work (including store Mode B dogfood) does **not**
require H5.

**Operator sequence** (matches client `1787507684` replay; avoids direct YAML bypass):

1. **Write depth** — `citdp_record_write` with `depth_tier: integrated` and
   `prior_depth_tier: minimal` when upgrading; activation omitted.
2. **Inquiry per phase** — call `tied_adversarial_inquiry_run` with
   `activation.phase` set to `pre_implementation`, `verification`, and
   `close_out` as the checklist requires.
3. **Collect/assemble** — call `tied_checklist_activation_collect` with
   `request_token`, `phase`, and `run_id` (optional `project_root`,
   `metrics_path`) to assemble `{ receipt, artifacts, expected }` from
   `working/{REQ-TOKEN}/adversarial-inquiry/phase-{phase}/`. Manual assembly
   from the same files remains supported when the collector is unavailable.
4. **Gate** — `tied_checklist_gate_validate` with the phase-appropriate activation
   payload; verification/close_out fail without pairing.
5. **Cite verification activation** — persist `completion_criteria.activation`
   on the CITDP only after verification pairing succeeds; close-out may reuse
   verification findings via `close_out_inquiry_waiver` but not by submitting a
   verification receipt as close-out activation.

Do not supply partial activation (receipt without artifacts, or placeholders)
to `citdp_record_write` — malformed activation is rejected even when omitted
activation would have been accepted.

## Initial configuration

### Mode A — supported today

The currently supported MCP contract is **normalized-input inquiry (Mode A)**:
the caller supplies the normalized `graph`, `fidelity`, and `scope` inputs.
The analysis reads caller-provided normalized records and produces generated
evidence; it does not scan project paths or write project YAML.

**Scope convention (Mode A):** `scope` lists **block identities**
(`IMPL-TOKEN#PROCEDURE_NAME#contentDigest` or phase aliases such as
`IMPL-TOKEN#PROCEDURE_NAME#closeout`). The validator rejects entries that do
not match any `implementationBlocks[].identity` in the supplied graph.
Reports, gate results, and activation receipts therefore remain **block-scoped**.

**Scope convention (Mode B):** the orchestrator derives obligations from live
sidecar procedures via shared `scanProcedureBlocks`. Reports use **criterion
IDs** (`REQ-TOKEN#criterion-id`) in `scope`, while provenance records the
resolved `blockScope` procedure list. Optional `block_scope` (request field or
IMPL `adversarial_inquiry.block_scope`) lists multiple changed procedures for
integrated `close_out`; entries may carry a `#closeout` phase tag suffix
(`OPEN_TCC_READONLY#closeout`) that strips to the procedure name before
validation. Stale `block_name` values fail fast with `STALE_BLOCK_NAME` and
list available sidecar procedures — this eliminates phantom obligations such as
demo client `READ_TCC#closeout` when the live sidecar declares
`OPEN_TCC_READONLY` and `MERGE_RESULTS`.

#### Go and non-Ruby stacks (Mode A builder from TIED)

For Go stacks you may use either **Mode B** (native project-input dispatch) or
the **Mode A builder** below when you already maintain hand-authored graph/fidelity
mappings.
`graph.json` and `fidelity.json` from TIED tokens, declared test/production
paths, and an optional declarative `build-config.yaml`. The builder computes
`projectId` from the resolved `tied/` base path (same hash as MCP metrics) and
can pipe through `build_adversarial_inquiry_mode_a.rb` with `--emit-mode-a`.

Reference fixture (1787507684 / REQ-ROOTJOBS pilot):
`mcp-server/test/fixtures/adversarial-inquiry-go-rootjobs/`.

```bash
# 1) Build normalized inputs (declarative mapping for v1)
ruby scripts/build_adversarial_inquiry_from_tied.rb \
  --build-config mcp-server/test/fixtures/adversarial-inquiry-go-rootjobs/build-config.yaml \
  --project-root /absolute/path/to/your-go-project \
  --tied-base-path /absolute/path/to/your-go-project/tied \
  --output-dir working/REQ-ROOTJOBS/adversarial-inquiry/inputs

# 2) Assemble Mode A MCP envelope and run inquiry
ruby scripts/build_adversarial_inquiry_from_tied.rb \
  --build-config mcp-server/test/fixtures/adversarial-inquiry-go-rootjobs/build-config.yaml \
  --project-root /absolute/path/to/your-go-project \
  --request-token REQ-ROOTJOBS \
  --emit-mode-a \
  --scope IMPL-ROOTJOBS_TREE#BUILD_FOREST#165443cef52e47de \
  --run-id rootjobs-pre-001 \
  --phase pre_implementation \
  > /tmp/rootjobs-inquiry.json
.cursor/skills/tied-yaml/scripts/tied-cli.sh \
  tied_adversarial_inquiry_run @/tmp/rootjobs-inquiry.json
```

Path-only skeleton (no `build-config`; interim until richer TIED parsing):

```bash
ruby scripts/build_adversarial_inquiry_from_tied.rb \
  --project-root /absolute/path/to/your-go-project \
  --request-token REQ-YOUR-FEATURE \
  --block-id IMPL-YOUR-IMPL#YOUR_BLOCK#digest \
  --source-revision citdp-YYYYMMDD \
  --test-path path/to/feature_test.go \
  --production-path path/to/feature.go \
  --output-dir working/REQ-YOUR-FEATURE/adversarial-inquiry/inputs
```

Native Go **Mode B** is available for `_test.go` paths (see §Go Mode B below).
The Mode A builder remains the fallback when you need declarative graph/fidelity
mapping via `build-config.yaml`.

#### Mode A envelope only (pre-built graph/fidelity)

For callers that already have hand-authored graph/fidelity files, the envelope
builder remains available:

```bash
ruby scripts/build_adversarial_inquiry_mode_a.rb \
  --graph /tmp/volumestats-graph.json \
  --fidelity /tmp/volumestats-fidelity.json \
  --provenance /tmp/volumestats-provenance.json \
  --scope IMPL-VOLUMESTATS-CLI#RUN_VOLUMESTATS \
  --project-root /absolute/path/to/project \
  --request-token REQ-VOLUMESTATS-CLI \
  > /tmp/volumestats-inquiry.json
.cursor/skills/tied-yaml/scripts/tied-cli.sh \
  tied_adversarial_inquiry_run @/tmp/volumestats-inquiry.json
```

The graph, fidelity, and provenance files remain the caller’s evidence inputs;
the builder only assembles the normalized Mode A request. Use `policy:
advisory` for a first pilot and inspect the four artifacts before claiming
integrated activation. Mode A remains the fallback when you maintain external
graph/fidelity files or need declarative `build-config.yaml` mapping.

### Mode B — supported bounded project-input inquiry

**Client operator checklist (distributable):** [adversarial-inquiry-client-checklist.md](adversarial-inquiry-client-checklist.md) — linked store setup, per-language `test_path`, IMPL `S-nn` spec, Mode B JSON, and troubleshooting. Use it in client repos; this adoption guide remains authoritative for proof boundaries and activation depth.

**Project-input inquiry (Mode B)** is an additive adapter in the live handler.
It accepts an explicit project boundary and declared repository-relative paths,
loads canonical TIED data read-only, and converts those inputs into the
existing normalized core.

The first Mode B slice supports deterministic Ruby Minitest and Go `_test.go`
fixtures and does not promote strict status.

**Ruby Minitest** supported assertion subset:

- `assert`
- `assert_equal`
- `assert_empty`
- `assert_raises`
- `refute`

Trailing `# S-nn` tags on assertion lines resolve `statementId` and set
`evidenceBinding: statement_tag` with spec-aligned `order` (same tag-bound
direction-A rules as C# and PowerShell).

Unsupported assertions are `UNRESOLVED` with an `unsupported_adapter`
diagnostic. Do not convert an unresolved result into a waiver without recording
an owner, expiry, proof boundary, rationale, and residual risk.

**Go testing** supported construct subset:

- `t.Error`, `t.Errorf`, `t.Fatal`, `t.Fatalf`
- `assert.Equal`, `assert.NoError`, `require.Equal`, `require.NoError` (testify)

Unsupported constructs (`cmp.Equal`, `assert.InDelta`, bare `reflect.DeepEqual`,
etc.) emit `unsupported_adapter` and remain `UNRESOLVED`.

**JavaScript / TypeScript (node:test, Vitest, Jest)** — approved test path suffixes:
`.test.ts`, `.spec.ts`, `.test.js`, `.spec.js`, and `__tests__/*`. Manifest
classifier `javascript` (not `typescript`). Plain `.ts` / `.js` without a test
suffix returns `INVALID_INPUT`.

Supported subsets (v1):

- **node:test + `node:assert`:** `assert.equal`, `assert.deepEqual`,
  `assert.strictEqual`, `assert.ok`, `assert.match`, `assert.throws`,
  `assert.rejects`
- **Vitest / Jest `expect`:** `toBe`, `toEqual`, `toStrictEqual`, truthy/falsy
  matchers, `toThrow`, `rejects.toThrow` (line-local)

Unsupported: snapshots, Testing Library queries, `expect.soft`, unlisted
matchers → `unsupported_adapter`.

#### JavaScript / TypeScript Mode B operator sequence

1. Set `project_root` to the repository root that contains `tied-project/`
   (store: TIED source repo root; clients: project root).
2. Set `tied_base_path` to `…/tied-project` when it is not `project_root/tied`.
3. Declare repository-relative `test_path` and `production_path` only.
4. Provide inline `production_evidence` or `production_evidence_path` aligned
   to IMPL specification statement ids when claiming bidirectional fidelity;
   smoke without production evidence may return advisory `UNRESOLVED`.
5. Dispatch Mode B through MCP or `tied-cli.sh`:

```json
{
  "mode": "project",
  "project_root": "/absolute/repo",
  "tied_base_path": "/absolute/repo/tied-project",
  "repository_root": "/absolute/repo",
  "request_token": "REQ-TIED_ADVERSARIAL_INQUIRY",
  "impl_token": "IMPL-TIED_ADVERSARIAL_INQUIRY",
  "test_path": "mcp-server/src/adversarial-inquiry/javascript-project-scope-loader.test.ts",
  "production_path": "mcp-server/src/adversarial-inquiry/project-scope-loader.ts",
  "policy": "advisory",
  "phase": "verification",
  "run_id": "tts-w0-smoke-002"
}
```

Reference fixture:
`mcp-server/test/fixtures/adversarial-inquiry-javascript-mode-b/`. Store dogfood
evidence:
`tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/tied-ts-dogfood-study/evidence/store-smoke-evidence.md`.

#### PowerShell Mode B operator sequence

1. Use a repository-relative `.ps1` `test_path` and matching `production_path` (e.g. installer script).
2. Tag covering harness call lines or Pester `Should` lines with `# S-nn` aligned to IMPL `adversarial_inquiry.specification`.
3. v1 adapter extracts **call-site** `Test-Refusal` and `Write-CaseResult` lines (not helper function bodies) and a bounded Pester `Should` subset; tag-resolved observations set `evidenceBinding: statement_tag` (same tag-bound direction-A rules as C#).
4. Dispatch Mode B with `mode: project` and distinct `impl_token` / `block_scope` when one test file covers multiple IMPL blocks.

Reference fixture: `mcp-server/test/fixtures/adversarial-inquiry-powershell-mode-b/`.

#### Store TypeScript dogfood study (Waves 0–4)

The store program **`tied-ts-dogfood-study`** ([PLAN](tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/tied-ts-dogfood-study/PLAN.md))
runs Mode B Pass A over a scored [inventory](tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/tied-ts-dogfood-study/inventory/tied-ts-modules.yaml)
and records outcomes in a single [quality improvement ledger](tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/tied-ts-dogfood-study/TIED-TS-QUALITY-IMPROVEMENT-LEDGER.md).

| Wave | Scope | Evidence |
| --- | --- | --- |
| 0 | Tier 0 smoke (3 paths) | [store-smoke-evidence.md](tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/tied-ts-dogfood-study/evidence/store-smoke-evidence.md) |
| 1 | Tier 1 core MCP (8 modules) | [wave1-evidence.md](tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/tied-ts-dogfood-study/evidence/wave1-evidence.md) |
| 2 | Tier 2 agentstream / DAE (4 modules) | [wave2-evidence.md](tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/tied-ts-dogfood-study/evidence/wave2-evidence.md) |
| 3 | Tier 3 sample (2 modules) | [wave3-evidence.md](tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/tied-ts-dogfood-study/evidence/wave3-evidence.md) |
| 4 | Rollup + this section | [wave4-evidence.md](tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/tied-ts-dogfood-study/evidence/wave4-evidence.md) |

**Operator triage (Pass A):**

- `ok: true` with advisory **`UNRESOLVED`** — dispatch and adapter preflight succeeded; missing
  `production_evidence` is expected on Pass A (not a study failure).
- `ok: false` at **scope loader** or **orchestrator** — treat as **`traceability_gap`**;
  prefer Mode A or LEAP on REQ/ARCH/IMPL index shape; do not mass-edit YAML mid-study
  without **`sponsor_pick`** (ledger rows `TS-AI-105`…`108`, `201`…`204`, `301`…`302`).
- Before dispatch, **verify** `production_path` exists and `impl_token` is present in
  `implementation-decisions.yaml` — stale inventory caused first-pass `MISSING_FILE` /
  `MISSING_RECORD` on Tier 1–3 (see ledger **inventory hygiene** rows).

Integrated checklist activation is **optional**; study depth remains **minimal** unless the
sponsor opts in per PLAN.

#### Statement id binding (`S-nn` tags)

Mode B adapters match evidence to IMPL `adversarial_inquiry.specification`
entries by **exact** `statementId`. Use either:

1. **Semantic ids with tags (recommended for C# and large spec sets):** Put
   `S-01`…`S-nn` in the IMPL specification and mark covering tests with
   **trailing** `// S-nn` or `# S-nn` on the **assertion line** (after the
   `Assert.*` or helper call). Preamble-only tags (comment lines above
   `[Fact]` / `func Test*` / `def test_*`) are **deprecated**: the store emits
   `tag_binding_deprecated_preamble` and does **not** bind those tags.
   Comma-separated trailing lists bind one observation per id. Tags outside a
   recognized test method anchor emit `tag_binding_anchor_mismatch`.
   Implementation: `statement-tag-binding.ts`, `statement-tag-validator.ts`
   (`validateStatementTagPlacement` wired through C# preflight and parse).
2. **Line-local ids (fixtures and Go quick-start):** Leave tests untagged and
   align IMPL statement ids with adapter-emitted ids such as
   `gotest-{line}-{construct}` or `csharp-{line}-Assert.Equal`.

Untagged tests keep line-local ids for backward compatibility.

#### Specification id join (pseudo-code fallback)

When IMPL does **not** provide a structured `adversarial_inquiry.specification`
array, the orchestrator parses implementation essence pseudo-code through
`parseSpecificationFromPseudocode` (`specification-from-pseudocode.ts`). Lines
containing `S-\d{2}` tokens become specification rows with those ids.

**Tagged sidecar completeness:** When the pseudo-code body contains **any**
`S-\d{2}` token, the parser enters **tagged sidecar mode**. Untagged lines
(prose, structure, pointer scaffolding) **do not** emit `statement-{n}` rows.
Completeness obligations apply only to the `S-nn` ids present in the sidecar.
Use this mode when tests are tagged with `S-01`…`S-nn` and the sidecar mixes
tagged behaviors with untagged narrative.

When **no** `S-\d{2}` appears anywhere in the body, untagged lines keep
`statement-{n}` ids for backward compatibility (legacy / fixture quick-start).

**Diagnostic (pre-fix smell):** If findings list completeness for every
`statement-*` row *and* reliability “not represented in the specification” for
`S-nn` evidence, you may be on a pre–pass-2 parser that emitted **both**
namespaces in one sidecar, or tags are on tests but pseudo-code lacks matching
`S-nn` ids. Fix by upgrading to tagged sidecar mode behavior, adding `// S-nn`
to pseudo-code lines, or supplying a structured specification array with
explicit ids.

**Value alignment (untagged):** After id join, observations **without**
`evidenceBinding: statement_tag` still require exact `kind` and `value` match on
both directions.

**Tag-bound kind-class (direction A):** When adapter evidence carries
`evidenceBinding: statement_tag`, direction-**A** satisfaction is **statement id
+ kind class** (`behavior` vs `failure`, etc.). Matching kinds produce **no**
value-text or order reliability finding for that pair (multi-assertion tags per
`S-nn` are expected). Kind mismatch emits **`informational`** findings with
`proofBoundary: tag_bound_semantic` (listed, not verdict-driving). **Polarity
contradictions** (success assert on a failure-tagged statement, or throws on a
behavior-tagged statement) still emit **reliability**. Value drift is intentionally **silent** for
tag-bound pairs; sponsors who need prose-vs-assertion text checks must use
untagged evidence or structured specification arrays with explicit per-assertion
rows.

**Test-only completeness:** When Mode B omits structured production evidence,
the orchestrator sets `evidence_locus_profile: test_only`, skips direction-**B**
`compareDirection`, and records `production_completeness:
not_applicable_test_only` in provenance. Supply `production_evidence` or
`production_evidence_path` to restore full A+B compare.

**C# helper assertions:** Same-file one-hop `AssertRejected` (v1) inherits
method `// S-nn` tags on inner supported asserts. Untagged helper call sites
emit `helper_assertion_unbound` instead of orphan “not in specification”
reliability for line-local ids.

**C# rejection assertion chain (Option B):** When a test uses
`var ex = Assert.Throws<…>(…)` tagged with `S-nn` and a following
`Assert.True(ex.Message…)` (or other member access on `ex`) carries the **same**
`S-nn`, the adapter suppresses the redundant **behavior** observation. Message
checks on a **different** tag or without a preceding `var … = Assert.Throws`
binding remain separate facts.

#### Linked client + C# Mode B (store dist consumption)

Linked clients (for example **clipboard-file-deployment**) run the TIED store
`mcp-server/dist/index.js` via `.cursor/mcp.json` with `TIED_STORE_ROOT` pointing
at the methodology store. Adapter behavior ships in **rebuilt dist**, not in
client `tied-bundle/` YAML alone.

**Operator sequence:**

1. After pulling or building store changes: `cd $TIED_STORE_ROOT/mcp-server && npm run build`.
2. **Restart** the IDE MCP server for the client window (long-lived stdio processes
   otherwise keep old JavaScript).
3. Call **`server_info`** or **`tied_linked_mcp_capability_probe`** on the **core**
   MCP profile. Expect `extensions["tied.adversarial-inquiry"].mode_b_test_classifiers`
   to include `csharp` and `stale: false` when disk matches the boot fingerprint.
4. If the probe reports `STALE_LINKED_MCP:dist_fingerprint_boot_vs_disk`, repeat
   step 2 before re-running Mode B.
5. Run **`tied_adversarial_inquiry_run`** with client-relative paths, for example
   `csharp/tests/ClipboardInstall.Tests/PayloadParserTests.cs` and
   `csharp/src/ClipboardInstall.Core/Payload.cs`, plus client `impl_token` /
   `request_token` (see Statement id binding and Specification id join above).

**UNRESOLVED is not always “parser missing”:** When evidence shows `csharp-xunit`
and `statementId: S-nn` but verdict stays advisory UNRESOLVED, check probe
freshness first; remaining rows are often semantic_fidelity (`kind`/`value`), not
missing C# support.

#### Go Mode B operator sequence

1. Ensure `project_root/tied/` holds the REQ/ARCH/IMPL records for the scope.
2. Declare repository-relative Go paths only (no absolute paths in the request).
3. Align IMPL `adversarial_inquiry.specification` statement ids with either
   **`S-nn` tags** in `_test.go` (see Statement id binding) or the
   `gotest-{line}-{construct}` ids emitted by the Go adapter (same line numbers
   as the `_test.go` source).
4. Provide structured production observations whose `statementId` and `value`
   match the corresponding test/specification entries; production `.go` source
   is a locus only.
5. Dispatch Mode B through MCP or `tied-cli.sh`:

```json
{
  "mode": "project",
  "project_root": "/absolute/project",
  "request_token": "REQ-FIXTURE-ADVERSARIAL",
  "impl_token": "IMPL-FIXTURE-ADVERSARIAL",
  "test_path": "internal/divide/divide_test.go",
  "production_path": "internal/divide/divide.go",
  "production_evidence_path": "production-evidence/sample-divide-good.json",
  "policy": "advisory"
}
```

Reference fixture:
`mcp-server/test/fixtures/adversarial-inquiry-go-mode-b/` (derived from
1787507684 layout; repo-relative paths only).

For integrated activation, add `activation.runId` and `activation.phase`, then
pair phase-scoped artifacts with `tied_checklist_activation_collect` and
`tied_checklist_gate_validate` as documented in §Phase-scoped artifacts.

A Mode B request declares `project_root`, `request_token`, `impl_token`,
repository-relative `test_path` and `production_path`, plus either inline
`production_evidence` or a repository-relative
`production_evidence_path`. Optional `block_scope` lists multiple sidecar
procedures for integrated close_out (supports `#closeout` tag suffix). The
loader validates the project/TIED boundary and realpath confinement before
reading. Production source supplies a locus only; runtime behavior enters the
core only through structured observations.

```json
{
  "mode": "project",
  "project_root": "/absolute/project",
  "request_token": "REQ-FIXTURE-ADVERSARIAL",
  "impl_token": "IMPL-FIXTURE-ADVERSARIAL",
  "test_path": "test/sample_divide_good_test.rb",
  "production_path": "lib/sample_divide.rb",
  "production_evidence_path": "production-evidence/sample-divide-good.json"
}
```

## Proof and execution boundaries

Identity and obligation graphs establish structural traceability only. Fidelity
verdicts compare normalized evidence and require review before they become
product-defect claims. Executable assurance is risk-triggered and must use
argv-only commands, a project-bounded working directory, timeout and output
limits, captured seed/version/threshold metadata, and redaction.

`PASS` is reserved for reliable and complete evidence in both test and
production directions. Inventory rows, token presence, source locations, and
successful adapter discovery are not runtime proof.

Generated evidence is bounded working data, not canonical intent. Persist it
only below:

`working/{REQ-TOKEN}/adversarial-inquiry/`

When `activation.phase` is present on `tied_adversarial_inquiry_run`, the
**authoritative** four artifacts are written under:

`working/{REQ-TOKEN}/adversarial-inquiry/phase-{phase}/`

where `{phase}` is one of `pre_implementation`, `verification`, or
`close_out`. Each inquiry phase gets its own directory; later phases do not
overwrite earlier ones. When **`run_id`** is also supplied, each distinct run
persists under:

`working/{REQ-TOKEN}/adversarial-inquiry/phase-{phase}/run-{run_id}/`

Use a **unique `run_id`** per Mode B iteration you may need to compare; a second
run in the same phase without a new `run_id` continues to overwrite the
phase-only directory (legacy). Receipts and `activation.artifacts` paths
reference the resolved directory (phase-only or nested run). Optional
`artifact_root` on the tool call overrides the default layout when bounded
under the inquiry tree.

When `activation.phase` is supplied, **do not write** root-level copies of the
four inquiry artifacts. Authoritative paths are only under
`phase-{phase}/`. Existing root projections from older runs are **stale**;
remove them before close-out or accept envelope
`artifact_path_root_projection_rejected` gaps until migrated.

When no `activation.phase` is supplied, persistence continues to use the root
directory directly (legacy and non-integrated paths).

Integrated activation gates reject artifact paths that point at the root
projection or at a sibling `phase-{other}/` directory.

Snapshot files in the authoritative directory are atomically replaced, the
finding ledger is append-only with deterministic duplicate links, sensitive
values are redacted, and canonical TIED YAML remains byte-for-byte unchanged.

## Offline operation

The core identity, graph, normalization, fidelity, finding, eligibility, and
pilot modules run without network access. Offline runs should retain their
source revisions, evidence references, adapter diagnostics, and generated
report locally. If an assurance command cannot run, report `UNRESOLVED` or
`not_applicable` with a named limitation; never infer success from the command
inventory.

## Strict-mode promotion

New semantic rules remain non-blocking until the supported subset has:

1. negative controls for each blocking detector;
2. deterministic or bounded execution;
3. explicit proof boundaries and deterministic scope;
4. documented false-positive handling;
5. owned, expiring waivers;
6. representative pilot evidence and acceptable reviewer agreement.

The human approval must additionally name the reviewer, exact approved scope,
thresholds, waiver owner and expiry, rollback criteria, and approval revision.
Observed-only findings never trigger LEAP. Confirmed findings route to existing
checklist owners: `author-requirement`, `author-architecture`,
`resolve-pseudocode`, `unit-test-red`, `composition-integration`, or
`test-strategy`.

The live MCP tool is `tied_adversarial_inquiry_run`. Source registration is not
enough: rebuild/reload the server, verify tool discovery, and perform a
read-only smoke call before treating adoption as complete.

## Operator-only adoption evidence

The following checks require a human-operated CLI/Cursor MCP process and are
not asserted by the automated source tests:

```text
status: not_run
command: .cursor/skills/tied-yaml/scripts/tied-cli.sh tied_adversarial_inquiry_run @/tmp/inquiry-smoke.json
server: project-0-stdd-tied-yaml
timestamp: <record when run>
result: <record ok, verdict, gate, and artifact paths>
limitation: Automated tests prove source registration and handler behavior;
  they cannot prove that a separately running Cursor MCP process reloaded.
```

After rebuilding, reload the configured Cursor MCP server, confirm the tool in
its catalog, run the read-only smoke payload, and compare canonical TIED file
bytes before and after. Replace `status: not_run` with
`status: operator_verified` only after those steps are actually performed.

Keep local execution within five minutes and CI execution within fifteen
minutes. Two consecutive budget breaches stop subset expansion.

## Demo regression — inquiry scope alignment (Wave 3)

Document-only replay for demo client `1789069630` (`mac-perms-report`); do **not**
patch the demo client in isolation before methodology waves land.

1. Read live procedures from `IMPL-TCC_DB_READER` sidecar (e.g.
   `OPEN_TCC_READONLY`, `MERGE_RESULTS`) via `scanProcedureBlocks`.
2. Set Mode B `block_scope` (or aligned `block_name`) from those procedures;
   use `#closeout` tags only when phase-specific aliases are required.
3. Re-run `tied_adversarial_inquiry_run` at `verification` and `close_out` with
   distinct `run_id`s and phase artifact directories.
4. Expect: no `semantic_fidelity` completeness finding for phantom `READ_TCC`
   block; stale `READ_TCC#closeout` scope fails fast with `STALE_BLOCK_NAME`
   before producing misleading completeness gaps.

Reference: `docs/methodology-closeout-integrity-plan.md` §5.3.
