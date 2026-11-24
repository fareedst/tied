# Plan: rewrite a second batch of high-use docs with the documentation principles

Slug (non-tied-plan): `docs-principles-batch-2` → on build, save as `tied-project/non-tied-plans/docs-principles-batch-2/PLAN.md` plus `evidence/session-handoff.md`.

## Context

Batch 1 (`README.md`) is committed as `670ee44d`. This batch applies the same principles to more of the docs that agents and operators open most. Authority is `tied-bundle/docs/documentation-principles.md` (the `docs/design` copy is deleted in the working tree). Scope is the five docs plus one small code fix the user approved in refine: the two no-MCP wrapper scripts call a retired script (see "Script fix"). No TIED YAML, no REQ/ARCH/IMPL changes, no vocab RECORD.

## Batch selection (the "safe five")

I ranked `tied-bundle/docs/*.md` by inbound references from AGENTS, README, skills, bundle docs and vocab. The user chose the safe five: short, heavily used, and not tied to validators.

| Doc | Lines | Inbound refs | Why in scope |
| --- | --- | --- | --- |
| `sponsor-agent-relationship.md` | 46 | 91 | Most referenced after the checklist and `processes.md`, and it is short |
| `working-artifact-placement.md` | 137 | 27 | Placement policy read at close-out |
| `detail-files-schema.md` | 116 | 16 | YAML field reference |
| `LEAP.md` | 89 | 22 | Core loop explainer (`[PROC-LEAP]`) |
| `using-tied-without-mcp.md` | 56 | 14 | Operator fallback path, linked from README |

Excluded on purpose: the checklist (1221 lines, paired with the YAML tracker), `processes.md` (1725 lines, token-defined sections), and docs that eight or more test files name (`pre-handoff-verification-charter.md`, `harness-trace-observation-loop.md`). `ai-principles.md`, `citdp-policy.md` and `client-development-index.md` are already modified in the working tree.

## Findings per doc (verified by reading)

**`using-tied-without-mcp.md`** (highest value, has factual errors)
- Names `tools/bootstrap/copy-files.mjs`; that file does not exist. `tools/bootstrap/lib/lint-stale-layout.mjs` flags it as "removed; use install-layers.mjs". `tied-install.sh` runs `tools/bootstrap/tied-install-dispatch.mjs`.
- Names `copy_files` / `..\tied\copy_files`; neither exists, and the lint flags it as "use tied-install". Use `tied-install.cmd`.
- "Or use `./tied-install.sh` — you get the same result" is an unverified equivalence claim. After the script fix below the wrappers delegate to `tied-install`, so the claim becomes true and can be stated plainly.
- `./scripts/validate_tokens.sh` does not exist in the store. The text says "if your project has one", but give the MCP-free check as the verified path: the installed `.claude/skills/tied-yaml/scripts/tied-cli.sh` (exists in this repo; `scripts/tied-cli.sh` does not).
- "your project's `tied/`" is stale layout wording; the directories are `tied-project/` and `tied-bundle/`.
- The Reference section duplicates the Code and tests links.

**`LEAP.md`**
- §2 ("Why IMPL pseudo-code beats hunting") states efficiency and "fewer hallucinations" as fact with no evidence. Relabel as rationale or assumption (principles §5, §6) and compress §2.1–2.3 into one section.
- §4 summary table repeats §1. Keep one.
- The executable procedure is split across §1 pointer, §3.2 and §3.3 and the canonical `processes.md § LEAP`. State once that `processes.md` is authoritative and keep only the operator-facing steps here.
- Verify `tied-bundle/docs/ai-agent-tied-mcp-usage.md` and `implementation-decisions.md § Mandatory essence_pseudocode` exist; otherwise fix the pointers.

**`sponsor-agent-relationship.md`**
- No opening responsibility statement; the traceability line comes first.
- The Mermaid diagram has no caption, and its branch labels ("yes reversible", "needs evidence") do not map one-to-one to the table rungs. Rework the diagram to match the table, and restate it in the table (the table already carries the full meaning).
- Terms (**reversible choice**, **costly choice**, **delegated work envelope**) are used before they are defined. Link each to `../vocab/sponsor-agent-relationship.md` on first use.
- RP-1 and RP-2 are dense sentences; make them a small table (prompt, question, fail condition).

**`working-artifact-placement.md`**
- Structure is already good. The "Two-folder invariant" paragraph (line 33) packs four facts (client rule, installer behaviour, store rule, runtime writes) into one paragraph: split into a short list.
- Confirm the doc matches `LOCAL_WORKING_PREFIXES` in `mcp-server/src/working-root.ts` (line 9 says it must), and that linked docs exist (`request-evidence-envelope.md`, `tied-improvement-pending-work-queue.md`, `non-tied-plans/README.md`).
- Label the gray-zone table's defaults as policy, not observation, and trim the duplicated store-repo exception section.

**`detail-files-schema.md`**
- No statement of the document's single responsibility or reader; the opening paragraph is descriptive, not scoping.
- Long table cells (IMPL `code_locations`, `essence_pseudocode`) hide conditions; move conditions into short notes under the table.
- Verify fields against the validator or schema source before editing (`mcp-server/src`), and mark anything not enforced as guidance.
- Mixed time states: "Legacy layouts may still inline it" sits inside a current-behaviour table. Move it to a labelled "Deprecated or historical" note.

