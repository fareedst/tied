# REQ-TIED_SKILL_QUALITY_CONTRACT — refined plan (pass 1)

| Field | Value |
| --- | --- |
| **Working token** | `REQ-TIED_SKILL_QUALITY_CONTRACT` (**proposed; not yet minted** in project YAML) |
| **Refined** | 2026-11-26 |
| **Source plan** | `/Users/fareed/.claude/plans/recommendations-on-imporoving-skills-iterative-gizmo.md` |
| **Origin** | [Uber agent-skills Wave 2 analysis](../../../docs/comparisons/uber-optimizing-agent-skills-vs-tied-agent-management.md) (recommendations 1, 2, 4; 3 and 5 deferred) |
| **Tracker** | [checklist-tracker.yaml](./checklist-tracker.yaml) |
| **Test strategy** | [test-strategy.md](./test-strategy.md) |
| **Handoff** | [evidence/session-handoff.md](./evidence/session-handoff.md) |

## Context

TIED packages 23 hand-authored `SKILL.md` leaves and the router under `tools/bundled-prompt-type-skills/`. Nothing generates them; the only generated files are linked stubs (`tools/bootstrap/lib/skill-stub.mjs`). The contract is enforced by `assertSkillContract` in `mcp-server/src/e2e/prompt-type-skills.test.ts`. That contract covers frontmatter, the 500-line bound, `disable-model-invocation`, and shared links. It does not cover skill quality. About 20 skills have no error-recovery section.

## Decisions (confirmed by user, 2026-11-26)

- Hard-fail three rules: (1) an error-recovery section with a failure-to-fix table; (2) every numbered procedure step includes a verify line; (3) frontmatter `description` names the output artifact.
- Warnings only: golden-case file present; body under 300 lines; no bare "Try again" recovery entry.
- Retrofit all 23 managed skills in the same change. No grandfather list.
- One REQ. Golden-case grading stays deferred.
- Repo-internal only: the lint runs in the TIED test suite and is not shipped to clients. `tools/bootstrap/manifest.json` and the client install inventory do not change.

## Recommended profile (for confirmation at author-requirement)

| Field | Value | Reason |
| --- | --- | --- |
| `profile_depth` | standard | Changes a test contract that gates distribution of every bundled skill. |
| `gate_policy` | advisory during plan; blocking at implement | Plan mode cannot satisfy blocking RED. |
| `change_class` | `skill_contract_test` + bundle doc edits | Not an enforced client-facing behavior change. |

## Implement

| Artifact | Action |
| --- | --- |
| `mcp-server/src/e2e/prompt-type-skills.test.ts` | Add `lintSkillQuality`; call it from `assertSkillContract`. |
| `tools/bundled-prompt-type-skills/prompt-shared/skill-authoring-quality.md` (new) | Rule reference; linked from lint messages. |
| `tools/bundled-prompt-type-skills/README.md` | Add the quality checklist to Maintenance. |
| `tools/bundled-prompt-type-skills/*/SKILL.md` (23 files) | Add error-recovery table, verify lines, and output-naming descriptions. |
| `tied-project/requirements/REQ-TIED_SKILL_QUALITY_CONTRACT.yaml` (new) | Author through TIED MCP (`author-requirement`) after `tied_config_get_base_path`. Not hand-edited. |
| ARCH and IMPL records for the same token | Through TIED MCP, same route. |

Reference implementations to pattern from: `external-service-comparison` and `add-feature`.

## Distinct from

| Sibling | Owns | This REQ owns |
| --- | --- | --- |
| `REQ-PROMPT_TYPE_GLOBAL_SKILLS` | Install, bundle inventory, structural contract | Skill **quality** rules added on top of that contract |
| `REQ-PROMPT_TYPE_SKILL_EXECUTION_MODE` | Plan and agent mode declarations | Not changed |

## Blockers and risks

- **REQ does not exist yet.** `build-plan` requires a REQ token. The next step is `author-requirement` through TIED MCP, which writes project YAML. That needs explicit approval before it runs.
- **Retrofit size:** 23 files in one change. Mitigation: lint first with a failing fixture, then fix skills in batches, then run the full e2e suite.
- **Heuristic checks:** "verify line" detection is a pattern match, not a semantic check. Documented as a limitation in `skill-authoring-quality.md`.
- **Stale IMPL pointer:** `IMPL-PROMPT_TYPE_GLOBAL_SKILLS` names `install_prompt_type_skills` in `tied-install.sh`, which does not exist. Fix in the same REQ, or log to the pending queue.

## Verification

See [test-strategy.md](./test-strategy.md).

## Next step

1. Approve REQ authoring through TIED MCP (`author-requirement`, then ARCH and IMPL).
2. Then `@build-plan` on this folder.
