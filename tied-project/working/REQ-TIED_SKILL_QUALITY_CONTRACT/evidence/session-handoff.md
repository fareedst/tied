# Session handoff — REQ-TIED_SKILL_QUALITY_CONTRACT

## Plan execution steps

1. Get approval to author REQ, ARCH, and IMPL through TIED MCP (`tied_config_get_base_path` first).
2. Run `@build-plan` on `tied-project/working/REQ-TIED_SKILL_QUALITY_CONTRACT/`.
3. Write the failing lint fixture tests (T1–T3) before editing any SKILL.md.
4. Implement `lintSkillQuality`, then retrofit the 23 skills in batches.
5. Run the existing suites in test-strategy.md, then client parity.

## Do next

`@build-plan` is blocked until the REQ exists. Approve the author-requirement step first.

## plan_phase

`pre-implementation`
