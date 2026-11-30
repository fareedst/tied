# TIED fidelity research (canonical)

**Scope:** Read-only analysis of translation fidelity and defect origin across the
domain vocabulary → REQ → ARCH → IMPL pseudo-code → tests → code → documentation
chain. This glossary defines names only; analysis behavior belongs in the
implementation decisions and pseudo-code for the research tooling.

**Traceability:** [REQ-TIED_FIDELITY_RESEARCH](../requirements/REQ-TIED_FIDELITY_RESEARCH.yaml) ·
[ARCH-TIED_FIDELITY_RESEARCH](../architecture-decisions/ARCH-TIED_FIDELITY_RESEARCH.yaml) ·
[IMPL-TIED_FIDELITY_RESEARCH](../implementation-decisions/IMPL-TIED_FIDELITY_RESEARCH.yaml) ·
[REQ-TIED_CHECKLIST_GATE_ENFORCEMENT](../requirements/REQ-TIED_CHECKLIST_GATE_ENFORCEMENT.yaml) ·
[ARCH-TIED_CHECKLIST_GATE_ENFORCEMENT](../architecture-decisions/ARCH-TIED_CHECKLIST_GATE_ENFORCEMENT.yaml) ·
[IMPL-TIED_CHECKLIST_GATE_ENFORCEMENT](../implementation-decisions/IMPL-TIED_CHECKLIST_GATE_ENFORCEMENT.yaml)

**Status:** Active design vocabulary for the first vertical slice.

**See also:** [`routing.md`](routing.md) · [`pseudocode-and-citdp.md`](pseudocode-and-citdp.md) ·
[`../docs/tied-fidelity-research-plan.md`](../../docs/tied-fidelity-research-plan.md)

---

## Preferred terms vs synonyms

