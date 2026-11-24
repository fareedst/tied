# Global prompt-type skills

**Status:** Implemented
**Scope:** Versioned Cursor Agent Skills for Prompt Composer workflows in TIED projects
**Canonical source:** [`tools/bundled-prompt-type-skills/`](../../tools/bundled-prompt-type-skills/)
**Vocabulary:** `tied-project/vocab/prompt-composer.md` (TIED source repository only; not installed into clients)
**Recorded:** 2026-08-12 · **Inventory re-verified:** 2026-11-23 (see [Corrections](#corrections))

This is the repository record for the prompt-type skill bundle: vocabulary, requirement, architecture, implementation, boundaries, distribution, and validation.

## Summary

- Skills live in `tools/bundled-prompt-type-skills/`. `tied-install.sh` installs the managed bundle into a client's `.cursor/skills/`.
- `~/.cursor/skills/` is an import source for development only. It is not a runtime dependency or distribution source.
- Every skill is explicit-only (`disable-model-invocation: true`).
- TIED and `non-tied-*` workflows are separate. Skills never infer the TIED boundary from repository layout.

## Traceability

```text
[REQ-PROMPT_TYPE_GLOBAL_SKILLS]
  → [ARCH-PROMPT_TYPE_GLOBAL_SKILLS]
  → [IMPL-PROMPT_TYPE_GLOBAL_SKILLS]
  → 25 SKILL.md files + 46 shared references
  → static contract checks + prompt-type scenario matrix
```

Project records:

- Requirement: `tied-project/requirements/REQ-PROMPT_TYPE_GLOBAL_SKILLS.yaml`
- Architecture: `tied-project/architecture-decisions/ARCH-PROMPT_TYPE_GLOBAL_SKILLS.yaml`
- Implementation: `tied-project/implementation-decisions/IMPL-PROMPT_TYPE_GLOBAL_SKILLS.yaml`
- Semantic-token registry: `tied-project/semantic-tokens.yaml`

## Task subagent wrappers (TIED source only)

- The TIED repository has one Cursor Task wrapper per leaf prompt type at `.cursor/agents/<prompt-type>.md`. Wrappers are for development and static contract validation only.
- Implementing and close-out wrappers are writable. `question` and `other` are readonly.
- `.cursor/agents/add-refine-build.md` is a fixed-sequence orchestrator. It launches `add-feature`, then `refine-plan`, then `build-plan`, and does not implement the feature itself.
- `tied-install.sh` installs only skills. It does not copy wrappers into clients, because skills talk to the user directly about vocabulary and gates.

Traceability: [REQ-PROMPT_TYPE_SUBAGENT](../requirements/REQ-PROMPT_TYPE_SUBAGENT.yaml) · [ARCH-PROMPT_TYPE_SUBAGENT](../architecture-decisions/ARCH-PROMPT_TYPE_SUBAGENT.yaml) · [IMPL-PROMPT_TYPE_SUBAGENT](../implementation-decisions/IMPL-PROMPT_TYPE_SUBAGENT.yaml)

## Vocabulary

The canonical glossary is `tied-project/vocab/prompt-composer.md` (source repository only).

**Prompt Composer terms (existing):**

- **Prompt Composer:** the workflow taxonomy and composition contract for agent prompts.
- **suggested prompt:** the generated prompt payload.
- **clipboard preview:** a display-only preview of local pasteboard text.
- **prompt type:** one branch of the Prompt Composer taxonomy.
- **Git condition:** caller-provided context describing staged, diff, or irrelevant Git state.

**Skill terms (recorded for this implementation):**

- **global prompt skill:** a tracked leaf skill under `tools/bundled-prompt-type-skills/<prompt-type>/`, installed under a client's `.cursor/skills/`.
- **prompt-type router:** the explicit multi-type composer at `tools/bundled-prompt-type-skills/prompt-type-router/`.
- **prompt envelope:** optional `prompt-type:` and `git-condition:` fields on a generated prompt. Not required for Cursor skill or agent invocation.
- **invocation remainder:** the text after the named skill or agent. For `add-feature`, this is the requirement.
- **linked plan:** the attached or in-message plan. The primary payload for `refine-plan` and `build-plan`.
- **prompt-shared bundle:** one-level Markdown references under `tools/bundled-prompt-type-skills/prompt-shared/`.
- **TIED applicability boundary:** TIED tracking is selected explicitly by prompt type.
- **TIED-client-local development:** work inside a TIED client that intentionally stays outside TIED synchronization.

## Requirement

### [REQ-PROMPT_TYPE_GLOBAL_SKILLS] Global prompt-type skills and explicit router

The TIED repository provides one explicit-only leaf skill per Prompt Composer prompt type, and one explicit-only router for ordered multi-type composition. The bundle is installed into TIED client projects.

Each skill:

1. Preserves its source workflow's header, section order, gates, and tail semantics.
2. Treats `git-condition:` as informational caller context. It never triggers repository inspection.
3. Never accesses the clipboard automatically, and never stages, commits, amends, or pushes automatically.
4. Keeps TIED workflows distinct from deliberate `non-tied-*` workflows.
5. Is documented in this file.

**Acceptance criteria** (as recorded in the REQ; see [Corrections](#corrections) for the counts that no longer match the files):

- A leaf `SKILL.md` exists for each prompt-type name, including `non-tied-refine`, `non-tied-build`, `non-tied-close`, `citdp-record`, and `citdp-promote`.
- One `prompt-type-router/SKILL.md` exists.
- Every skill has `disable-model-invocation: true`.
- Shared references resolve, and each leaf stays under 500 lines.
- The router validates explicit ordered types, removes adjacent duplicates, keeps first-seen order, and stops on unknown or ambiguous input.
- Non-TIED skills allow read-only domain context and prohibit TIED synchronization writes.

## Architecture

### [ARCH-PROMPT_TYPE_GLOBAL_SKILLS] Hybrid global prompt skill bundle

```text
tools/bundled-prompt-type-skills/
├── prompt-shared/       shared workflow references
├── <prompt-type>/       leaf skills
└── prompt-type-router/  explicit multi-type composer

client/.cursor/skills/   installed copies of the same layout
```

Decisions:

- **Canonical storage:** `tools/bundled-prompt-type-skills/`, installed into `.cursor/skills/` by `tied-install.sh`.
- **Thin leaves:** each leaf holds its prompt-specific contract and links directly to shared references.
- **One-level disclosure:** leaves link to `prompt-shared/*.md` directly. Reference chains do not continue through another skill.
- **Explicit activation:** every skill disables model invocation and runs only when named.
- **Hybrid TIED boundary:** TIED leaves run the full TIED/CITDP/LEAP workflow. `non-tied-*` leaves bypass TIED synchronization and allow read-only domain inquiry.
- **Caller-owned Git context:** Git templates are text the caller supplies, not live commands.

### Router contract

The router accepts an ordered YAML list or a comma-separated list of prompt types. It:

1. Validates each type against the taxonomy in `prompt-type-router/SKILL.md`.
2. Lists the taxonomy and stops on an unknown type.
3. Asks for an explicit list instead of inferring composition from natural language.
4. Removes adjacent duplicates and keeps first-seen order.
5. Loads each matching leaf procedure in order.
6. Passes shared issue text through verbatim.
7. Runs implementation gates only after the earlier planning gates pass.

## Implementation

### [IMPL-PROMPT_TYPE_GLOBAL_SKILLS] Tracked prompt-type skill bundle and router

The implementation is Markdown skill content plus bootstrap and static contract tests. `tied-install.sh` installs the same managed skill files into each client. Wrappers under `.cursor/agents/` are source-only.

### Leaf skills

| Skill | Workflow |
| --- | --- |
| `add-feature` | Full TIED Refine → CITDP Plan → Implement (plan mode) |
| `refine-plan` | Improve a linked or in-message plan (plan mode) |
| `build-plan` | Execute a linked or in-message plan; omits Refine (agent mode) |
| `close-out` | TIED/LEAP close-out with CHANGELOG, git hygiene preview, traceable commit when gates allow |
| `debug` | Refine → Capture Failure → Plan → Implement |
| `question` | Answer the invocation remainder; no TIED blocks |
| `other` | Process the invocation remainder; no TIED blocks |
| `use-skill` | Import and apply skills with full TIED gates |
| `ammend-commit` | Stage amend preparation; proposes an amend message and does not commit. Spelling intentional. |
| `leap-ad-hoc` | Read and fortify caller-supplied staged ad-hoc work |
| `leap-diff-promote` | Promote caller-supplied diff patches onto a TIED-complete stage; proposes a commit and does not commit |
| `citdp-record` | Standalone CITDP analysis, persisted via `citdp_record_write`; no V+R+A+I writes |
| `citdp-promote` | Promote a named standalone CITDP into full TIED enforcement |
| `non-tied-plan` | Plan-mode non-TIED greenfield under `tied-project/non-tied-plans/{slug}/` |
| `non-tied-refine` | Plan-mode refinement of a linked non-TIED plan |
| `non-tied-build` | Agent-mode execution of a linked non-TIED plan (RED/TDD, no TIED sync) |
| `non-tied-close` | Agent-mode scoped git close for non-TIED work; no unified TIED close_out |
| `non-tied-debug` | Ordinary debugging inside a TIED client without TIED synchronization writes |
| `prompt-type-router` | Explicit ordered composition of several prompt types |
| `kb-import-register` | Register or update one Persante KB article in the `docs/kb-imports` registry. Not a router branch. |
| `kb-import-drift-check` | Compare registry etags to live KB values. Not a router branch. |
| `harness-trace-review` | Harness trace review recorded as a Kaizen observation via `tied_feedback_capture_observation`. No gate authority or YAML writes. Not a router branch ([REQ-TIED_HARNESS_TRACE_OBSERVATION_LOOP](../../tied-project/requirements/REQ-TIED_HARNESS_TRACE_OBSERVATION_LOOP.yaml)). |
| `harness-trace-analyzer` | Outer-loop compose of failure analysis and harness knob synthesis into Kaizen capture. Not a router branch ([REQ-TIED_HARNESS_LANGCHAIN_PHASE3](../../tied-project/requirements/REQ-TIED_HARNESS_LANGCHAIN_PHASE3.yaml)). |
| `harness-trace-langsmith-compose` | Optional LangSmith trace export, then compose with `harness-trace-review`. Not a router branch. |
| `external-service-comparison` | Three-wave external repository or article comparison (Wave 1–2 outreach, Wave 3 handoff-only). Not a router branch ([REQ-TIED_EXTERNAL_SERVICE_COMPARISON](../../tied-project/requirements/REQ-TIED_EXTERNAL_SERVICE_COMPARISON.yaml)). |

Every leaf has:

- a directory and frontmatter `name` that match the prompt type;
- a third-person activation description with positive and negative cases (double-quote the `description` value when it contains `:`, so frontmatter stays valid YAML);
- `disable-model-invocation: true`;
- an invocation-remainder input, plus a linked-plan input where applicable;
- a stated TIED or non-TIED boundary;
- a source-faithful procedure, gates, outputs, and forbidden operations.

### Shared reference bundle

`prompt-shared/` holds 46 Markdown files. The files most leaves rely on are:

- TIED workflow: `tied-refine.md`, `tied-plan-citdp.md`, `tied-plan-citdp-build.md`, `tied-plan-ad-hoc.md`, `tied-implement.md`, `tied-capture-failure.md`, `tied-read-ad-hoc.md`, `tied-close-out-process.md`, `tied-boundary.md`, `traceable-commit-close-out.md`, `gitignore-close-out-hygiene.md`.
- Non-TIED workflow: `non-tied-boundary.md`, `non-tied-plan.md`, `non-tied-refine.md`, `non-tied-build.md`, `non-tied-close.md`, `non-tied-plan-prepare.md`.
- Shared: `guiding-vocab.md`, `git-context-templates.md`, `prompt-execution-mode.md`, `prompt-skill-disk-handoff.md`, `session-handoff-structure.md`, `plan-build-sequence-guard.md`, `completion-signals-handoff.md`, `documentation-principles.md`, `agent-shell-working-directory.md`, `agent-shell-script-header.template.sh`.
- Adjuncts and playbooks: the `*-adjunct.md`, `wf-trial-*`, and `tied-plan-*` files.

Run `ls tools/bundled-prompt-type-skills/prompt-shared` for the full list.

### Safety boundaries

#### TIED workflows

TIED leaves require explicit selection. They may run the full TIED/CITDP/LEAP workflow, including Tracker use, pseudo-code alignment, TIED updates, validation, and verification when the workflow requires them.

#### Non-TIED workflows

`non-tied-plan`, `non-tied-debug`, and the other `non-tied-*` leaves may read TIED YAML, IMPL pseudo-code, CITDP, and vocabulary for domain understanding. They must not:

- write TIED requirements, architecture, implementation, or semantic-token YAML;
- edit IMPL pseudo-code sidecars;
- create or edit CITDP records;
- record vocabulary changes;
- create or edit LEAP proposals;
- invoke mutating TIED verification;
- copy a TIED Tracker for synchronization work.

#### Git and clipboard

Skills leave caller-supplied Git state untouched unless the caller explicitly authorizes an operation. Skills do not run Git commands on their own, inspect the repository automatically, or use `pbpaste`/`pbcopy`.

**Exception: `close-out`.** After unified close_out allows, this leaf may run read-only git, the `tied_git_hygiene` preview, and a traceable commit (`git add` / `git commit`) per `traceable-commit-close-out.md`. It must not commit when gates or envelope checks fail, and must not `git push` unless the sponsor asks.

## Validation

Static and bootstrap checks cover:

- every `SKILL.md` exists and installs into a temporary client;
- frontmatter `name` matches its directory;
- every skill has `disable-model-invocation: true`;
- every frontmatter block parses as valid YAML;
- every `SKILL.md` is under 500 lines;
- every `../prompt-shared/*.md` link resolves in both source and installed layouts;
- forbidden clipboard commands appear only in explicit forbidden-operation statements;
- `build-plan` includes guiding vocabulary and omits Refine;
- `refine-plan` and `build-plan` name a linked plan and stop when none exists;
- `debug` includes Capture Failure;
- both `non-tied-*` boundary skills link the no-record boundary.

### Scenario matrix

1. Each leaf prompt type, including `citdp-record` and `citdp-promote`.
2. Missing and unknown router types.
3. Explicit `refine-plan` followed by `build-plan`.
4. Ambiguous multi-intent requests.
5. `ammend-commit` with caller-pasted staged context.
6. `leap-ad-hoc` without staged context.
7. `non-tied-plan` and `non-tied-debug` in a repository containing `tied/`.
8. Minimal `question` and `other` workflows.
9. Negative activation for neighboring prompt types.

## Source-to-artifact mapping

| Source section | Shared reference |
| --- | --- |
| `section_refine` (and debug and ad-hoc variants) | `tied-refine.md` |
| `section_refine_simple` | `non-tied-refine.md` |
| `section_plan_citdp` | `tied-plan-citdp.md` |
| `section_plan_citdp_build` | `tied-plan-citdp-build.md` |
| `section_plan_ad_hoc` | `tied-plan-ad-hoc.md` |
| `section_plan_simple*` | `non-tied-plan.md` |
| `section_implement` | `tied-implement.md` |
| `section_capture_failure` | `tied-capture-failure.md` |
| `section_read_ad_hoc` | `tied-read-ad-hoc.md` |
| `section_process` / `section_prologue` | `tied-close-out-process.md` |
| `git_preamble_*` / `git_note_for_planning` | `git-context-templates.md` |

## Corrections

Re-verified 2026-11-23 against the files on disk and the test inventory in `mcp-server/src/e2e/prompt-type-skills.test.ts` (`LEAF_SKILLS`, 18 entries).

| Item | Previously recorded | Verified |
| --- | --- | --- |
| Prompt-type leaf skills (`LEAF_SKILLS`) | 14 | 18 |
| Non-prompt-type skills (4 harness and methodology, 2 `kb-import`) | not listed as a group | 6 |
| `SKILL.md` files total (18 leaves + 6 others + router) | 14 | 25 |
| `prompt-shared/*.md` files | 15 | 46 |

The REQ acceptance criteria ("18 prompt-type leaf skills") are correct and need no change.

Not verified in this pass: the taxonomy size. The old "13-type" figure is not checked here. Read the taxonomy in `prompt-type-router/SKILL.md`.

## Maintenance rules

When the Prompt Composer taxonomy or workflow changes:

1. Update `tied-project/vocab/prompt-composer.md` for new or renamed concepts.
2. Update the matching REQ, ARCH, and IMPL records through the TIED YAML tooling.
3. Update the canonical bundle under `tools/bundled-prompt-type-skills/`.
4. Update the affected shared reference and leaf skill.
5. Update this document's inventory, Corrections, and source-to-artifact mapping.
6. Re-run the static contract checks and the scenario matrix.
7. Run `tied-install.sh` against representative clients, check the managed wrappers' source-date midnight timestamps and modification warning, and run `tied_validate_consistency` before marking the TIED records complete.

The tracked bundle is the working artifact. This document is the repository record of its implementation and distribution.
