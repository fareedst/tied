# Skill authoring quality (managed prompt-type skills)

[REQ-TIED_SKILL_QUALITY_CONTRACT] [ARCH-TIED_SKILL_QUALITY_CONTRACT] [IMPL-TIED_SKILL_QUALITY_CONTRACT]

Every managed `SKILL.md` in `tools/bundled-prompt-type-skills/` must pass the repo-internal lint in `tools/bootstrap/lib/skill-quality-lint.mjs`, which runs from `mcp-server/src/e2e/prompt-type-skills.test.ts`. This page is the rule reference. The lint is **not** copied into client installs.

## Hard rules (fail the test)

1. **Error recovery table.** The body has a `## Error recovery` heading followed directly by a markdown table with columns `Failure | Fix`. Each row names a concrete failure and a concrete fix (a command, a file to check, or a stop-and-report action).
2. **Verification on every numbered step.** Each item in `## Procedure` includes a `Verify:` or `Check:` line, or an explicit file-exists or `grep` instruction, before the next step runs.
3. **Description names the output.** The frontmatter `description` states the artifact the skill produces (for example: "Produces a Wave 1 stub and Wave 2 analysis under docs/comparisons/"). Use words such as produces, writes, creates, generates, returns, emits, records, or reports.

## Warnings (logged, do not fail)

- No golden-case file. Add `examples.md` or `golden.md` with at least one fixed input and expected result.
- Body longer than 300 lines. Move detail into `reference.md`.
- A bare `Try again` recovery entry. Name the concrete fix.

## Limits

- Verification detection is a pattern match. It catches a missing check, not a weak one. Review wording in code review.
- Golden-case grading and trajectory evals are not run here.
