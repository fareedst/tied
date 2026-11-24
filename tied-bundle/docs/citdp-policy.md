# CITDP record policy: when to create vs skip

**Audience**: Teams using `[PROC-AGENT_REQ_CHECKLIST]` and the `persist-citdp-record` step. Process anchor: `tied-bundle/docs/processes.md` § `[PROC-CITDP]`.

This file is **project-owned**. After `tied-install.sh`, it lives at `tied-bundle/docs/citdp-policy.md` in client workspaces. Adjust the bullets below for your team; the checklist references this path for “create vs skip” decisions.

## Default: persist

**Create** a CITDP YAML record under `tied-project/citdp/` (see checklist for naming) when the work is **behavior-changing** on an existing codebase: new or altered runtime paths, APIs, security, data, configuration, or anything that would change what you test or how you roll back. For every persisted behavior-changing record, select the applicable assurance profiles before REQ/ARCH/IMPL design and include a quality evidence matrix.

## Reasonable skips

You may **skip** a full CITDP file when all of the following hold:

- The change does **not** alter behavior under test (e.g. typo in comments, pure formatting, non-executable docs with no TIED token or traceability impact).
- Risk is negligible and the commit message (or PR description) is enough audit trail for your process.
- The team explicitly treats the session as a **throwaway spike** and accepts that history will be thinner.

If you skip when the default would be “persist,” record that decision briefly (commit body, ticket, or team norm) so reviewers know it was intentional.

## Quality evidence matrix

The matrix is risk-triggered rather than universal. Each quality attribute or selected profile records:

- `applicability` (`applicable`, `not_applicable`, or `accepted_risk`) and a rationale;
- risk, bounded scenarios, and abuse cases when a relevant boundary exists;
- evidence method, exact command or test, threshold, result, owner, limitation, and evidence provenance;
- waiver, owner, and expiry for an unmet obligation or accepted residual risk.

At minimum consider `baseline-functional`; select external-input/security, data-integrity/migration, stateful-reliability, performance/scale/cost, user-facing/accessibility, regulated/privacy, and AI-enabled profiles only when their triggers are present. `tied_validate_consistency` is evidence of TIED artifact and traceability integrity only; it is not proof of runtime security, performance, usability, compliance, resilience, privacy, or product correctness.

## Adversarial inquiry depth

For every behavior-changing CITDP record, populate `risk_analysis.adversarial_inquiry.depth_tier`
with one of:

- `minimal`: record manual counterexamples and falsification questions; no MCP inquiry is required.
- `integrated`: run the checklist inquiry pass with explicit scope and advisory policy, invoke
  `tied_adversarial_inquiry_run` when MCP is available, and persist the bounded report, finding
  ledger, gate result, and evidence provenance under `working/{REQ-TOKEN}/adversarial-inquiry/`.
- `strict_candidate`: prepare the same bounded evidence plus negative controls, deterministic
  execution, proof boundaries, waiver ownership and expiry, and pilot evidence. This remains
  warn-only until strict eligibility and explicit human approval are recorded.

Keep `research_profile`, `assurance_profile`, and `gate_policy` separate. The default depth for
behavior-changing work is `minimal`; selecting `baseline-functional` does not silently activate
integrated inquiry. A tool call without the required bounded artifacts is incomplete activation.
Observed findings remain outside canonical TIED YAML and do not trigger LEAP until confirmed.

### Eligibility triggers and integrated waiver

When behavior-changing work matches an eligibility trigger (external input, auth, network,
persistence, strict close-out — see `docs/integrated-activation-checklist-enforcement-plan.md`
§7), default `depth_tier` is `integrated`. Selecting `minimal` on triggered work requires
**sponsor confirmation** recorded as `risk_analysis.adversarial_inquiry.integrated_waiver` with
real `owner`, `expiry`, `rationale`, and `approval` values. Agents must not silently waive
integrated on triggered work; placeholder (`~`), empty, or incomplete waiver fields block
progression at `risk-assessment` and at every checklist gate phase.

Record matched triggers at `risk-assessment` in
`risk_analysis.adversarial_inquiry.eligibility_triggers_matched` (string array). When
this array is non-empty and `depth_tier` is `minimal` without a complete
`integrated_waiver`, `tied_checklist_gate_validate` emits the warn-only diagnostic
`minimal_depth_missing_waiver`. Under `gate_policy: advisory` the diagnostic does not
block progression; it is distinct from `depth_downgrade_requires_waiver`.

