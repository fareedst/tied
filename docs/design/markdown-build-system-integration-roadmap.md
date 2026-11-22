# Roadmap: Integrating Build-System Semantics into Agent-Generated Markdown

**Purpose:** Evolve ordinary Markdown documents produced by coding agents into documents that can also specify, plan, execute, and verify work with the discipline of a build system.

**Guiding direction:** Preserve Markdown as the human-facing medium for reasoning, alternatives, explanations, decisions, and instructions. Introduce a progressively more rigorous *authoritative subset* whose meaning is sufficiently explicit for tools to interpret. Do not require all prose to become executable.

**Scope:** The term *build system* is used broadly: work may compile software, run tests, generate artifacts, configure environments, modify repositories, or invoke agents and external tools. Not every action is inherently deterministic or idempotent; the specification must identify where such guarantees hold and where controls are needed.

## Target operating model

A completed system separates six concerns:

1. **Narrative:** Why the work matters; relevant context, alternatives, and explanation.
2. **Authority:** Which requirements, decisions, and task definitions are currently binding.
3. **Contracts:** Desired states, inputs, outputs, prerequisites, permitted effects, and verification conditions.
4. **Planning:** Interpretation of contracts into a dependency graph and an execution proposal.
5. **Execution:** Controlled operations performed under explicit context, permissions, and policies.
6. **Evidence:** Observed outcomes, provenance, execution history, and proof of satisfied contracts.

A document may contain all six perspectives, but they must not be confused. In particular, prose is not executable merely because it uses imperative language, and an agent's assertion is not proof of a satisfied state.

---

## Phase 1 — Structured Markdown

**Goal:** Make authoritative instructions identifiable without restricting ordinary agent discussion.

**Capabilities**

- **Separate content roles.** Distinguish exploration, proposals, decisions, task definitions, and evidence. Readers and tools should be able to tell which text is informative and which establishes obligations.
- **Give tasks stable identities.** Assign unique identifiers that survive heading renames, prose edits, and document reorganization; do not use position in the file as identity.
- **State intended outcomes.** Express what should be true when a task is complete, rather than only what an agent should attempt.
- **Establish consistent headings and fields.** Choose recognizable Markdown conventions that agents can produce repeatedly, while keeping descriptions readable without specialized tooling.
- **Identify unresolved issues.** Label open questions and unapproved proposals so they cannot be mistaken for settled instructions.
- **Define an authority rule.** Specify how a current decision supersedes an earlier proposal or obsolete instruction; retain history without giving it competing force.

**Deliverables:** A lightweight authoring guide, a standard task outline, a content-role vocabulary, and a small set of annotated example documents.

**Completion criteria:** A human reviewer can reliably identify every actionable task, its unique ID, its desired state, and whether the instruction is authoritative. No execution engine is required.

## Phase 2 — Formal Task Contracts

**Goal:** Make actionable sections understandable without relying on nearby narrative or undocumented assumptions.

**Capabilities**

- **Declare task inputs.** Identify files, parameters, settings, dependency artifacts, and relevant external conditions; distinguish required from optional inputs.
- **Declare outputs and effects.** Identify generated artifacts, modified state, and externally visible consequences. Treat an API call or database change differently from a local file output.
- **Express prerequisites.** Reference prior tasks, required tools, environmental capabilities, and states that must hold before an action is eligible.
- **Define an action binding.** Describe the intended operation and, where appropriate, connect it to a script, tool, command, or agent instruction without presuming that every task is executable yet.
- **Specify success and failure.** Provide observable completion conditions, unacceptable outcomes, and what counts as incomplete or unknown.
- **Classify repeatability.** State whether the task is naturally idempotent, requires a state check, has compensating operations, or must not be retried automatically.
- **Constrain execution context.** Declare relevant paths, platforms, working directories, permissions, and resource assumptions. Keep credentials as references, not plaintext in Markdown.