| Preferred | Avoid | Notes |
|---|---|---|
| **fidelity finding** | bug, issue, suspicion | A structured observation about behavior or translation fidelity; it is not confirmed until triage. |
| **candidate finding** | confirmed bug | Initial lifecycle state: `observed` and awaiting triage. |
| **checklist evidence gate** | prose-only gate, caller assertion | Shared fail-closed validation boundary for Tracker dispositions, CITDP depth, and activation evidence. |
| **finding lifecycle** | bug workflow | `observed → triaged → confirmed / dismissed / deferred → linked → remediated → verified`. |
| **specification state** | expected behavior version | The approved prior/current REQ, ARCH, and IMPL state used to classify behavior. |
| **origin layer** | bug location | The first layer where meaning diverged from the approved preceding layer. |
| **divergent edge** | root-cause file | The first translation edge that failed, such as REQ→ARCH or IMPL→code. |
| **proof boundary** | validation guarantee | The explicit claim limit of one evidence source. |
| **evidence provenance** | test metadata | Revision, environment, command, result, and artifact identity behind evidence. |
| **read-only research profile** | audit mode | Analysis mode that does not mutate the audited project or its project YAML. |
| **integrated agent profile** | automatic bug detector | Lightweight warn-first observation during ordinary development. |
| **human research profile** | manual audit | Complete evidence-rich retrospective study and adjudication mode. |
| **evidence chain profile** | maturity report, chain score | Read-only `evidence-chain-profile.v1` artifact owned by quality-assurance vocabulary; compose existing fidelity modules, do not append findings or promote cases. |
| **evidence-chain profile depth** | research profile (alone) | `integrated` or `human_research` measurement depth on the evidence chain profile. Not the same token as **integrated agent profile** or **human research profile**, though `human_research` depth may *read* those modules. |
| **evidence chain statistics report** | cross-project audit, maturity dashboard | TIED-source offline batch owned by quality-assurance vocabulary; consumes profile artifacts only; does not append findings or promote cases. |
| **fidelity research pilot** | pilot run | Concrete bounded execution path for the first slice; distinct from cross-project aggregation. |
| **successful control change** | non-bug sample | A behavior-changing change included to estimate defect rates without selection bias. |
| **control project** | incident-only control, comparison repository | A non-TIED repository or matched successful-change sample included to estimate comparison rates; it is not itself a confirmed finding or a fidelity case report. |
| **historical defect proxy** | defect rate, confirmed defect (forbidden alone) | A non-TIED revert, hotfix, or defect-labeled issue counted with `proof_boundary: human_decision`; it is not a confirmed finding. |
| **integrated activation evidence** | activation signal, metric-only activation | Paired request-scoped inquiry metric and complete bounded artifacts demonstrating tool-backed activation. |
| **identity-bound activation** | reused receipt, cross-phase activation | Same pairing as **integrated activation evidence**, with `run_id` and `phase` bound to one **phase artifact directory**; a verification receipt is never valid `close_out` activation. |
| **activation artifact pairing** | artifact check, activation completeness | The rule that an inquiry metric and all four request-scoped artifacts are required together. |
| **Authoritative Tracker** | copied checklist, execution_evidence list, synthetic tracker | Persisted per-request state artifact whose `steps` rows carry gate-readable dispositions and evidence; distinct from the canonical checklist definition and any synthetic projection. |
| **Tracker disposition** | checklist status, generic skip | One of `pending`, `completed`, `not_applicable`, or `waived`, with disposition-specific evidence contracts. |
| **typed step evidence contract** | file_path gate pass, markdown evidence | Per-slug required evidence `kind` map enforced by the checklist evidence gate at integrated+ depth; `file_path` alone is insufficient when the contract demands a typed record. |
| **derivation record** | independent oracle file, oracle markdown | Checklist evidence kind documenting REQ/ARCH-only test derivation with `sidecar_not_read` and a **deriving session id** distinct from the implementing session. |
| **negative control record** | known-bad note, negative test markdown | Checklist evidence kind naming the detector under test, a control input that must fail, and the observed result. |
| **reviewer disposition** | bulk accepted, sponsor waved (alone) | Checklist evidence kind with per-finding reviewer, rationale, and `accepted_risk_expires_at`; distinct from ledger `kind: disposition` lines from the disposition MCP tool. |
| **independent oracle session** | second agent pass, derivation session | Process boundary: session that receives REQ and ARCH only, not the IMPL sidecar or test file, before implementation maps derived cases. |
| **prior depth tier** | last depth, previous depth_tier | Snapshot of `depth_tier` before the current CITDP edit. Required for **depth-change waiver** detection; null on first selection. |
| **depth-change waiver** | integrated_waiver, depth_change_waiver, silent downgrade exception | Owner/expiry/rationale/approval allowing `depth_tier` to drop from `integrated` or `strict_candidate` to `minimal`. |
| **close-out inquiry waiver** | close_out re-run waiver, verification-run reuse | Owner/expiry/rationale/approval allowing `close_out` to skip a new inquiry pass when findings are unchanged; does **not** authorize passing a verification-phase receipt as the close_out `activation` payload. |
| **phase-aware slug set** | INTEGRATED_REQUIRED_SLUGS, auto slugs | Phase-specific Tracker slugs the checklist evidence gate derives at integrated depth (and at `strict_candidate` verification/close_out). Caller slugs union with this set and cannot subtract. |
| **phase artifact directory** | phase folder, snapshot folder | Request-scoped `working/{REQ-TOKEN}/adversarial-inquiry/phase-{phase}/` storage that prevents one inquiry phase from overwriting another; each receipt references only its own phase directory. |
| **per-run artifact directory** | run folder, run output dir | When `run_id` is bound with `phase`, authoritative four artifacts live under `phase-{phase}/run-{run_id}/` so same-phase re-runs do not overwrite snapshots or mix finding-ledger lines; Slice Q ([REQ-TIED_ADVERSARIAL_INQUIRY]). |
| **metrics client attribution** | client label, tied-cli tag | Operator-facing label in MCP usage JSONL; resolved from env, `--client`, or `/dev/test/{id}` auto-detect in tied-cli; supports provenance only and never gates activation alone. |
| **Go Mode B adapter** | go-test adapter, PARSE_GO_TEST_EVIDENCE | Native Go project-input Mode B dispatch with realpath confinement; `_test.go` paths select the go-test manifest profile. |
| **C# Mode B adapter** | csharp-xunit adapter, PARSE_CSHARP_TEST_EVIDENCE | Mode B dispatch for repository-relative `.cs` test paths; manifest classifier `csharp`; framework-specific observation `provenance` (`csharp-xunit`, `csharp-nunit`, `csharp-mstest`). |
| **Statement tag binding** | S-nn tag, evidence statement binding, PARSE_STATEMENT_TAG | Mode B adapter behavior: set `observation.statementId` from test-source `S-nn` comment tags (`//` or `#`) when present, else line-local id; multi-tag comments emit one observation per id. |
| **JavaScript Mode B adapter** | javascript-vitest adapter, PARSE_JAVASCRIPT_TEST_EVIDENCE | Mode B dispatch for approved `.test.ts` / `.spec.ts` / `.test.js` / `.spec.js` and `__tests__/*` paths; manifest classifier `javascript`; framework-specific observation `provenance` (`javascript-vitest`, `javascript-jest`, `javascript-node-test`). |
| **PowerShell Mode B adapter** | powershell adapter, PARSE_POWERSHELL_TEST_EVIDENCE | Mode B dispatch for repository-relative `.ps1` test paths; manifest classifier `powershell`; observation `provenance` (`powershell-pester`, `powershell-harness` for clipboard `Test-Refusal` / `Write-CaseResult` call sites); `# S-nn` tag binding; tag-resolved call sites emit `evidenceBinding: statement_tag` (working folder `powershell-statement-tag-binding`; feedback `fb-mx19715g-topukx`). |
| **Minitest Mode B adapter** | ruby-minitest adapter, PARSE_MINITEST_ASSERTIONS | Mode B dispatch for repository-relative `.rb` test paths; manifest classifier `ruby`; observation `provenance` `ruby-minitest`; trailing `# S-nn` tag binding; tag-resolved assertions emit `evidenceBinding: statement_tag` (working folder `minitest-statement-tag-binding`; feedback `fb-mx2h18yc-c911cx`; LEAP `lp-2026-11-29T23-41-48-889Z-0019f1b65e86`; tests MT-T1..MT-T4). |
| **TIED TS dogfood study** | quality improvement ledger, ledger-first remediation | Store sub-scope under `tied-ts-dogfood-study`: selective Mode B on `mcp-server` TypeScript; single `TIED-TS-QUALITY-IMPROVEMENT-LEDGER.md` (`TS-AI-###` rows for insufficiency, address, improvement); auto-fix Tier 0–1 or sponsor_pick only. |
| **Tier 2 traceability sponsor_pick** | dogfood inventory remap, REQ architecture traceability | Post–Tier 1 LEAP on Wave 2 `MISSING_RECORD` blockers (`TS-AI-201`/`202`/`204`); working folder `tier2-traceability-sponsor-pick`. |
| **Mode B fidelity spec join** | specification id join, statement-N vs S-nn | Store follow-on after adapter tag binding: pseudo-code / orchestrator spec must emit `S-nn` ids matching evidence `statementId`; strict value match unchanged; working folder `mode-b-fidelity-spec-join`; feedback `fb-mx0jr2s0-7jzzoy` (v1 join). |
| **Tagged sidecar completeness** | double obligation statement-N, hybrid spec emission | When IMP pseudo sidecar contains any `S-nn`, completeness obligations are **only** tagged ids; untagged lines do not emit `statement-{n}` (ring P1 `fb-mx2h1asq-p4d5kx` / LEAP `lp-2026-11-29T23-41-50-394Z-fc5ab09f8814`). |
| **Specification id join** | pseudo-code S-nn extraction | Parser path that turns tagged IMPL pseudo-code lines into `FidelityStatement` rows with `id: S-nn` instead of only `statement-{lineIndex}`. |
| **Mode B fidelity A/B/C** | tag-bound match, test-only completeness, helper trace | Store follow-on after spec join: three program REQs from `fb-mx0lzfzl-0tlhdj`; working folder `mode-b-fidelity-abc`; sponsor policy `a_tag_b_testonly`. |
| **Tag-bound semantic tier** | tag_bound_semantic, advisory value match | Reliability `proofBoundary` for tag-bound direction-A **kind** mismatch after kind-class rule; value text is not compared for `evidenceBinding: statement_tag` on direction A (working folder `mode-b-fidelity-tag-kind-class`; feedback `fb-mx0nem3a-5cwple`). Distinct from strict `semantic_fidelity` for untagged evidence. |
| **Tag-bound kind-class match** | kind-class satisfaction, silent value drift | Direction A tag-bound pair satisfied when `statementId` and `kind` align; no value or order reliability for that observation; LEAP amend `REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH`. |
| **Tag-bound kind informational** | Option C, kind label mismatch | Direction A tag-bound **kind** mismatch → `informational` + `tag_bound_semantic`; does not drive `UNRELIABLE`; witness `fb-mx0p37mi-lzy37z` / working folder `mode-b-tag-bound-kind-informational`. |
| **Tag-bound polarity contradiction** | IS_TAG_BOUND_POLARITY_CONTRADICTION | Verdict-driving tag-bound kind mismatch when `statement.outcome: accept` pairs with observation polarity `reject` (Throws witness), or v1 heuristic when `outcome` unset (bare success assert on `failure` spec). |
| **Statement outcome** | outcome reject accept any | Structured spec field on `adversarial_inquiry.specification` rows; `any` skips outcome-based contradiction (e.g. S-21 no-write); orthogonal to kind. |
| **Observation polarity** | observation.polarity | C# adapter: `reject` for `Assert.Throws*` lines only; `neutral` otherwise; core `deriveObservationPolarity` fallback for Go/Ruby. |
| **Evidence locus profile test_only** | test_only Mode B, skip direction B | Orchestrator profile when production observations absent: skip `compareDirection` B; provenance `production_completeness: not_applicable_test_only`. |
| **Helper assertion unbound** | helper_assertion_unbound, untagged AssertRejected | Diagnostic when same-file helper call site lacks inheritable `// S-nn`; suppresses orphan “not in specification” for line-local statement ids. |
| **Rejection assertion chain collapse** | COLLAPSE_REJECTION_ASSERTION_CHAIN, Option B chain | C# adapter post-pass: after `var ex = Assert.Throws` tagged `S-nn`, suppress tag-bound **behavior** observations on following lines that reference `ex.` with the **same** `S-nn`; distinct tags (e.g. `S-06` throws + `S-07` message) stay separate facts; LEAP amend `REQ-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE`; witness `fb-mx0p37mi-lzy37z`. |
| **Go Mode A builder** | build_adversarial_inquiry_from_tied, from-tied builder | Ruby script emitting normalized graph/fidelity for Go and language-neutral stacks from TIED tokens, declared paths, and optional build-config; optional when Mode B suffices. |
| **reference fixture** | adversarial-inquiry-go-rootjobs | Checked-in 1787507684 / REQ-ROOTJOBS graph/fidelity + build-config for CI regression; repo-relative paths only. |
| **PSA reference fixture** | adversarial-inquiry-psa | Checked-in REQ-PSEUDOCODE_STATIC_ANALYSIS Mode A graph/fidelity + build-config aligned to DEFAULT_PROOF_BOUNDARY, read-only, and path-safety evidence. |
| **controlled fixture** | test client, sample project (for remediation) | Reproducible snapshot-bound project (e.g. client alias `1787603099`) with labeled negative/positive gate cases; fixture manifest is authoritative input only. |
| **machine close-out** | close-out pass, gate pass alone | Gate `allowed: true` plus envelope zero blocking `severity: error` gaps; distinct from process contract satisfaction. |
| **process contract** | baseline-functional close-out, honor-system checklist | Authoritative `steps[].tracking.status` plus typed `evidence_refs` for completed work; measured separately from machine close-out. |
| **tracker dual-write** | execution_evidence escape hatch, completed list only | `execution_evidence.completed` lists slugs whose `steps[].tracking.status` remains `pending`; envelope gap code `tracker_dual_write`. |
| **process grade** | process score, adherence score | Weighted 0–100 rubric from reconcile `process_grade` extension and envelope process warn gaps; bands A/B/C/D. |
| **evidence corpus** | fixture corpus, regression inputs | The controlled fixture's labeled rejection cases, valid positive reference, snapshots, and replay inputs bound to corpus-manifest.json. |
| **phase-aware activation report** | metrics activation summary | Offline analyzer view of per-phase artifact completeness plus inquiry count; phase dirs remain authoritative over root projection. |
| **activation expected identity** | expected payload, expected fields | Gate-side identity projection derived from a valid activation receipt when omitted by the caller; it does not replace receipt/artifact pairing. |
| **placeholder waiver** | empty waiver, tilde waiver | An unusable waiver value (`null`, empty string, or `~`) that must be treated as absent rather than approval evidence. |
| **minimal sub-stub disposition** | pending sub-stub at minimal | At minimal depth, `sub-adversarial-inquiry-pass` must be `not_applicable` or `waived` with rationale; `pending` fails at every gate phase. |
| **parent-child slug consistency** | sub-stub pending vs parent completed | At integrated depth, a completed auto-required parent slug cannot coexist with a pending `sub-adversarial-inquiry-pass`. |
| **open-record shape** | persistence validation, citdp write shape | Adversarial section contract enforced by `citdp_record_write` / `validateCitdpOpenRecord`; allows integrated depth without activation pre-inquiry. |
| **depth upgrade path** | minimal-to-integrated upgrade, chicken-and-egg bypass | Lawful sequence: write integrated depth with `prior_depth_tier: minimal`, run inquiry per phase, gate with pairing, then cite verification activation. |

