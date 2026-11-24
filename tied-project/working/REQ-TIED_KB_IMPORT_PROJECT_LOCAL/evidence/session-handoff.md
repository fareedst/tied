# Session handoff: REQ-TIED_KB_IMPORT_PROJECT_LOCAL

plan_phase: pre-implementation

## Plan execution steps

1. Sponsor confirms move vs exclude, and whether existing clients need a cleanup note.
2. Create REQ record via tied-yaml (`REQ-TIED_KB_IMPORT_PROJECT_LOCAL`).
3. Move kb-import sources to `tools/project-local/kb-import/` (git mv), fix internal links.
4. Remove kb-import entries from manifest `PROMPT_TYPE_SKILL_DIRS` and `BUNDLED_STANDALONE_CLIENT_SKILLS`.
5. Update feedback-skill test expectation; add fresh-client fail-closed test.
6. Run the listed tests and the grep check; report.

**Do next:** `@build-plan`.
