# Test strategy — REQ-TIED_CLIENT_PROJECT_OVERVIEW_SKILL

**depth_tier:** minimal · **gate_policy:** advisory

## Module boundary

Bootstrap: seventh standalone skill + methodology doc + template. No new MCP runtime tools. Parity: [REQ-TIED_WORKFLOW_VISUALIZATION_SKILL](../REQ-TIED_WORKFLOW_VISUALIZATION_SKILL/test-strategy.md).

## RED (before manifest GREEN)

1. **`tools/bootstrap/lib/client-skills-catalog.test.mjs`**
   - `loadStandaloneClientSkills` length **7**
   - Sorted names include **`project-overview`**
   - `installStandaloneSkillsCopy` places `project-overview/SKILL.md` with `/project-overview`
2. **`mcp-server/src/e2e/feedback-skill.test.ts`** (if array assertion)
   - Update expected standalone skill name list to seven entries.
3. **`mcp-server/src/e2e/project-overview-skill.test.ts`** (new)
   - Frontmatter: `name: project-overview`, `disable-model-invocation: true`
   - Body: default `docs/PROJECT_OVERVIEW.md`, README **Project overview** link-only boundary, no TIED mint, no `src/` edits
   - `reference.md`: frozen section outline, six-figure inventory, preservation report, mirror table
   - `installStandaloneSkillsCopy` smoke
4. **`mcp-server/src/e2e/brownfield-client-doc-stack-contract.test.ts`**
   - `DOCS_TO_COPY` includes `client-project-overview-writing.md`
   - `METHODOLOGY_TEMPLATES_TO_COPY` includes `project-overview.v1.template.md`
   - Files exist under `tied-bundle/docs/` and `tied-bundle/templates/`
5. **Optional `tools/bootstrap/lib/documentation-principles-doc.test.mjs` pattern**
   - New small test or extend brownfield contract: guide references `documentation-principles.md`

## GREEN

1. `tied-bundle/docs/client-project-overview-writing.md`
2. `tied-bundle/templates/project-overview.v1.template.md`
3. `tools/bundled-project-overview-skill/{SKILL.md,reference.md}`
4. `tools/bootstrap/manifest.json` rows
5. Mint REQ/ARCH/IMPL; vocab; checklist slug; client-development-index; README step 4
6. Dogfood: generate or hand-check store `docs/` stub only if sponsor scopes (not required for CI)

## Verification commands

```bash
node --test tools/bootstrap/lib/client-skills-catalog.test.mjs
cd mcp-server && npx tsx --test src/e2e/project-overview-skill.test.ts
cd mcp-server && npx tsx --test src/e2e/brownfield-client-doc-stack-contract.test.ts
```

After TIED mint:

```bash
# tied-cli or MCP
tied_validate_consistency
```

## Acceptance gates (methodology / template content)

| ID | Gate | Pass criterion |
| --- | --- | --- |
| G-001 | Manifest doc | `client-project-overview-writing.md` in `DOCS_TO_COPY` and on disk |
| G-002 | Manifest template | `project-overview.v1.template.md` in `METHODOLOGY_TEMPLATES_TO_COPY` |
| G-003 | Skill manifest | `BUNDLED_STANDALONE_CLIENT_SKILLS` includes `project-overview` |
| G-004 | Catalog test | Seven standalone skills; install copy smoke |
| G-005 | Contract test | `project-overview-skill.test.ts` passes; not in `STORE_FACILITATOR_SKILLS` |
| G-006 | Template shape | ≥6 figure placeholders; mirror table; palette comment |
| G-007 | Guide links | Relative links to documentation-principles, visual-encoding-standards, visual-encoding-domains |
| G-008 | TIED consistency | `tied_validate_consistency` after token creation |
| G-009 | Skill boundary | `SKILL.md` states README patch is link subsection only |

## Composition / E2E

Not required to generate a real client `docs/PROJECT_OVERVIEW.md` in CI (optional fixture under `examples/` later).

## Security

Skill forbids secrets and production host literals; contract test may grep prohibition phrases.

## Manual sponsor check (recommended post-build)

- Fresh `test-new-tied-client` disposable tree: inherited guide present under `tied-bundle/docs/`; `.cursor/skills/project-overview/SKILL.md` after full install mode.