## Naming bridge

| Concept | Storage or symbol | First-slice role |
|---|---|---|
| Project manifest | `project-manifest` | Project root, TIED base path, versions, languages, classifiers, and ignore rules. |
| Artifact snapshot | `artifact-snapshot` | Immutable revisioned inputs collected without mutation. |
| Specification state | `specification-state` | Prior/current approved behavior reconstruction. |
| Candidate finding | `candidate-finding` | Append-only observation before adjudication. |
| Finding ledger | `finding-ledger` | Append-only research record for observations and evidence revisions. |
| Fidelity audit | `fidelity-audit` | Bidirectional pseudo-code ↔ evidence analysis. |
| Composition evidence | `composition-evidence` | UI-free proof for binding seams; distinct from unit behavior. |
| Checklist evidence gate | `checklist-evidence-gate` / `validateChecklistGate` | Shared read-only progression check for Tracker, CITDP, and activation evidence. |
| Case report | `case-report` | Promoted, adjudicated finding with origin and evidence. |
| Evidence provenance | `evidence-provenance` | Deterministic commands, revisions, hashes, and artifact references. |
| Research dataset | `research-dataset` / `researchDataset` | Append-only findings, duplicate links, and case reports emitted outside audited project YAML. |
| Integrated activation evidence | `activation-evidence` | Paired metric and artifact evidence used to classify integrated activation. |
| Bounded divergence report | `divergence-report` / `ANALYZE_TRAJECTORY_DIVERGENCE` | Read-only contrast artifact from trajectory manifests; advisory proof boundary; no finding-ledger writes. `[REQ-TIED_BOUNDED_COMPOSITION]` |
| Advisory shadow comparison | `shadow-comparison.v1` / `RUN_SHADOW_COMPARISON` | Opt-in candidate contrast with `selection_authority: none`; never mutates checklist gates. `[REQ-TIED_BOUNDED_COMPOSITION]` |
| Activation artifact pairing | `activation-artifact-pairing` | Completeness check joining the inquiry metric to the four bounded artifacts. |
| Authoritative Tracker | `checklist-tracker.v1` | Per-request `steps` state consumed directly by `validateChecklistGate`; `execution_evidence.completed` is compatibility-only. |
| Tracker disposition | `tracker-disposition` | Machine-checked disposition and evidence contract for one checklist step. |
| Evidence remediation diagnostic | `tracker_sparse`, `tracker_not_authoritative`, `provenance_incomplete`, `finding_unresolved`, `warn_not_success`, `command_success_unproven`, `evidence_stale`, `tree_dirty_post_gate`, `activation_pairing_incomplete`, `sub_stub_pending`, `parent_child_inconsistent`, `waiver_invalid` | Stable checklist-gate diagnostics emitted alongside granular validation codes. |
| Prior depth tier | `prior_depth_tier` | Previous `depth_tier` used to detect a downgrade on a single CITDP snapshot. |
| Depth-change waiver | `integrated_waiver` / `depth_change_waiver` | Required fields when lowering depth mid-request. |
| Close-out inquiry waiver | `close_out_inquiry_waiver` | Documents why `close_out` has no new inquiry `run_id`. |
| Phase-aware slug set | `INTEGRATED_REQUIRED_SLUGS` | Auto-required Tracker slugs inside `validateChecklistGate`. |
| Phase artifact directory | `working/{REQ-TOKEN}/adversarial-inquiry/phase-{phase}/` | Per-phase bounded artifact storage; canonical root is reserved for the latest/close-out view. |
| Metrics client attribution | `TIED_MCP_METRICS_CLIENT` / tied-cli `--client` | JSONL client label for operator provenance; auto-detect from `project_root` under `/dev/test/{id}` when unset. |
| Go Mode A builder | `build_adversarial_inquiry_from_tied.rb` | Emits normalized graph/fidelity for Go stacks; optional `--build-config`; `--emit-mode-a` delegates envelope assembly. |
| Go Mode B fixture | `mcp-server/test/fixtures/adversarial-inquiry-go-mode-b/` | Deterministic Go divide mini-project for Mode B loader/orchestrator regression. |
| C# Mode B fixture | `mcp-server/test/fixtures/adversarial-inquiry-csharp-mode-b/` | xUnit/NUnit/MSTest mini-project cases for C# adapter and orchestrator regression (planned). |
| JavaScript Mode B fixture | `mcp-server/test/fixtures/adversarial-inquiry-javascript-mode-b/` | Vitest/Jest/node:test mini-project cases for JavaScript adapter and orchestrator regression (planned). |
| PowerShell Mode B fixture | `mcp-server/test/fixtures/adversarial-inquiry-powershell-mode-b/` | Pester + harness mini-project cases for PowerShell adapter and orchestrator regression (planned). |
| Reference fixture | `mcp-server/test/fixtures/adversarial-inquiry-go-rootjobs/` | 1787507684 REQ-ROOTJOBS pilot layout for Mode A builder regression. |
| Phase-aware activation report | `integrated_activation_complete` in metrics analyzer | Offline completeness signal combining three phase dirs and inquiry count; does not replace checklist gate receipts. |
| Activation expected identity | `activation.expected` / `expected` | Derived gate identity fields from `activation.receipt` when safe and complete. |
| Placeholder waiver | `~`, `null`, or empty waiver fields | Invalid waiver input; never satisfies a waiver contract. |
| Minimal sub-stub disposition | `sub-adversarial-inquiry-pass` at minimal depth | Must be `not_applicable` or `waived`; `pending` blocks every gate phase. |
| Parent-child slug consistency | `sub_stub_pending_while_parent_completed` | Integrated-only diagnostic when parent slugs are completed while sub-stub is pending. |
| Open-record shape | `validateCitdpOpenRecord` | Persistence-only adversarial CITDP validation; integrated depth may omit activation pre-inquiry. |
| Depth upgrade path | `prior_depth_tier: minimal` on upgrade | Auditable minimal→integrated upgrade without `upgrade_pending_inquiry` state; progression gates unchanged. |