## Shared progression gate

Behavior-changing workflows use the same fail-closed gate at
`pre_implementation`, `verification`, and `close_out`. Tracker dispositions
are limited to `pending`, `completed`, `not_applicable`, and `waived`;
`completed` requires evidence, `not_applicable` requires policy and rationale,
and `waived` requires owner, expiry, approval, and residual risk. A loop-back
clears dependent downstream dispositions and evidence before re-entry.

At `integrated` depth, activation is valid only when a successful
`tied_adversarial_inquiry_run` receipt is paired with
`obligation-report.json`, `finding-ledger.jsonl`, `gate-result.json`, and
`evidence-provenance.json`; request, project, run, phase, scope, and artifact
hashes must match. Missing, malformed, stale, or unjustified process evidence
blocks progression even when the inquiry policy is advisory.

### Waiver field hygiene

Unused waiver maps (`integrated_waiver`, `depth_change_waiver`,
`close_out_inquiry_waiver`) should be **omitted** or set to **`null`**. Never
use tilde (`~`) or empty strings as placeholder waiver values — the checklist
evidence gate treats those as absent and will not accept them as valid waivers.
When a waiver applies, every required field must contain a real value (owner,
expiry, rationale, approval, and `referenced_verification_run_id` for
close-out inquiry waivers).

At `integrated` depth, `activation.expected` may be omitted from gate payloads
when `activation.receipt` carries a complete identity (including matching
`scope_hash`); the gate derives expected from the receipt and still requires
artifact pairing.

At `minimal` depth, `sub-adversarial-inquiry-pass` must be `not_applicable` or
`waived` with rationale — **`pending` fails** at every gate phase.

### Open-record persistence vs progression gates

`citdp_record_write` validates the **open-record shape** for persistence only.
It is not a substitute for `tied_checklist_gate_validate`. At `integrated`
depth, activation may be omitted while the request is pre-inquiry; upgrading
from an on-disk `minimal` record requires `prior_depth_tier: minimal`. Partial
or malformed activation is rejected when supplied. Verification and close-out
gates still require paired inquiry evidence. See
`docs/adversarial-inquiry-adoption.md` § Depth upgrade path.

## Residuality analysis attach pattern (optional)

When a behavior-changing or analysis CITDP record used the residuality pilot workflow, attach discovery artifacts under `working/{change_id}/pilot/` — do **not** treat worksheets or an incidence matrix as canonical REQ/ARCH/IMPL.

Populate optional `risk_analysis.residuality_analysis` on the **working** CITDP YAML (or persisted record when the team promotes the pattern):

- `applied`: `true`, `false`, or `not_applicable`
- `baseline_ref`, `worksheet_dir`, `incidence_matrix_ref`, `classification_ledger_ref`, `validation_stressor_set_ref`, `gap_list_ref`, `limitations_ref` — paths relative to repository root
- `pilot_req_tokens`: read-only analysis targets (product REQ tokens), when applicable
- `dispositions_summary`: counts from W2 classification (discovery only until reviewed LEAP)
- `proof_boundary`: discovery aids runtime claims only when backed by tests and verified stack rows

Working-folder change IDs may use **`PLAN-*`** (methodology/analysis plans) or **`REQ-*`** (product change requests). Request-evidence envelope tools accept both prefixes when the matching folder exists under `working/`.

Normative methodology: `docs/tied-residuality-analysis-plan.md`. Machine validation of optional stressor records: `[REQ-RESIDUALITY_STRESSOR_RECORD_VALIDATION]` / MCP `stressor_residue_record_validate`.

## Middle ground

For small but real behavior changes, some teams still want a **short** CITDP record (minimal fields) rather than skipping entirely. That is valid if your validators and reviewers agree.

After `tied-install.sh`, use the layout in **`./tied-bundle/docs/citdp-record-template.yaml`** when creating `tied-project/citdp/CITDP-{change_request_id}.yaml` (see **persist-citdp-record** in `agent-req-implementation-checklist.yaml`).

Ordered verification command batteries use **`evidence.command_seq`** (not `commands`); see `detail-files-schema.md` § CITDP ordered command batteries and [REQ-CITDP_ORDERED_LIST_KEYS].

## Hinge fields

A **hinge field** is a CITDP map that is simultaneously measurement for the agent and consent for the sponsor/reviewer. When present (non-null), require:

- `owner`
- `approval` or `review_status`
- one of `evidence_path`, `evidence_ref`, `referenced_verification_run_id`, or `rationale`
- `expiry` when time-bounded (e.g. residual risk with `summary`)

Placeholder values (`~`, empty strings) are invalid. The checklist gate emits `hinge_field_incomplete:<dotted.path>` — **warn-only** under `gate_policy: advisory`; **blocking** under `strict-candidate` or `strict-approved`. Instances include adversarial inquiry waivers, `completion_criteria.strict_approval`, BBCE `shared_code_justification`, residual risk, and `disjoint_verifier_waiver`. See `tied-project/vocab/sponsor-agent-relationship.md`.

## Executable behavioral contract literacy

Behavior-changing CITDP records should state an **executable behavioral contract** in `change_definition`: the RED test or client acceptance path that proves sponsor intent before large agent codegen, and which zones remain **markdown-only tacit** (wiki spec, chat brief) until a running check exists. Pair acceptance/BDD **product plane** literacy with TIED **token + pseudo-code + gates**—do not treat acceptance green as **`tied_verify`**. Use [farley-executable-spec-compose.md](farley-executable-spec-compose.md) and the [executable-spec operator checklist](../../tied-project/working/REQ-TIED_FARLEY_EXECUTABLE_SPEC_WAVE3/executable-spec-operator-checklist.md); pair [AI-SDLC factory × TIED](../../docs/comparisons/ai-sdlc-atdd-software-factory-vs-tied.md) for protected-spec mechanics. Label Farley-reported course narratives **`not_measured`**. **No new required YAML keys in v1.**

## Dual contract literacy (procedure vs specification)

Behavior-changing CITDP records should state **dual contract** in `change_definition`: which harness surfaces are **procedure** (AGENTS.md, bundled skills, prompt-type invocation) versus **specification** (REQ/ARCH/IMPL YAML, IMP **essence_pseudocode**, tests, **`tied_checklist_gate_validate`** receipts). Name **markdown-only tacit** zones (chat brief, wiki intent) until a RED test or gate exists. Do not treat client eval pass rates or skill growth as **`tied_verify`**. Use [breunig-prompt-debt-compose.md](breunig-prompt-debt-compose.md), [prompt-debt-client-eval-playbook.md](prompt-debt-client-eval-playbook.md), and the [prompt-debt operator checklist](../../tied-project/working/REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3/prompt-debt-operator-checklist.md); pair [Farley compose](farley-executable-spec-compose.md) for acceptance-plane siblings and [harness trace observation loop](harness-trace-observation-loop.md) for eval-adjacent rows **14–15**. Label Breunig-reported essay narratives **`not_measured`**. **No new required YAML keys in v1.**

## Goal-aligned scope literacy

Behavior-changing CITDP records should state **goal-aligned scope** in `change_definition`: what single REQ or checklist item the agent session optimizes, and which **tacit context** zones (sponsor taste, client KPI, brand limits — **LangChain-reported** examples) sit outside written IMPL until charter/selection lane or vocab RECORD captures them. Batch review like a **motion** (one tracker slug batch), not per-file micro-scope. Use [goal-engineering-feedback-scope-compose.md](goal-engineering-feedback-scope-compose.md) and the [goal-aligned scope operator checklist](../../tied-project/working/REQ-TIED_LANGCHAIN_GOAL_ENGINEERING_WAVE3/goal-aligned-scope-operator-checklist.md); pair [LangChain harness × TIED](../../docs/comparisons/langchain-harness-engineering-vs-tied-agent-management.md) for trace loops. Label vendor KPI narratives **`not_measured`**. **No new required YAML keys in v1.**

## Factory profile literacy

Behavior-changing CITDP records should list **factory invariants** beside in-scope proof when multi-skill or subagent sessions apply: expected skill/subagent order, fork vs inline boundaries, and where **harness PASS** lines differ from **`tied_verify`** or gate receipts. Name duplicate-work risks visible only in traces or profiles (**Furmanov-reported** literacy). Use [furmanov-factory-profile-compose.md](furmanov-factory-profile-compose.md) and the [factory profile operator checklist](../../tied-project/working/REQ-TIED_FURMANOV_FACTORY_PROFILE_WAVE3/factory-profile-operator-checklist.md); pair [harness trace observation loop](harness-trace-observation-loop.md). **check-trace**-style skills are harness-adjacent—not **`tied_checklist_gate_validate`**. Label Furmanov token metrics **`not_measured`**. **No new required YAML keys in v1.**