**Deliverables:** A task-contract vocabulary, examples for file-producing and state-changing tasks, and explicit treatment of unknown or non-repeatable actions.

**Completion criteria:** An independent reviewer can determine the task's intended state, required inputs, potential side effects, and verification method from its contract alone.

## Phase 3 — Validation and Consistency

**Goal:** Detect ambiguity, incompleteness, and contradiction before planning or execution.

**Capabilities**

- **Validate document structure.** Check recognized content roles, required task fields, identifier uniqueness, field types, and supported contract versions.
- **Resolve internal references.** Report dangling task IDs, invalid prerequisite references, and ambiguous links to requirements or decisions.
- **Detect incompatible statements.** Flag conflicting authoritative decisions, mutually exclusive constraints, and contradictory expected outputs.
- **Assess contract completeness.** Identify goals that cannot be verified, actions with undeclared effects, and dependencies that lack clear satisfaction conditions.
- **Distinguish severity.** Separate fatal errors, actionable warnings, and advisory suggestions; do not let mere stylistic differences block valid work.
- **Produce actionable diagnostics.** Reference exact task IDs and Markdown locations, explain the violated rule, and suggest a correction without silently changing authoritative content.
- **Support incremental adoption.** Allow narrative-only documents and partial drafts to remain readable while clearly reporting that they are not yet executable.

**Deliverables:** A document validator, diagnostic categories, compatibility rules, and positive/negative example cases.

**Completion criteria:** The validator produces reproducible results, identifies known malformed contracts, and never interprets ambiguous prose as an executable command.

## Phase 4 — Dependency Graph and Execution Planning

**Goal:** Convert validated task contracts into a clear model of required work.

**Capabilities**

- **Build the dependency graph.** Resolve task-to-task and task-to-artifact prerequisites into an inspectable directed graph.
- **Detect cycles and unreachable targets.** Reject unsatisfiable dependencies and explain the chain that prevents a requested target from being achieved.
- **Support target selection.** Allow a user or agent to request one named goal, a group of goals, or an entire workflow.
- **Distinguish dependency meanings.** Separate ordering-only prerequisites from prerequisites that contribute outputs or state to downstream work.
- **Derive execution order.** Generate a topologically valid sequence and identify work that might run concurrently, without committing to actual execution.
- **Expose plan reasoning.** Explain why each task is included, which tasks are prerequisites, and what information remains unresolved.
- **Provide a dry-run view.** Produce a stable, human-reviewable plan that has no side effects.

**Deliverables:** A graph representation, target resolver, cycle diagnostics, and a dry-run plan report.

**Completion criteria:** For any valid requested target, the system can describe the complete prerequisite closure and a legal execution order without running actions.

## Phase 5 — State Awareness and Incremental Work

**Goal:** Determine which planned tasks actually need work to establish their declared states.

**Capabilities**

- **Inspect current state.** Use declared checks to observe files, artifacts, configuration, service state, or external conditions relevant to a task.
- **Define freshness.** Compare relevant inputs and previous outputs using appropriate evidence: existence, timestamps, hashes, versions, or domain-specific checks.
- **Classify task state.** At minimum distinguish satisfied, needs work, blocked, and indeterminate; do not treat missing evidence as success.
- **Track invalidation.** Determine when changed inputs, changed contracts, or unsatisfied prerequisites make prior results stale.
- **Prefer reconciliation over repetition.** Skip already-satisfied tasks or choose a corrective action based on observed state rather than blindly rerunning commands.
- **Handle uncertain or irreversible operations.** Require explicit policy when a state cannot be inspected reliably or an operation cannot be safely repeated.
- **Explain decisions.** Report why a task is skipped, rerun, blocked, or deferred, with references to the checks that informed the decision.

**Deliverables:** A state-inspection interface, freshness rules, invalidation model, and an annotated plan showing required versus skipped work.

**Completion criteria:** Running planning twice against unchanged inputs and verified outputs produces the same required-work decision; uncertainty remains visible rather than being guessed away.

