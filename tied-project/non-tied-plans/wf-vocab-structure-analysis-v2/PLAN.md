# Plan: WF-trial vocab and structure analysis, v2 pass

Slug: `wf-vocab-structure-analysis-v2` · Prompt type: `non-tied-plan` · Baseline: `tied-project/non-tied-plans/wf-vocab-structure-analysis/` (v1, results in `RESULTS.md`, `NOTES.md`) · Status: planned, not built

## Context

v1 ran on the 41 WF-trial units. All four checks FAILED (closed-set coverage 71.96%, last-quartile new share 11.21%, conformance 47.5%, stability 16/35 flagged). The v1 analysis also left two problems open:

1. Seven sidecars use a bulleted contract format. The v1 head-token rule treated bullets as prose, so those seven were never measured.
2. C2 (lead comment) accepted only the in-body `# [IMPL-` form. Many blocks use a `- [IMPL-…]` bullet above the `procedure` line. Those blocks were scored as failures.

v2 fixes both gaps and keeps v1 as the baseline. v2 does not re-tune the vocabulary to make the numbers pass. Gaps are reported, not absorbed.

## Decisions (sponsor answers)

| # | Question | Decision |
| --- | --- | --- |
| D1 | How to measure the bulleted-contract sidecars | **Measure bullet contract lines.** Strip the `- ` and `  - ` markers from contract lines, then apply the same head-token rule. All 35 sidecars are measured. |
| D2 | Does a bullet lead satisfy C2 | **Yes, either form.** Accept an in-body `# [IMPL-` line, or a `- [IMPL-` line directly above the procedure heading. |
| D3 | Vocabulary for undocumented verbs | **Frozen documented set plus a gap table.** The v1 vocabulary stays frozen. Undocumented verbs (EMIT, SET, ASSERT, WRITE, PROCEDURE, Contract, and others) are listed with counts in a gap table. Coverage is scored against the documented set only. |
| D4 | Block and contract boundaries in the bulleted dialect (refinement) | **Safe default taken.** A block in the bulleted dialect is a `## UPPER_SNAKE` heading section. Other `##` headings are section labels, not blocks. The lead is the first non-blank line under the heading, so D2's lead rule applies to it as well. A contract runs from its `- Contract:` line through the following lines that are indented two or more spaces. It ends at the first line with less indentation, or at the next heading. |
| D5 | Sidecars that cannot be measured (refinement) | **Safe default taken.** A sidecar with zero head tokens, or zero blocks, is reported as **unmeasured**. Any unmeasured sidecar makes its check FAIL. v1 let such sidecars drop out silently, which made the verdict look better than the evidence. |

## Preconditions

- The v2 vocabulary is the v1 `frozen-vocab.json` head-token list, unchanged. Its sha256 must match the v1 value recorded in `RESULTS.md`. Any change is a re-plan, not a build step.
- The v1 folder is read-only in this pass. Its results are the baseline.

## Changes from v1

Rule changes, each frozen before the run:

1. **Head-token rule, bullet contracts.** Within a contract (D4 boundaries), a line starting `- ` or `  - ` is scored. The marker is stripped, then the leading identifier is the head token. Bullets outside a contract stay prose, as in v1. The `- Contract:` line itself scores `Contract`, which is out of vocab and appears in the gap table.
2. **C2 (lead comment).** Passes if the first non-empty line of the body is `# [IMPL-`. It also passes if a `- [IMPL-` line appears directly above a `procedure` heading, with no intervening non-blank line (column0 dialect). In the bulleted dialect, the first non-blank line under the `## NAME` heading is the lead, and it passes if it starts `- [IMPL-` (D4). The lead form is the only thing this rule changes. Whether the rest of the block is conformant is still decided by C1, C3 and C4.
3. **Gap table.** Every out-of-vocab head token is listed with count, file count, and first file, in the report. The gap table feeds no verdict. It exists so the gap is visible.
4. **Dialect split.** Each sidecar is tagged `column0` or `bulleted`. A sidecar with column-0 `procedure` headings is `column0`. A sidecar with no such heading but with `## UPPER_SNAKE` sections that contain `- Contract:` is `bulleted`. Results are reported both pooled and by dialect, so a dialect difference cannot hide inside the pooled number. A sidecar that is neither is unmeasured (D5).
5. **Block definition, bulleted dialect (D4).** Blocks are the `## UPPER_SNAKE` heading sections. Other `##` headings, such as `## Model ref resolver`, are section labels and are not scored as blocks. `## NAME` lines themselves are not head tokens, as in v1.
6. **Unmeasured sidecars (D5).** A sidecar with zero head tokens, or zero blocks, is listed as unmeasured. The coverage check and the conformance check each FAIL if any sidecar is unmeasured. Measured numbers are still reported, with the unmeasured count next to them.

Thresholds, the type-token rule, the cross-run stability rule, and the coverage-per-sidecar rule are unchanged from v1. Tightening or loosening them is a re-plan, not a build step.

## Corpus

Unchanged from v1: 36 REQ, 36 ARCH, 36 IMPL YAML, 35 sidecars, 41 working dirs, 41 units. The exact counts are re-checked in the build step, and any drift is recorded.

## Build steps (next leaf: `@non-tied-build`)

1. Confirm `frozen-vocab.json` hash matches v1. Copy the v1 `analyze.py` into the v2 folder as `analyze_v2.py`, then apply only rule changes 1–6 above and nothing else.
2. Freeze `analysis-spec-v2.md` with the rules. Record its sha256 in `results_v2.json`.
3. Run v2 twice and diff the outputs for determinism.
4. Hand-count five sidecars independently, including at least one bulleted-contract sidecar.
5. Write `RESULTS_v2.md`, `results_v2.json`, and `NOTES_v2.md`. Include a v1 vs v2 comparison table, with each change and its effect on each number.
6. Add a gitignore rule for the v2 folder, matching the v1 rule.

## Verification

- `results_v2.json` is byte-identical across two runs.
- Hand counts match the script for five sidecars, including one bulleted sidecar.
- The v1 folder is unchanged (`git status` shows no change there).
- The v1-vs-v2 table reports, for each number, what changed and why.
- Every verdict is PASS or FAIL against the unchanged thresholds.

## Risks and routing

- **Expect the verdicts to move.** D2 may lift conformance. D1 adds seven sidecars the v1 vocabulary may not cover. Neither is a reason to change the thresholds. Report what moves.
- **Gap table is not coverage.** An undocumented verb is a finding about the documented grammar. It is not a failure of the corpus, and it is not a reason to extend the vocabulary in this pass.
- **Plan track only.** No product code and no TIED REQ/ARCH/IMPL writes. If the result later justifies a vocabulary change, that is a new plan with its own freeze.
- **Refinement risk (D4).** The bulleted dialect has a lead below its heading. D2 only spoke of a lead above the heading. Accepting the below-heading lead is a judgment call. It is recorded as D4, so the sponsor can reverse it before the freeze.
- **Gate.** D1–D5 are answered above, so planning may proceed. D4 and D5 were taken as safe defaults during refinement, not asked of the sponsor.
