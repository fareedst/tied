# Test strategy — tied-vs-external-services-visual-comparison

**Plan-mode artifact.** No RED test files are written here. Checks run in `@non-tied-build`.

## Checks

| ID | Check | How | Pass condition |
| --- | --- | --- | --- |
| T1 | Count reproducibility | Re-run the counting rule from PLAN.md over the in-scope set. | Per-doc n and per-disposition counts match the data table exactly. |
| T2 | Scope completeness | Compare the in-scope list against the rule. | 57 services, none of the excluded docs present, every row links to an existing file. |
| T3 | Chart coverage | Compare the chart marker set to the table. | Every numbered marker has a table row; the xy-ai low-n point has the hollow marker. |
| T4 | Render and layout | Preview the Markdown (or open the SVG in a browser). | No overlapping labels on the headline chart; page usable at 16 px side gutter, no horizontal scroll at phone width. |
| T5 | Color gate | Grayscale render plus CVD simulation (deuteranopia, protanopia). | Each disposition separable by shape or stroke or label, not hue alone. Body text on fills meets WCAG 4.5:1. |
| T6 | Boundary | Grep the new file for `REQ-`, `ARCH-`, `IMPL-` token minting. | No new tokens. Existing token mentions only as references. |
| T7 | Caveat present | Check the reading guide and near the headline chart. | Text states that counts reflect each doc's own framing, not measured quality. |
| T8 | Dark-background legibility | Count `<text>` elements without `fill=` in each SVG; confirm each SVG has a `data-panel` white `<rect>`; render each SVG with rsvg-convert and inspect. | Zero unfilled `<text>`; both SVGs carry the white panel; labels readable in the render. |

## Security and data handling

No secrets, no external fetches. The counting script reads local files only, uses no network, and writes nothing into the repo.

## Out of scope

Visual regression tooling, interactive behavior (HTML artifact not chosen), and any `.gitignore` change (deferred to the sponsor).
