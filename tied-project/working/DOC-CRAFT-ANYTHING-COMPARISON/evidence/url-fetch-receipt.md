# URL fetch receipt — Craft Anything (themes only)

| Field | Value |
| --- | --- |
| **URL** | https://github.com/storytold/craft-anything |
| **Fetched** | 2026-11-21 |
| **Method** | GitHub API (`gh api` README, `AGENTS.md`, `ci.yml`); **no** body pasted below |

## Themes observed (target-repo-observed / Craft-reported)

- **Pitch:** Study any website/app/game with inspection tools, have a coding agent build a clean-room recreation, compare and refine (**Craft-reported** README themes).
- **Four-step loop:** Study → Build → Check → Ready with operator approval cards and plain-language status (**Craft-reported**).
- **Modes:** Simple project UI vs Advanced workbench; shared engine (**Craft-reported**).
- **Clean room vs Deep:** Default refuses inner reads; Deep enables full tooling including optional Ghidra; not an OS sandbox (**Craft-reported**).
- **Agent surface:** ~320 tools as CLI subcommands and MCP; `rebuild` CLI path; setup connects coding-agent apps (**Craft-reported**).
- **Evidence:** Results as evidence records with confidence, coverage, limitations; paging via `core_evidence_browse` (**Craft-reported**).
- **Stack:** Pure Rust engine (L0–L6 crates), egui desktop, WASM web viewer, early alpha (**target-repo-observed**).
- **AI seam:** Runs user's own Claude/Copilot/Grok/ACP agents; no account handling in app (**Craft-reported**).
- **Governance:** Shared `AGENTS.md` from storytold/craft-contrib; RFC 2119; MCP requires `--automation-read-root` / `--automation-write-root` (**target-repo-observed** `AGENTS.md` head).
- **CI:** Shared `storytold/craft-common-actions` gate workflow on push/PR (**target-repo-observed**).
- **License:** MIT OR Apache-2.0 (**target-repo-observed**).
- **stdd:** No local install, rebuild, or MCP run (**not_measured**).