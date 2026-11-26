# REQ-TIED_SKILL_QUALITY_CONTRACT — test strategy (design only, no RED tests in plan mode)

## Unit and contract tests

| ID | Target | Assertion | Level |
| --- | --- | --- | --- |
| T1 | `lintSkillQuality` | Fails when a SKILL.md has no `## Error recovery` section with a table | hard |
| T2 | `lintSkillQuality` | Fails when any numbered procedure step lacks a `Verify:`, `Check:`, or file/grep instruction | hard |
| T3 | `lintSkillQuality` | Fails when the frontmatter `description` does not name an output artifact (fixture-based keyword check) | hard |
| T4 | `lintSkillQuality` | Warns (does not fail) when no golden-case file exists | warn |
| T5 | `lintSkillQuality` | Warns when body exceeds 300 lines | warn |
| T6 | `lintSkillQuality` | Warns on a bare "Try again" recovery entry | warn |

## Fixture (negative) tests

- Add a fixture skill under a temp directory that is missing the error-recovery table. Assert the lint fails and the message names the file and rule.
- Same for a missing verify line.

## Existing suites that must stay green

- `mcp-server/src/e2e/prompt-type-skills.test.ts` (existing `assertSkillContract`, frontmatter, 500-line bound, shared links).
- `tools/bootstrap/lib/layers/skills-linked.test.mjs`
- `tools/bootstrap/lib/client-skills-catalog.test.mjs`
- `tools/bootstrap/lib/store-facilitator-skills.test.mjs`
- `tools/bootstrap/lib/install-layers.integration.test.mjs`

## Client parity

- In a scratch client, run `tied-install.sh --refresh` before and after. The installed skill inventory must match. No lint artifacts may appear in the client.

## Manual review

- Spot-check three retrofitted skills (`external-service-comparison`, `add-feature`, `debug`) for accurate recovery entries.

## Limits

- Verify-line detection is a pattern match. It catches absence, not quality.
- Golden-case grading and trajectory evals are out of scope and deferred.