## Evidence remediation diagnostics

The checklist evidence gate emits these stable identifiers for remediation classes. Granular
diagnostics remain alongside them so operators can locate the precise failing field or artifact.

| Diagnostic | Meaning |
|---|---|
| `activation_pairing_incomplete` | Inquiry receipt and required artifacts are missing or cannot be paired. |
| `command_success_unproven` | A claimed successful command lacks retained output, manifest, or exit evidence. |
| `evidence_stale` | Evidence is cross-phase, stale, or hash-mismatched. |
| `finding_unresolved` | A gate result or finding ledger still contains an unresolved finding. |
| `parent_child_inconsistent` | An auto-required parent step is complete while the inquiry sub-stub remains pending. |
| `provenance_incomplete` | Evidence provenance lacks required identity, command, tool, or schema fields. |
| `sub_stub_pending` | The required `sub-adversarial-inquiry-pass` step remains pending. |
| `tracker_not_authoritative` | A synthetic Tracker projection was supplied instead of the authoritative file. |
| `tracker_sparse` | Required phase-aware Tracker dispositions are absent. |
| `tree_dirty_post_gate` | Dirty or untracked paths remain at close-out. |
| `waiver_invalid` | A waiver contains placeholder or otherwise unusable approval fields. |
| `warn_not_success` | A warning-status gate result was incorrectly presented as success. |

