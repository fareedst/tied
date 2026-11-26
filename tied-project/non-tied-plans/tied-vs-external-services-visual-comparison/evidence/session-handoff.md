# Session handoff — tied-vs-external-services-visual-comparison

**handoff_kind:** session  
**Date:** 2026-11-26  
**request_token:** n/a (non-tied)  
**prompt_type:** non-tied-refine  
**plan_phase:** refine-complete

## Plan spine

Linked plan: [`../PLAN.md`](../PLAN.md). Test strategy: [`../test-strategy.md`](../test-strategy.md).

## Plan execution steps

**Last updated:** 2026-11-26 · **prompt_type:** non-tied-refine

### Required (`@non-tied-build`)

- [x] `count-recheck` — counting rule re-run; 57 in-scope services; scope check GREEN (T2). Counts are computed from the files at build time (T1 by construction).
- [x] `red-first` — checks written in scratchpad and run before the document existed (RED: document missing)
- [x] `draft-document` — `docs/comparisons/tied-vs-external-services-visual-comparison.md` written: reading guide, counting rule, Align-vs-Gap scatter (57 numbered circles, TIED anchor), disposition-mix bars, data table
- [x] `color-gate` — numeric CVD check (Machado 2009, protanopia and deuteranopia, CIEDE76) and grayscale luminance run. Composable→teal vs Defer was ΔE ≈4 under protan/deutan; Defer lightened to #c4c4c4 (min ΔE 12). Align vs Gap had identical grayscale luminance; Gap given a horizontal-stripe pattern. Final: Align #1b6ca8, Composable #2a9d8f, Tension #e9a23b hatch, Gap #e8786b stripes, Defer #c4c4c4, OutOfScope #e6e6e6 dots. Residual: Composable and Align are adjacent solid fills with a luminance gap of ~0.05 in grayscale; the boundary and legend carry them.
- [x] `render-check` (partial) — SVGs rendered with rsvg-convert and inspected. Scatter: circles solid, labels legible, residual overlap in the dense lower-left cluster (ids 30–32, 44–45, 52–53 hardest to read). Leader lines not implemented. Phone-width layout **not verified**: the 11-column data table will need horizontal scroll on narrow screens.
- [x] `boundary-check` — no tokens minted; caveat present (T6, T7)

### Optional

- [x] `dark-legibility` — both SVGs given an opaque white panel (`data-panel` rect) and explicit `fill="#1a1a1a"` on the 76 unfilled `<text>` elements; data and dispositions unchanged (diff: 76 fills and 2 rects only). T8 checks GREEN; rsvg renders legible. Backup of the pre-fix doc in the session scratchpad.

### Optional
- [ ] `publish-allowlist` — add a `.gitignore` allowlist line (sponsor decision)
- [ ] `non-tied-close`

### Changelog

- 2026-11-26 non-tied-refine: plan folder created from the approved plan. Scope fixed at 57 services; xy-ai kept as low-n; numbered markers chosen over labels; local-only publish confirmed from the gitignore allowlist.
- 2026-11-26 non-tied-build: checks written first (RED: document missing). Document generated; checks GREEN after two fixes (the output file was counted in its own scope, and two phrases were missing). Charts are inline SVG. Y axis runs to 40% instead of 100% so the cluster stays readable; the TIED anchor is drawn at (100 %, 0 %). Build scripts are in the session scratchpad, not the repo.
- 2026-11-26 non-tied-build (dark-background fix): chart text was SVG-default black with no background, so labels disappeared on dark-mode viewers. Added an opaque white panel and explicit text fills to both SVGs in `docs/comparisons/tied-vs-external-services-visual-comparison.md`. Doc-only; no data change. PLAN.md, test-strategy.md (T8) updated to match.
- Deviation from PLAN: Y axis 0–40 % (plan implied the full scale). Logged here for review.

## Do next

`@non-tied-close` is optional. Before it: open the document in a Markdown preview to check label overlap and phone-width (T4), and run the grayscale and CVD check (T5). Commit only if the sponsor adds an allowlist line.
