# PLAN: Keep kb-import project-local (not distributed to TIED clients)

**REQ token (proposed):** `REQ-TIED_KB_IMPORT_PROJECT_LOCAL`
**Status:** refined plan, pre-implementation. Next skill: `@build-plan`.
**Plan mode:** no product or YAML mutations in this leaf.

## Context

The sponsor states that kb-import is local to this project and must not be distributed to TIED clients. Today three distribution paths ship it:

| # | Distribution path | Ships today | Source |
|---|---|---|---|
| 1 | `tools/bootstrap/manifest.json` → `PROMPT_TYPE_SKILL_DIRS` | `kb-import-register`, `kb-import-drift-check` | `tools/bundled-prompt-type-skills/kb-import-register/`, `…/kb-import-drift-check/` |
| 2 | `tools/bootstrap/manifest.json` → `BUNDLED_STANDALONE_CLIENT_SKILLS` (consumed by `tools/bootstrap/lib/client-skills-catalog.mjs`) | `kb-import-curation` | `tools/bundled-kb-import-curation-skill/` (SKILL.md, reference.md, templates/README.registry.md.tpl) |
| 3 | `prompt-shared/` copied wholesale (`PROMPT_TYPE_SHARED_DIR`) | `kb-import-curation-adjunct.md` | `tools/bundled-prompt-type-skills/prompt-shared/kb-import-curation-adjunct.md` |

Tests that assert the current distribution and would change:
- `mcp-server/src/e2e/feedback-skill.test.ts` (line ~25): expects `kb-import-curation` in the standalone list.
- `tools/bootstrap/lib/client-skills-catalog.test.mjs` and `store-facilitator-skills.test.mjs`: check install lists (verify in build).

Also in play: `REQ-TIED_MCP_TEST_METHODLOGY_FIXTURE_ISOLATION` already made kb-import lint and catalog fixes. Those must stay green.

## Recommended approach

**Move the sources out of the distributed tree, then remove the manifest entries.** Put them under `tools/project-local/kb-import/` (not under `tools/bundled-*` or `prompt-shared/`). Removing entries from the manifest alone would leave the sources where a future bundle sweep could pick them up. Moving them makes the boundary structural, so a copy step cannot ship them by accident.

Steps for build:
1. `git mv` `tools/bundled-kb-import-curation-skill/` → `tools/project-local/kb-import/curation-skill/`.
2. `git mv` `tools/bundled-prompt-type-skills/kb-import-register/` and `kb-import-drift-check/` → `tools/project-local/kb-import/prompt-skills/`.
3. `git mv` `prompt-shared/kb-import-curation-adjunct.md` → `tools/project-local/kb-import/prompt-shared/`. Fix links that point at it.
4. Remove `kb-import-register` and `kb-import-drift-check` from `PROMPT_TYPE_SKILL_DIRS`, and remove the `kb-import-curation` entry from `BUNDLED_STANDALONE_CLIENT_SKILLS`.
5. Update `feedback-skill.test.ts` expected list (drop `kb-import-curation`).
6. Add a fail-closed test: a fresh client install (`tied-install.sh --mode full` into a temp dir) contains no `kb-import*` directory, no `kb-import-curation-adjunct.md`, and no `docs/kb-imports` content.
7. Keep the skill runnable in this repo. The skill's `storeDir` moves, so any path that points at the old location (SKILL.md, reference.md, and the adjunct link) must be updated.

## Decisions to confirm

- **Move vs. exclude.** Recommended: move (above). Alternative: keep sources in place and add a `PROJECT_LOCAL_SKILLS` exclude list in the manifest, filtered in both loaders. Exclude is smaller but depends on every loader honoring the list.
- **Existing clients.** Clients that already have the skill keep it, because `tied-install.sh` does not uninstall. This plan does not remove it from existing clients. Confirm whether a cleanup note is wanted.
- **`docs/kb-imports/README.md`** is referenced by the skill but does not exist in this repo. It is out of scope for this change.

## Verification

1. `node --test` on `feedback-skill.test.ts` (via the mcp-server test runner), `client-skills-catalog.test.mjs`, `store-facilitator-skills.test.mjs`, and the fixture-isolation tests.
2. Fresh bootstrap into a temp client: `find <client>/.cursor/skills -name 'kb-import*'` returns nothing.
3. `grep -rn "bundled-kb-import-curation-skill\|kb-import-curation-adjunct" --exclude-dir=.git .` returns only the new paths and historical CHANGELOG or evidence text.
4. `tied_validate_consistency` after the REQ record is created.

## Handoff

Plan-mode handoff. Next: `@build-plan` on this PLAN.md, after the sponsor answers the two open decisions.
