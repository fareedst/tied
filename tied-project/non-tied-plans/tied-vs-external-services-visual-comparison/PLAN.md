# Plan: TIED vs external services — visual comparison

**Slug:** `tied-vs-external-services-visual-comparison`  
**Track:** `@non-tied-refine` (this plan) → `@non-tied-build` → optional `@non-tied-close`  
**Source plan (pre-refine):** `~/.claude/plans/the-files-in-docs-comparisons-zippy-journal.md`  
**Inputs:** `docs/comparisons/*vs*.md` (in-scope set below)

## Scope

One new **visual** document that places TIED and each external-service comparison in spatial relation to the others. Doc-only; no product code, no TIED token writes.

| Boundary | Choice |
| --- | --- |
| Deliverable | `docs/comparisons/tied-vs-external-services-visual-comparison.md` |
| Publish | **Local only.** `docs/comparisons/*` is gitignored with an explicit allowlist (`.gitignore` lines 21–382). The file is not committed unless its path is added to the allowlist, which is a separate decision. |
| Format | Markdown with inline SVG charts and a data table. No HTML artifact. |
| Chart legibility | Each SVG carries its own opaque white panel (`<rect data-panel="1">`) and every `<text>` has an explicit dark fill, so labels stay legible whatever the viewer's theme (dark-mode preview included). Theme-aware SVG CSS rejected: Markdown viewers often strip SVG `<style>`. |

## Refine outcomes (Touchpoint 1 — RESOLVE)

| Question | Resolution |
| --- | --- |
| Which docs are "services"? | **Rule:** filename matches `*vs*.md`, has ≥1 disposition table, and is not internal. **Internal / excluded:** `qmm-kaizen-vs-tied.md` (methodology), `tied-vs-harness2.md` (internal), `software-engineering-degree-vs-tied.md` (curriculum, 908 cells, outlier), `system-one-jev-vs-laya.md`, `tied-vs-trail-code.md`, `tied-vs-well-known-methodologies.md`, `traefik-harness-engineering-vs-platform-engineering.md` (0 disposition tables). |
| Low-count docs? | `xy-ai-securing-agentic-ai-era-vs-tied-agent-management.md` has 9 cells. **Keep it, flagged low-n** (hollow marker). Do not drop. |
| In-scope count | **57 services** (computed read-only at refine time: 56 with n ≥ 10 plus the low-n one). |
| Chart point density | 57 points cannot take 57 text labels. **Use numbered markers** keyed to the data table. Label only the extremes and the TIED reference point. |
| Axes | X = **Align %** (concerns TIED already covers). Y = **Gap %** (concerns TIED does not cover). Bubble area = total counted cells n. |
| Counting rule | Count every table cell whose value equals Align, Composable, Tension, Gap, Defer, or OutOfScope (case-insensitive, markdown emphasis stripped). Counts span all disposition tables in each doc, not only the primary matrix. Record this rule in the document. |
| Color | ≤6 semantic hues, neutral for Defer and OutOfScope. Every disposition gets a legend name plus a non-hue cue (pattern or stroke). Run the grayscale and CVD gate. Hue and shape choices are made in build (Design mode). |
| TIED reference point | TIED has no disposition row against itself. Plot TIED as a fixed anchor at (100 % Align, 0 % Gap) and label it as a reference, not a measured service. |

**Gate:** resolved. The build may start.

## Evidence inputs (read-only)

| Role | Path |
| --- | --- |
| Dispositions vocabulary | `docs/comparisons/methodology-composition-matrix.md` §0 |
| Color contract | `.cursor/skills/informative-color-coding/SKILL.md`, `reference.md` |
| Palette guidance | `.claude/skills/dataviz/` (`references/palette.md`) |

## Deliverables (`@non-tied-build`)

| Artifact | Path |
| --- | --- |
| Visual comparison | `docs/comparisons/tied-vs-external-services-visual-comparison.md` |
| Plan folder | `tied-project/non-tied-plans/tied-vs-external-services-visual-comparison/` |

**Document sections:** reading guide and counting rule; headline spatial scatter (numbered, X = Align %, Y = Gap %, bubble = n); disposition-mix 100 % stacked bars sorted by Align; data table (service, source link, n, count and share per disposition, low-n flag); short reading of the clusters without over-claiming.

**Optional (Defer):** add the allowlist line in `.gitignore` only if the sponsor wants the file committed.

## Center-of-gravity

Disposition counts measure coverage **as framed in each source doc**. They are not product-quality scores, and no chart claims measured performance. The document must say so near the headline chart.

## Verification

See [test-strategy.md](test-strategy.md).