## Script fix (user-approved in refine)

**Finding (verified):** `bootstrap_without_mcp.sh` line 15 calls `copy_files.sh`, and `bootstrap_without_mcp.cmd` line 3 calls `copy_files.cmd`. Neither file exists, so both wrappers fail. README "Work without MCP" and `using-tied-without-mcp.md` direct users to them. No test references the wrappers.

**Fix (minimal):**
- `bootstrap_without_mcp.sh`: replace `copy_files.sh "$@"` with `tied-install.sh "${@:-.}"`. `tied-install.sh` with no arguments prints help, so the wrapper must keep its "no argument = current directory" contract by passing `.`.
- `bootstrap_without_mcp.cmd`: call `tied-install.cmd`, passing `.` when no argument is given.
- In both next-steps messages: `tied/` → `tied-project/` and `tied-bundle/`; `docs/adding-tied-mcp-and-invoking-passes.md` and `tied/docs/using-tied-without-mcp.md` → `tied-bundle/docs/...`; `copy_files` → `tied-install`; fix the header comment.
- Do not change `tied-install` behaviour. Note the installer refuses self-install, so running the wrapper with no argument from the store root is refused; document that in the doc.

**Boundary:** these two scripts are the only code touched. Verify `tied-bundle/docs/adding-tied-mcp-and-invoking-passes.md` exists before using that path.

## Approach (per doc, behaviour-preserving)

1. Open with one sentence stating responsibility and reader.
2. Define terms before use, linking to the vocab file; keep facts, assumptions and recommendations separate and labelled.
3. Keep one authoritative source for each fact; replace copies with links.
4. Restate each diagram in text; add a purpose caption; follow `tied-bundle/docs/methodology-diagrams.md`.
5. Remove obsolete content instead of appending corrections; use descriptive link text.
6. Keep filenames, top-level headings that other docs cite, and every `[TOKEN]` reference unchanged. A grep for inbound anchors found none into these five files, but re-run it at build.
7. Do not touch the docs excluded above, vocab files, or `tools/bootstrap/manifest.json` (it lists filenames only, no hashes).

## Test strategy (no RED files; plan mode)

- **Baseline first:** run `node --test tools/bootstrap/lib/client-refresh-parity.test.mjs` before editing and record the result. Its Parity B case reads `tied/docs/LEAP.md`, a path that does not exist in this checkout, so it may already fail or skip. Compare before and after; do not attribute a pre-existing failure to this batch.
- **Script check:** `bash -n bootstrap_without_mcp.sh`; then run it into a `mktemp -d` disposable client (needs a built store, `./build-workspace.sh`) and confirm `tied-project/` and `tied-bundle/` appear. Also run it with no argument inside the temp dir to confirm the `.` default. The `.cmd` cannot run on macOS: verify by inspection and report it as unverified.
- **Link and anchor check:** a one-off node script (scratchpad, not committed) that resolves every relative link and `#anchor` in the five files.
- **Fact checks:** `ls`/`grep` each file, script, function or token the docs name (listed above); fix the doc, not the code.
- **Stale-layout lint:** `lintStaleLayoutReferences('.', {roots:[<five files>]})` as in batch 1.
- **Self-check:** the six questions from `documentation-principles.md` per doc, results written to `evidence/session-handoff.md`.
- **Diff review:** `git diff --stat` shows only the five docs, the two wrapper scripts and the plan folder.

## Risks

- Several of these docs are copied into clients by `tied-install`; a rewrite changes what clients receive. Content must stay behaviour-preserving, and the parity test above is the guard.
- Rewriting `LEAP.md` risks changing methodology meaning. Keep the definitions in §1 verbatim; edit framing and evidence labels only.

## Refine log

- Verified to exist: `ai-agent-tied-mcp-usage.md`, `request-evidence-envelope.md`, `tied-improvement-pending-work-queue.md`, `non-tied-plans/README.md`, `working-root.ts`, `../vocab/sponsor-agent-relationship.md`, `../vocab/async-methodology.md`, `requirements.md`, `tied-install.cmd`, and the `Mandatory essence_pseudocode` heading in `implementation-decisions.md` (line 88).
- Verified: `LOCAL_WORKING_PREFIXES` in `working-root.ts` has seven entries (`gates/`, `gate-`, `adversarial-inquiry/`, `adherence/`, `jev/`, `pseudocode-analysis/`, `trajectories/`) and matches the doc's prefix row.
- Verified: `LEAP.md` is referenced only by file name or path in other docs (no section anchors), so section renumbering is safe.
- Not yet verified: the existence of `tied-bundle/docs/adding-tied-mcp-and-invoking-passes.md` (README links it, so likely present; check at build).
- New decision: fix the two wrappers (see "Script fix").
- Not executed: nothing edited, committed or run.

## Handoff

Build with `@non-tied-build` (one commit via `@non-tied-close`, scoped to the five docs, the two wrapper scripts and the plan folder). Excluded or deferred: the Core seven large docs, as separate section-by-section waves.