## Intent vs verify literacy

Behavior-changing CITDP records should separate **intent** (declared PLAN slices, checklist items, IMPL PRE/POST) from **verify** (green tests, gate JSON, `verification-evidence-manifest.v1.json` `commands[]` when a working folder is closed). Name **observably dead** risks beside in-scope TIED proof—green chat, consistency pass, or stub capture without receipts. Use [hackernoon-observability-contract-compose.md](hackernoon-observability-contract-compose.md) and the [intent-verify operator checklist](../../tied-project/working/REQ-TIED_HACKERNOON_OBSERVABILITY_CONTRACT_WAVE3/intent-verify-operator-checklist.md); pair [governance-sensing-proof-boundary-compose.md](governance-sensing-proof-boundary-compose.md) for organizational blind spots. Opt-in close-out checks use `implement-complete-receipt-contract.mjs`—**not** a substitute for **`tied_checklist_gate_validate`**. Label HackerNoon fleet metrics **`not_measured`**. **No new required YAML keys in v1.**

## Odourless zones literacy

Behavior-changing CITDP records should name **odourless zones** in `change_definition`: harms that may be real but have **no default sensor** in current TIED reporting (vendor model drift, production traffic, board comfort, cropped enterprise ontologies). List those beside **in-scope** TIED proof (tests, gate receipts, YAML consistency, evidence envelopes). Use [governance-sensing-proof-boundary-compose.md](governance-sensing-proof-boundary-compose.md) and the [odourless zones operator checklist](../../tied-project/working/REQ-TIED_OPEN_GOVERNANCE_SENSING_WAVE3/odourless-zones-operator-checklist.md); label OpenGovernance-reported or organizational metrics **`not_measured`** unless a separate evaluation cohort is enrolled. **No new required YAML keys in v1.**

## Law-file proof-class literacy

Behavior-changing CITDP records that touch **client** law files (`LAWS.bend`, `PROOF.bend`, or similar) or other **external proof checkers** should name the **proof class** in `change_definition`: checker-backed theorem discharge vs empirical tests vs **`tied_checklist_gate_validate`** receipts. Use [tests-vs-checker-backed-claims.md](tests-vs-checker-backed-claims.md) (§ Law files and productized proof gates) and the [law-file proof-class operator checklist](../../tied-project/working/REQ-TIED_BEND_PROOF_LAWS_WAVE3/law-file-proof-class-operator-checklist.md). Label **Bend-reported** product metrics **`not_measured`**. **`bend PROOF.bend` does not replace** checklist gates for stdd methodology work. **No new required YAML keys in v1.**

Behavior-changing CITDP records should name **harness claim provenance** in `change_definition`: which statements are **Tier B** agent/harness synthesis, which are **MCP-read** (named tool output cited in prose), and which are **TIED-existing** gate, test, or consistency evidence. Do not treat comparison paraphrase or session summary as implement-complete proof. Use [defragment-provenance-labels-compose.md](defragment-provenance-labels-compose.md) and the [provenance labels operator checklist](../../tied-project/working/REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3/provenance-labels-operator-checklist.md); label DeFragment-reported or RGEM outreach **`not_measured`** for effectiveness unless a cohort is scoped. **No new required YAML keys in v1.**

Behavior-changing CITDP records should also **partition provable vs attributed** claims in `change_definition`: which statements are **recomputable by anyone** (lint/consistency output, executed tests, gate JSON) vs **judgment or policy** (sponsor sign-off, REQ semantics, observations). Do not treat attributed comfort as provable safety. Use [provable-attributed-proof-boundary-compose.md](provable-attributed-proof-boundary-compose.md) and the [provable-attributed operator checklist](../../tied-project/working/REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3/provable-attributed-operator-checklist.md); label Hide-This-reported supply-chain ideas **`not_measured`** unless client scope enrolls proof. **No new required YAML keys in v1.**

## References

- `tied-bundle/docs/processes.md` § `[PROC-CITDP]` (especially step 8 — persistence).
- `tied-bundle/docs/agent-req-implementation-checklist.md` — `persist-citdp-record` and earlier CITDP-style steps.
- At repository root, `docs/leap-tied-citdp-costs-and-benefits.md` expands on tradeoffs (not always mirrored under `tied-bundle/docs/`).