## First-slice pseudo-code block names

| Preferred term | UPPER_SNAKE block | Owning IMPL | Role |
|---|---|---|---|
| Project manifest | `PROJECT_MANIFEST` | `[IMPL-TIED_FIDELITY_RESEARCH]` | Resolve and validate one project’s analysis boundary. |
| Candidate finding | `APPEND_CANDIDATE_FINDING` | `[IMPL-TIED_FIDELITY_RESEARCH]` | Append one deduplicable finding without interruption. |
| Artifact snapshot | `SNAPSHOT_CHANGE` | `[IMPL-TIED_FIDELITY_RESEARCH]` | Capture one change and its prior/current specification. |
| Specification state | `ANALYZE_SPECIFICATION_STATE` | `[IMPL-TIED_FIDELITY_RESEARCH]` | Distinguish specification change, implementation lag, and unresolved specification. |
| Structural analysis | `RUN_STRUCTURAL_ANALYSIS` | `[IMPL-TIED_FIDELITY_RESEARCH]` | Run TIED checks while preserving proof boundaries. |
| Fidelity audit | `AUDIT_IMPL_FIDELITY` | `[IMPL-TIED_FIDELITY_RESEARCH]` | Produce block inventory and bidirectional evidence matrices. |
| Binding analysis | `ANALYZE_BINDING_EVIDENCE` | `[IMPL-TIED_FIDELITY_RESEARCH]` | Evaluate one composition seam separately from unit behavior. |
| Case report | `PROMOTE_CONFIRMED_CASE` | `[IMPL-TIED_FIDELITY_RESEARCH]` | Link one confirmed finding without automatic REQ/ARCH/IMPL mutation. |
| Deterministic rerun | `VERIFY_DETERMINISTIC_RERUN` | `[IMPL-TIED_FIDELITY_RESEARCH]` | Confirm repeatability and duplicate-link behavior. |
| First-slice orchestration | `RUN_FIRST_SLICE` | `[IMPL-TIED_FIDELITY_RESEARCH]` | Connect validated modules through one read-only composition seam. |
| Fidelity research pilot | `RUN_FIDELITY_RESEARCH_PILOT` | `[IMPL-TIED_FIDELITY_RESEARCH]` | Connect concrete adapters through the first-slice ordering and emit bounded research-dataset records. |
| BUILD_MODE_A_FROM_TIED | `BUILD_MODE_A_FROM_TIED` | `[IMPL-TIED_ADVERSARIAL_INQUIRY_CHECKLIST]` | Emit normalized graph/fidelity for Go/non-Ruby Mode A from TIED tokens and declared paths. |
| Checklist evidence gate | `VALIDATE_CHECKLIST_GATE` | `[IMPL-TIED_CHECKLIST_GATE_ENFORCEMENT]` | Evaluate Tracker, CITDP, and activation contracts before progression. |
| Activation artifact pairing | `VALIDATE_ACTIVATION_PAIRING` | `[IMPL-TIED_CHECKLIST_GATE_ENFORCEMENT]` | Pair a successful inquiry receipt with four identity-bound artifacts. |

