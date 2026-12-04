# CodeFlow — summary

| Field | Value |
| --- | --- |
| **Source** | [GitHub — braedonsaunders/codeflow](https://github.com/braedonsaunders/codeflow) · demo: [codeflow-five.vercel.app](https://codeflow-five.vercel.app/) (**Vendor-reported**) |
| **Authors** | Braedon Saunders repo owner (**target-repo-observed** from GitHub metadata) |
| **Published** | Ongoing open-source; MIT license (**target-repo-observed**) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the article body. |
| **Captured** | 2026-12-04 |
| **Analysis (sibling)** | [braedonsaunders-codeflow-vs-tied-agent-management.md](braedonsaunders-codeflow-vs-tied-agent-management.md) |
| **Related capture (sibling)** | [morluto-rea-reverse-engineering.md](morluto-rea-reverse-engineering.md) (brownfield REA); [repopact-core-repository-governance.md](repopact-core-repository-governance.md) (repo governance graph) |

---

## Why this file has no article body

The source repository README was used to author the sibling analysis, but the **full text is not kept in-repo**. This stub retains metadata, **TL;DR**, and pointers. Read at the **Source** link; do not paste vendor prose back into this repository.

---

## TL;DR

- **CodeFlow** turns a GitHub URL or local folder into an **interactive architecture map**: dependency graph, per-file cards, zoom/drag exploration (**Vendor-reported**).
- **Zero-install path:** hosted web app or open cloned `index.html` with checked-in `vendor/` bundles — no build step required for basic self-host (**Vendor-reported** / **target-repo-observed**).
- **Change impact:** blast-radius view answers which files depend on a selection; PR URL paste for PR-scoped impact (**Vendor-reported**).
- **Quality lens:** A–F **health score**, pattern/anti-pattern hints, optional security heuristics (secrets, dangerous APIs, debug statements with optional safe-removal patch for some JS/TS cases) (**Vendor-reported**).
- **Ownership & activity:** contributor attribution per file; commit-frequency heatmap (**Vendor-reported**).
- **Privacy:** browser-local processing; token only in tab memory for private repos; local-folder mode without upload (**Vendor-reported**).
- **Exports:** JSON / Markdown / plain-text reports for automation (**Vendor-reported**).
- **CLI:** `codeflow` npm binary serves the same UI against a path (`npx codeflow .` theme) (**target-repo-observed** from `package.json`).
- **CodeFlow Card:** GitHub Action emits auto-updating SVG health badge on README merges (**Vendor-reported**).
- **Markdown graphs:** Obsidian-style `[[wiki-links]]` and relative markdown links as a note-layer graph (**Vendor-reported**).

---

## Notes for stdd readers

- Claims above are **summary-only** for comparison traceability (**Vendor-reported** / **target-repo-observed** as labeled).
- CodeFlow is **not** a TIED agent harness; Wave 2 maps it to **brownfield orientation** and MCP graph tooling — **reference only**; effectiveness **`not_measured`** unless enrolled.
- **Wave 2:** [braedonsaunders-codeflow-vs-tied-agent-management.md](braedonsaunders-codeflow-vs-tied-agent-management.md) — CodeFlow × TIED agent management (**reference only**).
- **Wave 3:** **Cancelled** (sponsor **2026-12-04**) — outreach complete; no follow-on TIED doc or REQ from this bundle.