# Working artifact placement

**Responsibility:** Decide where an artifact produced during a REQ belongs: discard it, keep it local, or commit it as process evidence. **Reader:** sponsors, operators, and agents in TIED client projects after `tied-install`.

**Tokens:** [REQ-TIED_WORKING_ARTIFACT_PLACEMENT], [ARCH-TIED_WORKING_ARTIFACT_PLACEMENT], [REQ-TIED_TWO_FOLDER_LAYOUT], [ARCH-TIED_TWO_FOLDER_LAYOUT], [IMPL-TIED_TWO_FOLDER_LAYOUT]

**Normative source:** path routing is implemented in `classifyWorkingRelativePath` and `resolveWorkingPath` in `mcp-server/src/working-root.ts`. The prefix list `LOCAL_WORKING_PREFIXES` there is authoritative. This page must match it. Do not maintain a second table elsewhere.

---

## Retention tiers

| Tier | Intent | Typical location | Git (client) |
|------|--------|------------------|--------------|
| **Canonical traceability** | Source of truth for obligations | `tied-project/requirements.yaml`, detail directories, `tied-project/citdp/CITDP-*.yaml` after close-out | Always commit |
| **Committed process evidence** | Auditable rationale and close-out facets | `tied-project/working/{REQ-TOKEN}/` | Commit (`tied-project/` is never gitignored) |
| **Local working evidence** | Regenerable machine proof, high volume | `tied-bundle/working/{REQ-TOKEN}/`, globals under `tied-bundle/working/` | Ignored (the whole `tied-bundle/` line) |
| **Ephemeral** | Throwaway runs | Tooling scratch (below), `*-CLIENT-*`, live `*-live.v1.json` | Never commit |

**Rule (policy):** if a future reviewer must answer why a gate, scope, or costly choice was accepted without re-running tools, keep it as **committed process evidence** or in `tied-project/citdp/`.

---

## Two working roots

| Term | Path | Holds |
|------|------|-------|
| **Committed working root** | `tied-project/working/` | PLAN, tracker, envelope, slug evidence markdown, handoffs, draft CITDP |
| **Local working root** | `tied-bundle/working/` | Gates, ledgers, adversarial-inquiry trees, adherence and JEV traces, pseudocode-analysis runs |

**Two-folder invariant** ([REQ-TIED_TWO_FOLDER_LAYOUT]):

- Do not gitignore paths under `tied-project/`.
- Do not commit client methodology under `tied-bundle/` ([PROC-TIED_METHODOLOGY_READONLY](processes.md)).
- A client's `tied-install` writes only the `# BEGIN TIED INSTALL MANAGED` block. `tied-bundle/` covers all of `tied-bundle/working/**`. It does not write `# BEGIN TIED LOCAL WORKING` or mirror blocks.
- The TIED store repository is different. Git tracks the methodology corpus under `tied-bundle/` except `tied-bundle/working/` and `tied-bundle/install.json` (`# BEGIN TIED STORE LOCAL WORKING (managed)`). Runtime MCP writes still land under `tied-bundle/working/{REQ}/`, outside the index ([REQ-TIED_STORE_BUNDLE_GIT_POLICY]).

---

## Per-REQ layout (committed)

Under `tied-project/working/{REQ-TOKEN}/`:

| Artifact | Notes |
|----------|-------|
| `PLAN.md` | Linked plan or refine output |
| `../non-tied-plans/{slug}/` | Non-TIED four-step sequence (see `non-tied-plans/README.md`) |
| `checklist-tracker.yaml` | Per-request checklist copy |
| `CITDP-*.yaml` | Draft until `persist-citdp-record` writes it to `tied-project/citdp/` |
| `evidence/request-evidence-envelope.v1.json` | Machine index; paths relative to the project root |
| `evidence/*-evidence.md` | Checklist slug summaries (workflow facets) |
| `handoffs/{phase}.yaml` | Additive handoff YAML; does not replace the envelope |
| `evidence/verification-evidence-manifest.v1.json` | When close-out proof requires it |
| Curated quality-manifest JSON | When the envelope or CITDP lists it as blocking proof |

Prefer summary markdown and manifest JSON over raw `*.stdout.txt`, unless the envelope lists stdout as blocking proof.

### Program-level rollup (optional)

| Artifact | Notes |
|----------|-------|
| `working/PROGRAM-TASK-REGISTER.md` | **Optional** committed rollup of pending/planned work across the program ([program-task-register.md](program-task-register.md)); copy from `tied-bundle/templates/program-task-register.v1.template.md`. Sibling to per-REQ folders — does not replace `working/{REQ-TOKEN}/` |

### Close-out staging

Collecting a manifest or envelope writes to disk only. Regenerable gate JSON stays untracked. Committed close-out JSON must be staged explicitly:

| Artifact | When to `git add` |
|----------|-------------------|
| `evidence/verification-evidence-manifest.v1.json` | After `quality_evidence_collect` or `sub-close-out-evidence-sync`, when verification or test slugs complete |
| `evidence/request-evidence-envelope.v1.json` | After envelope rebuild and validation, when the envelope workflow is in scope |
| `*-evidence.md`, `PLAN.md`, tracker, draft CITDP | In the same close-out pass (checklist slug `traceable-commit`) |

Preview untracked committed candidates with MCP `tied_git_hygiene` (`request_token`, `context_mode: plan_close_out`), field `committed_working_stage_candidates`. List those paths in `evidence/proposed-commit-message.txt` before `git add`.

---

## Per-REQ layout (local)

Under `tied-bundle/working/{REQ-TOKEN}/`, a relative path is **local** when it matches:

| Rule | Patterns |
|------|----------|
| Prefixes | `gates/`, `gate-`, `adversarial-inquiry/`, `adherence/`, `jev/`, `pseudocode-analysis/`, `trajectories/` |
| Evidence gate receipts | `evidence/gate-*`, `evidence/pre_implementation-*`, `evidence/verification-*` (except `verification-evidence-manifest.v1.json`), `evidence/close_out-*`, `*-gate-result.json`, any segment `/gate-` |
| Ledgers | `*-ledger.jsonl`, paths containing `/ledger.jsonl` |
| Disposable clients | `*-CLIENT-*` anywhere in the path |

Teams can add patterns with `working.local_patterns` in `tied-project/config.yaml`. The defaults stay in code. Tools and MCP writers should use the layout helpers so artifacts land in the right place automatically.

---

## Gray zones

Each default below is **policy**. It is not an observation of current files.

| Situation | Default |
|-----------|---------|
| Large JSON under `tied-project/working/` (qualification, claims-review) | **Commit** when a regression fixture or pilot artifact is referenced by the envelope or CITDP. **Local** for one-off reproducible tool output. |
| `claims-evidence-review/mcp-run/` under a REQ working tree | **Regenerable.** MCP integration-test or default `run_id` output. Gitignored. Named pilot slices may stay committed when referenced. |
| `tied-project/working/evaluation/` cross-REQ corpora | **Commit** when they define reusable evaluation policy. They do not replace a per-REQ envelope. |
| Store git-tracked pins under `tied-bundle/working/` | **Migrated.** Fixture corpus under `mcp-server/test/fixtures/store-local-working/`. Runtime local root unchanged ([REQ-TIED_STORE_BUNDLE_GIT_POLICY]). |
| Store regenerable paths under `tied-project/working/` | **Untracked.** The managed `# BEGIN TIED COMMITTED WORKING REGENERABLE` block mirrors local-working globs. The slim committed set (PLAN, tracker, facet markdown, evaluation corpora) stays indexed ([REQ-TIED_COMMITTED_WORKING_GIT_HYGIENE]). |
| `tied-bundle/working/TIED-IMPROVEMENT-PENDING-WORK-QUEUE.md` | **Local only.** Operator improvement index ([tied-improvement-pending-work-queue.md](tied-improvement-pending-work-queue.md)). Never commit. |
| Undivided repo-root `working/` | Non-standard. Use `tied-project/working/`. Re-run `tied-install` if the layout is wrong. |

---

## TIED-adjacent tooling scratch

These paths are not per-REQ committed working. Treat them as ephemeral unless promoted into `tied-project/working/`:

| Path or convention | Role |
|--------------------|------|
| `mcp-server/working/` | MCP server CWD gate scratch |
| `TIED_TEST_ROOT/<unix-seconds>/` | Disposable TIED client (factory smoke) |
| `tied-bundle/working/*-CLIENT-*/` | Cohort or mini-project trees |
| `tied-bundle/working/features/` | FEAT dev scratch (TIED store) |
| `tied-bundle/working/**/context-pruning-benchmark-live.v1.json` | Live benchmark output |

Close-out strays are classified by [PROC-GITIGNORE_CLOSE_OUT](processes.md). That process is a cleanup rule, not a placement policy.

---

## What not to do

- Commit client `tied-bundle/` methodology copies.
- Park high-volume gate JSON under `tied-project/working/` to satisfy CI.
- Copy another REQ's checklist `execution_evidence` as proof.
- Invent a second local-path table that diverges from `working-root.ts`.

---

## Related docs

- [request-evidence-envelope.md](request-evidence-envelope.md): envelope build and validation (layout-aware paths)
- [agent-req-implementation-checklist.md](agent-req-implementation-checklist.md): executable procedure
- [client-development-index.md](client-development-index.md): session bootstrap
- [processes.md](processes.md): `[PROC-WORKING_ARTIFACT_PLACEMENT]`, `[PROC-GITIGNORE_CLOSE_OUT]`