## Phase 6 — Controlled Execution

**Goal:** Execute eligible tasks through a bounded, observable, policy-driven engine.

**Capabilities**

- **Bind actions to executors.** Support shell commands, scripts, local tools, and later agent operations through explicit adapters and input/output contracts.
- **Establish execution context.** Control working directory, arguments, environment, platform requirements, file access, and permitted capabilities.
- **Enforce prerequisite gates.** Run actions only when dependencies and required approvals are satisfied.
- **Manage scheduling.** Implement sequencing, concurrency limits, resource locks, timeouts, and cancellation semantics.
- **Apply failure policies.** Define when execution stops, continues on independent branches, retries transient failures, or requests intervention.
- **Constrain side effects.** Classify destructive, privileged, networked, or externally consequential operations and require appropriate authorization.
- **Separate command success from task success.** An exit code of zero may indicate that an action completed; the task still requires verification against the desired state.

**Deliverables:** An execution engine, executor adapters, execution-context model, approval gates, and basic logs.

**Completion criteria:** The engine can safely run a small multi-task workflow with dependencies, cancellation, bounded concurrency, and clear failure propagation.

## Phase 7 — Verification and Evidence

**Goal:** Make satisfaction of declared task states independently demonstrable.

**Capabilities**

- **Turn verification into checks.** Bind completion criteria to tests, assertions, artifact inspection, state queries, or a defined review procedure.
- **Record observed results.** Capture what was checked, what was observed, whether the criterion passed, and which task version it applies to.
- **Associate provenance.** Connect evidence to the exact relevant inputs, outputs, environment, executor, and verification procedure.
- **Support multiple evidence types.** Distinguish automated proof, external attestations, and human approval; do not present them as equivalent.
- **Identify stale evidence.** Invalidate a previous pass if the contract, underlying inputs, environment assumptions, or verification logic changes materially.
- **Handle partial success.** Represent failed, incomplete, unverified, and satisfied states separately, even when some commands succeeded.
- **Protect verification integrity.** A task's implementation must not silently weaken or rewrite its own pass criteria to turn a failure into a success.

**Deliverables:** A verification interface, evidence records, provenance links, and a task-satisfaction report.

**Completion criteria:** Every completed task has accessible, current evidence matching its declared criteria; otherwise it remains explicitly unverified.

## Phase 8 — Execution History and Recovery

**Goal:** Make prior runs inspectable and interrupted work safely resumable.

**Capabilities**

- **Record executions.** Preserve run IDs, task IDs, attempts, timestamps, executor versions, inputs, outcomes, and diagnostic information.
- **Distinguish specification from events.** Store execution history separately from the authoritative Markdown contract so transient results do not rewrite intent.
- **Track lifecycle transitions.** Represent planned, eligible, running, verified, failed, interrupted, and blocked states as explicit events or records.
- **Resume selectively.** Re-evaluate prerequisites and state before continuing an interrupted run rather than assuming prior steps remain valid.
- **Define retries safely.** Use retry budgets, transient-error categories, duplicate-effect safeguards, and manual intervention for non-repeatable operations.
- **Support corrective recovery.** Describe compensation or rollback where it is genuinely supported; do not imply that all external effects are reversible.
- **Provide diagnostics.** Explain what changed, which attempt failed, what state remains, and the next permissible action.

**Deliverables:** A run/event model, execution-history storage, retry/recovery rules, and a resume workflow.

**Completion criteria:** An interrupted workflow can be inspected and resumed without losing task identity, duplicating unsafe effects, or falsely claiming completion.

## Phase 9 — Advanced Build Optimization

**Goal:** Improve speed, scale, and repeatability without weakening contract semantics.

**Capabilities**

