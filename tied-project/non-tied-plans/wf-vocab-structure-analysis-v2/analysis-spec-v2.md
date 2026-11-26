# Analysis spec v2 (frozen before first run)

Vocabulary, thresholds and head-token base rule: `frozen-vocab.json` (sha256 `05aa6e652289b70fae25174c6b3efb2610409b8b1dcf8c9e24c655071992888e`, identical to v1). This spec changes only what is listed under "Rule changes from v1". Everything else is v1 behaviour (`../wf-vocab-structure-analysis/analysis-spec.md`, `analyze.py`).

## Corpus

Unchanged from v1. Paths relative to `tied-project/`.

- REQ `requirements/REQ-WF_TRIAL*.yaml`; ARCH `architecture-decisions/ARCH-WF_TRIAL*.yaml`; IMPL `implementation-decisions/IMPL-WF_TRIAL*.yaml`; sidecars `implementation-decisions/IMPL-WF_TRIAL*-pseudocode.md`; working dirs `working/REQ-WF_TRIAL*/`.
- Text per unit: REQ, ARCH, IMPL YAML, sidecar, and in the working dir `checklist-tracker.yaml`, `CITDP-*.draft.yaml`, `PLAN.md`, `test-strategy.md`. `evidence/` is excluded (v1 deviation, kept).
- Unit key: suffix after the artifact prefix.

## Dialects

- **column0**: the sidecar has at least one column-0 `procedure|function|block NAME:` heading.
- **bulleted**: no column-0 heading, and at least one column-0 `## UPPER_SNAKE` heading (`^## [A-Z][A-Z0-9_]*\s*$`).
- **neither**: no blocks. Unmeasured (rule 6).

## Head-token scoring

Per line, in order:
1. Skip blank lines; skip lines whose stripped form starts with `#` or `##`, or with `Grammar-Version:`.
2. A line whose stripped form starts with `- ` is a bullet. Bullets are prose (not scored) **unless** the line lies inside a contract region (rule 1, bulleted dialect only).
3. Otherwise score: strip a leading `- ` marker if present, then the head token is the leading identifier `[A-Za-z_][A-Za-z0-9_]*`. A line with no leading identifier is a non-token line (not scored).
4. In-vocab iff the head token is in `frozen-vocab.json` `head_tokens`.

## Rule changes from v1

1. **Bullet contracts (bulleted dialect).** A contract region starts at a line whose stripped form, after removing a leading `- `, starts with `Contract:`. It continues over blank lines and over non-blank lines indented two or more spaces. It ends at the first non-blank line indented less than two spaces, or at the next heading. Bullet lines inside the region are scored per the head-token rule, after removing the `- ` marker. The `Contract:` line itself is scored, so `Contract` appears in the gap table. In the column0 dialect, bullets stay prose, as in v1.
2. **C2 lead comment.**
   - column0: passes if the first non-blank body line starts with `# [IMPL-`, or if the nearest non-blank line above the `procedure` heading starts with `- [IMPL-`.
   - bulleted: passes if the first non-blank line under the `## NAME` heading starts with `- [IMPL-`.
   - Other C-rules unchanged.
3. **Gap table.** For every out-of-vocab head token: total count, number of sidecars, and first sidecar path (sorted). Feeds no verdict.
4. **Dialect split.** Each sidecar is tagged with its dialect. Coverage and conformance are reported pooled and per dialect.
5. **Block definition (bulleted).** Blocks are `## UPPER_SNAKE` headings. Other `##` headings are section labels and are not blocks. Heading lines are not scored as head tokens.
6. **Unmeasured sidecars.** A sidecar with zero head tokens is unmeasured for coverage. A sidecar with zero blocks is unmeasured for conformance. Coverage FAILs if any sidecar is coverage-unmeasured. Conformance FAILs if any sidecar is conformance-unmeasured. Measured numbers are still reported, with unmeasured counts beside them. Unmeasured sidecars are excluded from the stability means and listed.

## Block conformance (C1 to C4)

- C1: block name matches `^[A-Z][A-Z0-9_]*$`.
- C2: lead comment, as in rule 2.
- C3: a contract line is present (`Contract:` after removing an optional `- `).
- C4: PRE, POST and EFFECTS each appear among the contract lines (`PRE:`, `POST:`, `EFFECTS:` after removing an optional `- `). In bulleted blocks, only lines inside the contract region count. In column0 blocks, lines after the contract line within the block count.

A block passes iff C1 to C4 all hold.

## Thresholds and rules (unchanged)

- Closed-set coverage: each sidecar ≥ 95%. Verdict PASS iff no unmeasured coverage sidecar and every measured sidecar is ≥ 95%.
- Type-token curve: identical to v1. Last quartile of units (ceil 25%, sorted keys); new share < 0.10 to PASS.
- Structural conformance: aggregate block pass rate ≥ 90%. Verdict PASS iff no unmeasured conformance sidecar and aggregate ≥ 90%.
- Cross-run stability: a measured unit is flagged if its coverage or conformance is more than 5 points below the mean of measured units. PASS iff no unit flagged and no unit unmeasured.

## Output

- `results_v2.json`: includes the sha256 of this spec file and of `frozen-vocab.json`. No timestamps. Byte-identical across runs.
- `RESULTS_v2.md`: verdicts, gap table, dialect split, unmeasured list, failing blocks, stability, and a v1 vs v2 table read from `../wf-vocab-structure-analysis/results.json`.
- `NOTES_v2.md`: hand-written after the run.