## Classification terms

Use these primary origin labels exactly as defined by the research plan:
`specification-change`, `implementation-lag`, `missing-specification`,
`vocabulary-to-REQ-translation-defect`, `REQ-to-ARCH-defect`,
`ARCH-to-IMPL-defect`, `IMPL-reliability-defect`,
`IMPL-completeness-defect`, `IMPL-to-test-defect`, `IMPL-to-code-defect`,
`binding-composition-defect`, `CITDP-defect`, `LEAP-process-defect`,
`documentation-defect`, and `environment-external-defect`.

## Social and community research

Outreach and public hypothesis tests use the same **proof boundary** discipline as formal fidelity research, but they do not substitute community engagement for measured evidence.

| Preferred | Avoid | Notes |
|---|---|---|
| **operational hypothesis** | proven methodology, scientific result | Tentative claim with falsification criteria; distinct from confirmed finding or case report |
| **community falsification experiment** | Reddit poll, engagement metric | Smallest bounded test a reader or team can run without full TIED adoption |
| **publishable outreach artifact** | marketing post, proof announcement | Public-facing invitation to criticize the hypothesis; not an evidence corpus |
| **social research pass** | fidelity pilot | Documentation-only planning (e.g. refine-plan for outreach); no behavior change |

## Claims and evidence review