- **Introduce reliable cache keys.** Base reuse on declared inputs, configuration, toolchain identity, and other relevant execution conditions.
- **Reuse verified results.** Restore prior artifacts only when provenance and compatibility establish that they satisfy the current contract.
- **Optimize scheduling.** Prioritize critical paths, run independent tasks concurrently, and honor resource and rate limits.
- **Isolate execution.** Offer controlled environments or sandboxing where needed to minimize hidden dependencies and unexpected changes.
- **Detect underdeclared inputs.** Identify tasks whose observed behavior depends on files, environment variables, or services missing from their contracts.
- **Measure performance.** Report cache hit rates, repeated work, bottlenecks, task duration, and causes of invalidation.
- **Treat nondeterminism explicitly.** Mark tasks that cannot safely be cached or replayed with equivalent results; do not manufacture determinism through optimistic assumptions.

**Deliverables:** Artifact cache, reproducibility controls, scheduler improvements, and performance/provenance reports.

**Completion criteria:** Optimization reduces unnecessary work while preserving the same externally observable success conditions and authorization boundaries.

## Phase 10 — Agent and Human Collaboration

**Goal:** Make agents first-class participants in a governed build process without granting prose unlimited operational authority.

**Capabilities**

- **Generate structured proposals.** Agents may draft new tasks, contracts, dependencies, and changes while clearly identifying draft status.
- **Promote changes explicitly.** Define how proposals become authoritative decisions or executable tasks, including who or what is allowed to approve them.
- **Provide grounded context.** Supply agents with the current contract graph, observed state, failing checks, prior decisions, and relevant evidence.
- **Control agent actions.** Treat agent work as an executor with bounded tools, declared expected outputs, costs, approvals, and verification obligations.
- **Manage contract revisions.** Show when a task's goal, inputs, dependencies, or verification criteria change and what downstream work becomes stale.
- **Prevent self-certification.** Distinguish agents that implement work from mechanisms or reviewers that establish acceptance.
- **Support interactive decisions.** Ask humans only for decisions that cannot legitimately be resolved by established rules or delegated authority.

**Deliverables:** Agent-facing task interfaces, proposal/promotion workflow, change review, and human approval integration.

**Completion criteria:** An agent can propose, execute, and report work while the system preserves traceable authority, independent acceptance, and safe human override.

## Phase 11 — Document Composition and Reuse

**Goal:** Scale beyond a single Markdown file while retaining understandable task contracts.

**Capabilities**

- **Reference across documents.** Resolve stable task and decision identifiers without relying on filenames or heading text alone.
- **Define namespaces and ownership.** Prevent collisions and clarify which document or component is authoritative for a contract.
- **Package reusable patterns.** Support common workflows, templates, and parameterized task groups without copying entire task bodies.
- **Version interfaces.** Track compatibility of imported contracts, expected artifacts, parameters, and outputs as documents evolve independently.
- **Manage dependency boundaries.** Distinguish internal tasks, externally supplied artifacts, and services that require separate state checks.
- **Validate composed graphs.** Detect cross-document cycles, incompatible contract versions, and unresolved imports.
- **Preserve local readability.** A reader of one document should still be able to understand its own goals and the contracts it relies upon.

**Deliverables:** Cross-document resolver, namespace conventions, reusable workflow mechanism, and composition validator.

**Completion criteria:** Several independently maintained Markdown documents can be combined into one coherent, inspectable execution graph without hidden cross-file assumptions.

## Phase 12 — Continuous Reconciliation

**Goal:** Maintain agreement between declared intent and observed reality over time, not just during explicit runs.

**Capabilities**

- **Observe relevant changes.** Detect modified files, new artifacts, configuration drift, changed dependencies, and external-state changes through approved signals.
- **Reevaluate affected contracts.** Recompute only the portion of the graph whose inputs, desired state, or evidence may have changed.
- **Identify drift.** Distinguish a newly required build from an unexpected change to a previously satisfied system state.
- **Choose response modes.** Support notify-only, proposed remediation, approval-gated execution, and narrowly authorized automatic correction.
- **Avoid oscillation.** Apply debouncing, conflict detection, cooldowns, and ownership rules when multiple actors can change the same state.
- **Maintain an audit trail.** Record what triggered reevaluation, what decision was made, and why any automatic action was permitted.
- **Report persistent health.** Show convergence, blockers, unresolved drift, stale evidence, and contracts that can no longer be evaluated reliably.

