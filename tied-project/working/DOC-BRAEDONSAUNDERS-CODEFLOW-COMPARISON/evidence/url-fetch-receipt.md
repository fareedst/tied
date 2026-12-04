# URL fetch receipt — braedonsaunders/codeflow

| Field | Value |
| --- | --- |
| **URL** | https://github.com/braedonsaunders/codeflow |
| **Fetched** | 2026-12-04 |
| **Method** | Read-only `gh api` / `gh repo view` (README decode, root listing, `package.json`, `card/` and `cli/` names); **no** vendor tree committed |
| **Body paste** | **None** — themes only |

## Observed themes (target-repo-observed / Vendor-reported)

- **CodeFlow** is a **browser-first** codebase architecture explorer: paste a GitHub URL or open local folders → interactive dependency graph, file cards, blast-radius views (**Vendor-reported**).
- **Privacy posture:** processing in the browser; GitHub token held in tab memory only; optional local-folder analysis without upload (**Vendor-reported**).
- **Analysis features (themes):** dependency graph and Code view; blast radius (“what breaks if I change this file”); git-based ownership; security heuristics (secrets, SQLi, eval, debug statements with optional `.patch` for safe removals); pattern/anti-pattern detection; A–F health score; commit activity heatmap; PR impact from PR URL (**Vendor-reported**).
- **Exports:** JSON/Markdown/plain-text reports for downstream tooling (**Vendor-reported**).
- **Distribution:** hosted demo on Vercel; self-host by opening `index.html` with vendored `vendor/` deps; optional **`npx codeflow .`** CLI serves same UI with watch (**target-repo-observed** from `package.json`).
- **CodeFlow Card:** GitHub Action under `card/` — SVG README badge recomputed on merge; optional PR comment receipts (**Vendor-reported** / **target-repo-observed** layout).
- **Stack themes:** single-page `index.html`, D3-style visualization topics on repo; MIT license (**target-repo-observed** metadata).
- **Tests:** `node --test` under `tests/` (**target-repo-observed** from `package.json` scripts).

## Not measured in stdd

- Live demo, local browser runs, GitHub Action execution, health-grade accuracy, or security-finding precision on stdd repositories.