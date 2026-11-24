# Session handoff: docs-principles-batch-2

## Plan execution steps

- [x] Two no-MCP wrappers repointed from retired `copy_files` to `tied-install` (`bootstrap_without_mcp.sh`, `bootstrap_without_mcp.cmd`)
- [x] `sponsor-agent-relationship.md` rewritten: responsibility line, table-first ladder, diagram aligned to table, RP prompts as a table, glossary links
- [x] `LEAP.md` rewritten: `processes.md` named as authority, §2 relabelled as rationale, duplicate summary table removed, §1 definitions kept
- [x] `working-artifact-placement.md` rewritten: two-folder invariant split into a list, gray-zone defaults labelled as policy
- [x] `detail-files-schema.md` rewritten: scope statement, conditions moved to notes, legacy inline pseudo-code noted as deprecated
- [x] `using-tied-without-mcp.md` rewritten: stale `copy_files` / `copy-files.mjs` / `tied/` paths fixed, validation uses the installed `tied-cli.sh`
- [ ] Field-by-field check of `detail-files-schema.md` against `tied_validate_consistency` source: not done

## Verification

- Wrapper: `bash -n bootstrap_without_mcp.sh` passes. Running it into a temp directory with a path argument creates `tied-project/` and `tied-bundle/` (exit 0). Running it with no argument from a temp directory also exits 0. The `.cmd` could not be run on macOS (verified by inspection only).
- Links and anchors across the five docs: 0 problems (one-off checker in the scratchpad).
- `lintStaleLayoutReferences` over the five docs and both wrappers: no findings.
- `tools/bootstrap/lib/client-refresh-parity.test.mjs`: same result before and after. Pre-existing failures, not caused by this batch: Parity B (`tied/docs/LEAP.md` path missing from this checkout) and the `runClientRefreshParityGate` count assertion (expected 1, got 2).
- Self-check (six questions) done by reading, not by a reviewer. Open items: the "legacy inline essence_pseudocode is still read but should not be written" note comes from the original "legacy layouts may still inline it" wording. It is not separately verified in code.

## Not committed

Nothing has been committed. Run `@non-tied-close` to stage the scoped paths.