Read-only evaluation of a **frozen claim surface** against bounded static evidence. Claims are
assertions derived from or supplied alongside TIED material; they are **not** `[REQ-*]` records.
Artifacts live under `working/{SCOPE}/claims-evidence-review/` and must never share the
adversarial-inquiry `finding-ledger.jsonl`.

| Preferred | Avoid | Notes |
|---|---|---|
| **claim record** | seller claim, REQ alias | One assertion row with id, text, source, scope; distinct from **event claim** (webhook) and **operational hypothesis** |
| **claim surface** | assertion inventory | Frozen `claim-surface.v1` input; not audited project YAML |
| **claim disposition** | verdict, confirmed | `shown` \| `unsettled` \| `not_examined`; not lifecycle `confirmed` until human promotion |
| **demonstrated gap** | materiality score | Evidence-backed gap within the frozen claim surface only |
| **unresolved exposure** | residual risk (alone) | Claim still open after bounded search; distinct from post-control **residual risk** |
| **unsettled question** | evidence-gap ticket | Append-only sponsor/operator follow-up backlog row |
| **independent check record** | blind retest log | Second reviewer or retest disagreement; append-only |
| **observation outside claim surface** | unclaimed finding | Append-only; does not auto-enter claim disposition |

**Non-implication rules:** `not_examined` ⇏ defect; `unsettled` ⇏ confirmed finding; `shown` ⇏
runtime correctness; ledger append ⇏ LEAP ⇏ REQ mutation.

**Traceability:** [REQ-TIED_CLAIMS_EVIDENCE_REVIEW](../requirements/REQ-TIED_CLAIMS_EVIDENCE_REVIEW.yaml) ·
[ARCH-TIED_CLAIMS_EVIDENCE_REVIEW](../architecture-decisions/ARCH-TIED_CLAIMS_EVIDENCE_REVIEW.yaml) ·
[IMPL-TIED_CLAIMS_EVIDENCE_REVIEW](../implementation-decisions/IMPL-TIED_CLAIMS_EVIDENCE_REVIEW.yaml)

| Preferred term | UPPER_SNAKE block | Role |
|---|---|---|
| Claim surface generation | `GENERATE_CLAIM_SURFACE_FROM_TIED` | Map TIED tokens to claim rows |
| Evidence stubs | `EMIT_EVIDENCE_STUBS` | Static stub paths and validator templates |
| Claim surface freeze | `FREEZE_CLAIM_SURFACE` | Immutable snapshot reference |
| Evidence collection | `COLLECT_CLAIM_EVIDENCE` | Bounded static reads and provenance |
| Disposition | `CLASSIFY_CLAIM_STATUS` | shown / unsettled / not_examined plus gap dimensions |
| Proof boundary | `RECORD_PROOF_BOUNDARY` | Canonical boundary on every row |
| Profile run | `RUN_CLAIMS_EVIDENCE_REVIEW` | MCP/CLI orchestration |
| Pilot run | `RUN_CLAIMS_EVIDENCE_PILOT` | tied-generated fixture orchestration |

## Checklist integration

Adversarial inquiry extends `[PROC-AGENT_REQ_CHECKLIST]` through existing step slugs and the
`sub-adversarial-inquiry-pass` sub-procedure — no second process token. Canonical checklist:
`tied-bundle/docs/agent-req-implementation-checklist.yaml`.

| Step slug | Integration role |
|---|---|
| `session-bootstrap` | PRELOAD this glossary and `quality-assurance.md` when work touches fidelity or obligation evidence |
| `translate-sponsor-intent` | Anti-examples, ambiguity probes, unchanged-behavior checklist |
| `change-definition` | Counterexamples and falsification questions for success criteria |
| `impact-discovery` | First-divergence hypotheses; obligation inventory; proof-boundary class per matrix row |
| `author-requirement` | Positive and negative (counterexample) case per satisfaction criterion |
| `author-architecture` | REQ criterion → ARCH constraint mapping; invalid-state analysis |
| `catalog-pseudocode-contracts` | Closed failure/state/ordering/termination catalog per block |
| `flag-insufficient-specs` | Counterexample-derived flags → finding ledger; CALL `sub-adversarial-inquiry-pass` (`phase: pre_implementation`) |
| `flag-contradictory-specs` | Contradiction counterexamples → finding ledger; CALL sub-procedure (`structural`) |
| `gate-pseudocode-validation` | CALL `sub-adversarial-inquiry-pass` (`phase: pre_implementation`); no runtime claim |
| `risk-assessment` | Adversarial depth tier; strict-eligibility prerequisites when blocking desired |
| `test-strategy` | Independent oracle sources; bounded command rows when profile-triggered |
| `unit-test-red` | Fault matrix row with expected failure reason |
| `unit-test-green` | Bidirectional adapter check (warn-only → `sub-leap-micro-cycle`) |
| `three-way-alignment-unit` | Bidirectional adapter check; CALL sub-procedure (`phase: verification`) |
| `composition-integration` | Binding-local adversarial cases; controlled fault injection rows |
| `verification-gate` | Full fidelity matrix; CALL sub-procedure (`phase: verification`); scoped blocking when strict-eligible |
| `sync-tied-stack` | LEAP only for **confirmed** findings (not observed-only) |
| `traceable-commit` | Evidence provenance, open findings, waivers, proof boundaries; CALL sub-procedure (`phase: close_out`) |
| `persist-citdp-record` | Pilot evidence when gate policy is strict-candidate or strict-approved |
| `sub-adversarial-inquiry-pass` | Binds `SELECT_ADVERSARIAL_INQUIRY_DEPTH` → `MAP_ADVERSARIAL_OBLIGATIONS` → `EVALUATE_ADVERSARIAL_FINDINGS` → `ROUTE_UNRESOLVED_CRITICAL_FINDINGS` → `PERSIST_WORKING_ARTIFACTS` |

