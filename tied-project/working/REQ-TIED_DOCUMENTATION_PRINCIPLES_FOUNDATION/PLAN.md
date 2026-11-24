# PLAN: Make documentation principles foundational to TIED document generation

**REQ token (proposed):** `REQ-TIED_DOCUMENTATION_PRINCIPLES_FOUNDATION`
**Status:** pre-implementation. Next skill: `@build-plan`.
**Source draft:** `docs/design/principles-for-documentation.md` (committed 82900da1). Plan-phase draft: `tied-project/non-tied-plans/documentation-principles-tied-adoption/proposed-principles-for-documentation.md`.

## Context

The principles guide was committed, but no agent loads it, and bootstrap does not ship it. `docs/design/` is not in the bootstrap copy set. The file also still says "Proposed draft". The `agent-instruction-markdown-authoring.md` doc links to the `docs/design/` path, which would be dead in a client repo.

## Decisions (sponsor-approved)

1. **Ship with bootstrap.** Move the canonical guide to `tied-bundle/docs/documentation-principles.md`, add it to `DOCS_TO_COPY` in `tools/bootstrap/manifest.json`, and remove the "Proposed draft" status. Delete `docs/design/principles-for-documentation.md` so there is one source. Fix the link in `tied-bundle/docs/agent-instruction-markdown-authoring.md`.
2. **Wire in as foundational.** Add a one-line pointer to `AGENTS.md` (documentation table) and `tied-bundle/docs/ai-principles.md`. Add `tools/bundled-prompt-type-skills/prompt-shared/documentation-principles.md` as a short pointer with the six-question self-check. Reference it from `close-out`, `external-service-comparison`, the session-handoff skill, and `tied-bundle/docs/external-service-three-wave-comparison-template.md`. Do not touch `CLAUDE.md`.
3. **Trial re-creation: `tied-bundle/docs/LEAP.md`** (89 lines, no working-tree changes). Write the output to `evidence/trial/LEAP.trial.md`. Do not overwrite the original. Produce a before/after readout that checks facts are preserved.
4. **Subset regeneration** happens only after the sponsor reviews the trial readout. Candidate order: `ai-principles.md`, `prompt-type-skills.md`, `commit-guidelines.md`, `sponsor-agent-relationship.md`. `client-development-index.md` waits until its uncommitted edits are committed. `processes.md` is excluded except by section.

## Critical files

- `tools/bootstrap/manifest.json`: `DOCS_TO_COPY` entry
- `tools/bootstrap/lib/docs.mjs` (`copyDocs`): no change needed; it copies listed docs and skips existing destination files
- `AGENTS.md`, `tied-bundle/docs/ai-principles.md`: pointers
- `tools/bundled-prompt-type-skills/prompt-shared/documentation-principles.md`: new

## Tests

- New `tools/bootstrap/lib/documentation-principles-doc.test.mjs`, modeled on `session-handoff-structure-doc.test.mjs`. Asserts the file exists under `tied-bundle/docs/`, is in `DOCS_TO_COPY`, and that the AGENTS.md row, the prompt-shared pointer, and each wired skill reference it. No `docs/design/` references remain.
- **Verified parity surface:** `DOCS_TO_COPY` is read by four tests: `client-refresh-parity.test.mjs`, `edpc-methodology-bundle.test.mjs`, `sponsor-two-lane-delivery-doc.test.mjs`, and `install-layers.integration.test.mjs`. Build must run all four. A count or list assertion may change when the entry is added.
- Run `check-docs-vocab-links.test.mjs` for link validity.

## Tracker (verified template)

Per-request tracker is copied from `tied-bundle/docs/agent-req-implementation-checklist.yaml` into `tied-project/working/REQ-TIED_DOCUMENTATION_PRINCIPLES_FOUNDATION/checklist-tracker.yaml`. The header shape is shown by `REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3/checklist-tracker.yaml` (`request_token`, `plan_phase`, `gate_policy: advisory`, `depth_tier: minimal`, `steps` with `disposition`). This change is a doc and bootstrap-manifest change, so `profile_depth: minimal` is the proposed setting.

## REQ record (verified absent)

`REQ-TIED_DOCUMENTATION_PRINCIPLES_FOUNDATION` is not in `tied-project/requirements.yaml` and has no detail file under `tied-project/requirements/`. Precedent: `REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3` has an index entry with `detail_file: "requirements/…yaml"`. Create both through `tied-yaml` in build. Do not hand-edit.

## Risks

- `AGENTS.md` and `ai-principles.md` load every session. Keep the added text to one or two lines.
- `copyDocs()` skips existing destination files. Existing clients will not receive the update until a refresh replaces the file. Verify in the build step.
- Regeneration can drop facts. Every regenerated document needs a facts-preserved check against the original.

## Verification

1. Run the new test and the parity tests above.
2. Bootstrap into a scratch client directory. Confirm the new guide and the prompt-shared pointer are present.
3. `grep -rn "docs/design/principles"` returns nothing outside history.
4. Run `tied_validate_consistency` and `tied_project_lint`.
5. Present the LEAP trial readout to the sponsor before any regeneration.

## Open items

- **REQ record:** absent. Created via `tied-yaml` in build (see REQ record section above).
- **Tracker:** absent. Created in build from the verified template (see Tracker section above).
- **Session handoff:** present; § Plan execution steps matches this PLAN.

## Handoff

**Plan-mode handoff.** Next: `@build-plan` on `tied-project/working/REQ-TIED_DOCUMENTATION_PRINCIPLES_FOUNDATION/PLAN.md`.
