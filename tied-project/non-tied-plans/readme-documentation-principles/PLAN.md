# Plan: apply documentation principles to README.md

Slug (non-tied-plan): `readme-documentation-principles` → on build, copy to `tied-project/non-tied-plans/readme-documentation-principles/PLAN.md`.

## Context

`README.md` (468 lines, TIED 4.3.0) is the store's front door. The principles in `docs/design/principles-for-documentation.md` were adopted into `tied-bundle/docs/documentation-principles.md` (the design file is deleted in the working tree; `HEAD` still has it). Use the bundle copy as the authority, with the HEAD version as the fallback. The README should meet them: one responsibility per section, a single source per fact, standalone sections, labelled information types and time states, and a clean self-check.

Scope: documentation only. No code, no TIED YAML, no product behavior changes. This is a non-TIED plan, so project REQ/ARCH/IMPL are untouched.

## Findings (README vs principles)

1. **Duplicated facts (§2 single source).**
   - Build and install commands appear in Quick start, Copy-paste spine, Store workspace build, TIED source repository setup, Getting started and Primary repo install.
   - MCP acceptance is duplicated in Quick start, step 2 and the Verify checklist.
   - The Windows build and install blocks repeat.
2. **Broken anchor (verified).** `#manual-mcp-acceptance` is linked at README lines 48 and 356, but no heading defines it. The content sits under `#### 2. Optionally enable the MCP server` (line 246) as the bold "**Cursor (manual accept)**" paragraph (line 252).
3. **Time and perspective (§6).**
   - The "Release highlights (4.3.0)" block mixes shipped features with REQ tokens and is not labelled as historical.
   - Most of it duplicates CHANGELOG, which is the single source.
   - "Ruby runner removed Phase 4b" is historical text inside a current-tooling list.
4. **Structure and predictable names (§2).**
   - Heading levels (verified from `grep ^#`): H1 title; H2 for top-level topics; H3 for Quick start subsections (lines 39, 70, 94, 106, 118), Methodology development layout (365); H4 (`####`) for numbered steps under Getting started (220, 246, 287) and for subsections of Primary implementation repository (316–352). The H4 usage breaks the H2/H3 hierarchy, so demote to H3 or fold into prose.
   - `## How to use this README` (line 16) sits above Quick start and is the only H2 that is a navigation table, not content. Keep it, but state its responsibility in one line.
   - `Context:` openers exist only on some sections.
   - Stray blank-line gaps appear at lines 67-69, 135-137 and 247-249.
5. **Conventions (§3).** Bare backtick-wrapped tokens like `[REQ-…]` appear in the highlights. Tokens should be rendered as `[TOKEN]` consistently, and there is decorative bold in the highlights.
6. **Visuals (§4, §8).**
   - The two Mermaid diagrams have no caption or purpose sentence.
   - The Claude MCP menu is a raw ASCII screenshot in a plain code fence. It needs a one-line purpose and a text restatement (the restatement already exists in prose, so keep that and label the fence).
7. **Accessibility (§8).** Some links are bare paths as text. Descriptive link text is already common, so fix only the exceptions: `[tools/bootstrap/README.md]`-style path-as-text links should become descriptive.
8. **Fact checks (§1, self-check "Correct").** Verify before editing:
   - version 4.3.0 matches CHANGELOG
   - `scripts/prepare_readme_demo.sh`, `tools/agentstream/README.md` and `scripts/test-new-tied-client.cmd` exist
   - the "Core seven" link target exists
   - `working/` symlink and layout-tree entries are accurate

## Approach

Minimal, behavior-preserving edits to `README.md` only. Do not rewrite voice or drop operator-critical commands.

1. **Verify facts** (Bash `ls`/`grep`; CHANGELOG version) and record any mismatches.
2. **Release highlights:** shrink to one sentence with a link to the CHANGELOG 4.3.0 entry and label it "Release summary (historical)". Move REQ-token lists out because the CHANGELOG owns them.
3. **De-duplicate** by making one section authoritative and linking from the others:
   - Authoritative build: "TIED source repository setup".
   - Authoritative client install: "Getting started with a new client project".
   - Authoritative MCP enable: add an explicit `### Manual MCP acceptance` heading to fix the broken anchor.
   - Quick start keeps only the four-step table and the copy-paste spine, plus links.
   - Remove the repeated "Store workspace build" subsection. Fold its unique macOS zsh note into the authoritative build section.
4. **Normalize headings:**
   - H2 for the top-level topics: Quick start, Explore TIED, Install and use, Spec-driven execution, Tooling and scripts, Repository layout.
   - H3 for subtopics under them, including Greenfield, Brownfield, Primary implementation repository and Methodology development layout.
   - Give every H2 a one-line `Context:` responsibility opener, and delete stray blank gaps.
5. **Conventions and visuals:**
   - Apply bold, backtick and `[TOKEN]` rules.
   - Add a one-sentence caption before each Mermaid block and before the Claude MCP menu fence.
   - Make path-only link text descriptive.
6. **Historical text:** move "Ruby runner removed Phase 4b" into a labelled "Deprecated or historical" note or drop it, with a CHANGELOG link.
7. **Do not touch** the TIED YAML, `AGENTS.md`, the bundle docs or the tests.

## Test strategy (plan mode: no RED files)

- **Link check:** every relative link and `#anchor` in README resolves. Use a one-off `grep`/node script in the scratchpad (not committed).
- **Self-check:** run the six self-check questions from `tied-bundle/docs/documentation-principles.md`, and note any "no" answers in `evidence/session-handoff.md`.
- **Regression (verified):** the three tests that mention `README.md` (`tools/bootstrap/lib/lint-stale-layout.test.mjs`, `tools/bootstrap/lib/client-tool-use-bootstrap.test.mjs`, `mcp-server/packages/cli/src/branch-check.test.ts`) use temp fixtures, not the store README, so they are not affected by the edit. Still run `lint-stale-layout` against the edited store README, because it scans `README.md` at the repo level. Note that `tools/bootstrap/lib/methodology-composition-matrix-farley-executable-spec-row.test.mjs` is already modified in the working tree and is unrelated.
- **Anchor check:** after the edit, every `#anchor` in README must match a heading. Current broken anchor: `#manual-mcp-acceptance`.
- **Diff review:** confirm only README.md changed (`git diff --stat`). No commit unless the user asks.

## Resolved decisions (refine)

- Authority: `tied-bundle/docs/documentation-principles.md` (adopted copy). The deleted `docs/design` file is not used.
- Edit depth: **consolidate**. Cut Release highlights to a CHANGELOG link, and make one section authoritative for build, install and MCP. All other sections link to it.
- On build, save this plan as `tied-project/non-tied-plans/readme-documentation-principles/PLAN.md`, together with `evidence/session-handoff.md` § Plan execution steps.

## Refine log

- Verified: CHANGELOG `[4.3.0]` exists (line 48). `scripts/prepare_readme_demo.sh`, `tools/agentstream/README.md`, `scripts/test-new-tied-client.cmd`, `tied-project/vocab/routing.md`, `tied-bundle/docs/documentation-principles.md`, `docs/tied-experience/index.md` and `tied-bundle/docs/methodology-diagrams.md` all exist.
- Corrected: the broken anchor and the heading-level findings are now stated with line numbers. Test scope is now verified.
- Not executed: no README edits, no commits, no `PLAN.md` written under `tied-project/non-tied-plans/` (the user said "keep plan; no exec").

## Handoff

Plan-mode outputs to write on build: `PLAN.md` and `evidence/session-handoff.md` under the slug folder. Next step: `@non-tied-build` (or `@non-tied-refine` to adjust).