Working artifacts persist under `working/{REQ-TOKEN}/adversarial-inquiry/`.
When `activation.phase` is present, the **phase artifact directory**
(`working/{REQ-TOKEN}/adversarial-inquiry/phase-{phase}/`) is the
authoritative pairing location; the four root files are a latest/close-out
convenience projection only and never satisfy another phase's pairing. See
[`docs/adversarial-inquiry-adoption.md`](../../docs/adversarial-inquiry-adoption.md).

## Alphabetical index

| Term | Section |
|---|---|
| **claim disposition** | Claims and evidence review |
| **claim record** | Claims and evidence review |
| **claim surface** | Claims and evidence review |
| **community falsification experiment** | Social and community research |
| **demonstrated gap** | Claims and evidence review |
| **independent check record** | Claims and evidence review |
| **observation outside claim surface** | Claims and evidence review |
| **unsettled question** | Claims and evidence review |
| **unresolved exposure** | Claims and evidence review |
| **operational hypothesis** | Social and community research |
| **publishable outreach artifact** | Social and community research |
| **social research pass** | Social and community research |
| activation artifact pairing | Preferred terms vs synonyms |
| activation_pairing_incomplete | Evidence remediation diagnostics |
| command_success_unproven | Evidence remediation diagnostics |
| close-out inquiry waiver | Preferred terms vs synonyms |
| depth-change waiver | Preferred terms vs synonyms |
| phase-aware slug set | Preferred terms vs synonyms |
| phase artifact directory | Preferred terms vs synonyms |
| activation expected identity | Preferred terms vs synonyms |
| Authoritative Tracker | Preferred terms vs synonyms |
| placeholder waiver | Preferred terms vs synonyms |
| prior depth tier | Preferred terms vs synonyms |
| artifact snapshot | Naming bridge |
| candidate finding | Preferred terms vs synonyms |
| case report | Naming bridge |
| checklist evidence gate | Preferred terms vs synonyms |
| composition evidence | Naming bridge |
| divergent edge | Preferred terms vs synonyms |
| evidence remediation diagnostic | Naming bridge |
| evidence_stale | Evidence remediation diagnostics |
| evidence provenance | Preferred terms vs synonyms |
| evidence chain profile | Preferred terms vs synonyms |
| evidence chain statistics report | Preferred terms vs synonyms |
| evidence-chain profile depth | Preferred terms vs synonyms |
| first-slice orchestration | Pseudo-code block names |
| fidelity audit | Naming bridge |
| fidelity finding | Preferred terms vs synonyms |
| fidelity research pilot | Preferred terms vs synonyms |
| finding_unresolved | Evidence remediation diagnostics |
| finding lifecycle | Preferred terms vs synonyms |
| finding ledger | Naming bridge |
| human research profile | Preferred terms vs synonyms |
| identity-bound activation | Preferred terms vs synonyms |
| integrated activation evidence | Preferred terms vs synonyms |
| integrated agent profile | Preferred terms vs synonyms |
| origin layer | Preferred terms vs synonyms |
| parent_child_inconsistent | Evidence remediation diagnostics |
| proof boundary | Preferred terms vs synonyms |
| provenance_incomplete | Evidence remediation diagnostics |
| project manifest | Naming bridge |
| research dataset | Naming bridge |
| read-only research profile | Preferred terms vs synonyms |
| RUN_FIDELITY_RESEARCH_PILOT | Pseudo-code block names |
| specification state | Preferred terms vs synonyms |
| sub_stub_pending | Evidence remediation diagnostics |
| successful control change | Preferred terms vs synonyms |
| control project | Preferred terms vs synonyms |
| historical defect proxy | Preferred terms vs synonyms |
| Tracker disposition | Preferred terms vs synonyms |
| tracker_not_authoritative | Evidence remediation diagnostics |
| tracker_sparse | Evidence remediation diagnostics |
| tree_dirty_post_gate | Evidence remediation diagnostics |
| VALIDATE_ACTIVATION_PAIRING | Pseudo-code block names |
| waiver_invalid | Evidence remediation diagnostics |
| warn_not_success | Evidence remediation diagnostics |