**Deliverables:** Change observers, reconciliation loop, automation policies, drift reports, and intervention controls.

**Completion criteria:** The system can detect divergence, explain its cause, and converge toward a declared state when authorized, without uncontrolled repeated execution.

---

## Capability progression

| Phase | Capability added | Primary question answered | Principal artifact |
|---|---|---|---|
| 1 | Structured Markdown | What is authoritative? | Authoring convention |
| 2 | Task contracts | What exactly must become true? | Task specification |
| 3 | Validation | Is the specification coherent? | Diagnostic report |
| 4 | Dependency planning | What work depends on what? | Execution graph and dry run |
| 5 | Incremental state | What work is presently necessary? | State-aware plan |
| 6 | Controlled execution | How may work be performed? | Execution run |
| 7 | Verification | What evidence establishes success? | Verification record |
| 8 | Recovery | What happened, and how can it resume? | Execution history |
| 9 | Optimization | What work can be avoided or accelerated? | Cache and performance data |
| 10 | Agent collaboration | Who may change or execute the plan? | Governed proposals and approvals |
| 11 | Composition | How do documents operate together? | Composed contract graph |
| 12 | Reconciliation | How is the desired state maintained? | Continuous state assessment |

## Delivery milestones

### Milestone A — Reliable instructional Markdown (Phases 1–3)

The document distinguishes discussion from authority, identifies work explicitly, and validates its own contracts. It is still fundamentally a specification, not a runner.

### Milestone B — Build-system interpretation (Phases 4–5)

A tool can plan the dependency graph, inspect state, and explain which work is necessary. It does not yet need permission to modify the environment.

### Milestone C — Practical executable system (Phases 6–8)

A controlled runner can execute, verify, record, recover, and safely repeat supported work. This is a sufficient milestone for a useful Markdown-based build system.

### Milestone D — Agent-integrated lifecycle (Phases 9–12)

Caching, governed agent participation, multi-document composition, and ongoing reconciliation turn discrete runs into a broader system for maintaining declared intent.

## Cross-cutting design constraints

These principles apply from Phase 1 onward; later phases deepen their enforcement.

- **Markdown remains the human-readable source of intent.** Machine-readable structure is an explicit subset, not an inference from every sentence.
- **Authority is explicit.** Proposals, historical decisions, current requirements, and verified observations have different status.
- **A task is defined by its contract, not a particular command.** Implementations can change if they continue to satisfy the same state and effect constraints.
- **Determinism is a property to establish, not assume.** External APIs, agents, clocks, and mutable systems may require conservative behavior.
- **Idempotence is not synonymous with repeatability.** Some effects are safely idempotent; others require deduplication keys, preconditions, compensations, or human review.
- **Verification is separate from execution.** Successful activity does not automatically imply successful state establishment.
- **Unknown state is not satisfied state.** A missing or stale observation must never silently count as success.
- **History is not authority.** Execution records explain events but do not rewrite the desired specification.
- **Permissions are not implied by document text.** Execution capability and authorization must be explicitly granted and constrained.
- **Compatibility matters.** Contracts and parser conventions should be versionable, with additive changes preferred over breaking earlier Markdown.

## Recommended implementation strategy

Start with the authoring conventions and validator, not a new Markdown dialect or a general-purpose scheduler. Develop each phase against a small, representative corpus containing simple file builds, tests, configuration changes, tasks with external effects, and agent-written tasks. Retain the same documents as regression fixtures as capabilities are added.

At every phase, answer three questions: **What is the contract? How is it validated? What new evidence demonstrates that the phase works?** This keeps the roadmap incremental and avoids prematurely binding the document format to a particular engine or agent harness.
