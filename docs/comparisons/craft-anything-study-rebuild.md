# Storytold Craft Anything (study → build → check)

| Field | Value |
| --- | --- |
| **Source** | [storytold/craft-anything](https://github.com/storytold/craft-anything) · [ArtCraft](https://getartcraft.com/) community site |
| **Authors** | **Craft-reported** (storytold / ArtCraft community) |
| **Published** | Repo **created_at** 2026-10-31; active development through **pushed_at** 2026-11-21 (**target-repo-observed** API) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the README or agent standards body. |
| **Captured** | 2026-11-21 |
| **Analysis (sibling)** | [craft-anything-study-rebuild-vs-tied-agent-management.md](craft-anything-study-rebuild-vs-tied-agent-management.md) |
| **Plan (working)** | [PLAN-refine-pass1.md](../../tied-project/working/DOC-CRAFT-ANYTHING-COMPARISON/PLAN-refine-pass1.md) |

---

## Why this file has no article body

The Craft Anything README, screenshot assets, `docs/tools.md`, and shared `AGENTS.md` standards text are read **off-repo** at the **Source** link. This stub retains metadata, **TL;DR**, and pointers only. Do not paste README tables, tool catalogs, or `craft-contrib` standard bodies into repository paths.

**Off-repo read:** [github.com/storytold/craft-anything](https://github.com/storytold/craft-anything)

---

## TL;DR

Summarizes themes for the sibling analysis (**Craft-reported** / **target-repo-observed** / **Storytold-reported** where noted; not independently verified in stdd).

- **Mission:** Help anyone see how software works (sites, apps, games, files) and **craft a new version** with a coding agent, grounded in inspection evidence—not guesswork (**Craft-reported**).
- **Loop:** **Study** the original → **Build** a new project in a chosen stack → **Check** similarity (layout widths, self-tests, runs) → **Ready** for preview/play/refine (**Craft-reported**).
- **UX modes:** **Simple** guided project page vs **Advanced** full workbench (tools, disassembly, evidence ledger, agent console); same engine (**Craft-reported**).
- **Clean room default:** Refuses tools that read inside the target (code, files, page source); works from visible UI, screenshots, measured layout, visitor-visible text (**Craft-reported**). **Deep** mode enables full reads when the operator allows—still **not** an OS-level sandbox (**Craft-reported**).
- **Agent-ready:** Hundreds of tools exposed as CLI commands and MCP tools; `rebuild` from CLI; `craft-anything-cli mcp` for clients; setup wires coding-agent apps (**Craft-reported**).
- **Evidence discipline:** Tool results are evidence records with confidence, coverage, and limitations; large payloads paginate (**Craft-reported**).
- **Engine:** Pure **Rust** reverse-engineering/analysis stack with desktop (egui), CLI/MCP, and partial **WASM** web surfaces; status **early alpha** (**Craft-reported** / **target-repo-observed**).
- **AI boundary:** Invokes the operator's own coding agent (Claude Code first; ACP adapters for others); credentials stay with the agent vendor (**Craft-reported**).
- **Repository rules:** `AGENTS.md` copied from storytold/craft-contrib; RFC 2119 MUST/SHOULD; MCP automation requires explicit read/write roots (**target-repo-observed**).
- **stdd measurement:** No Craft Anything install, rebuild, or MCP session in this repo (**not_measured**).

---

## Notes for stdd readers

- Claims above are **summary-only** for comparison traceability. They are **not** TIED methodology proof unless labeled **TIED-existing** in Wave 2.
- Craft Anything optimizes **understanding and recreating external targets**—not the **`tied-project/`** REQ/ARCH/IMPL graph as system of record.
- Rebuild fidelity, clean-room legal posture, and SonarCloud/CodeRabbit badges are **`not_measured`** in stdd.
- **Wave 2:** [craft-anything-study-rebuild-vs-tied-agent-management.md](craft-anything-study-rebuild-vs-tied-agent-management.md) — Craft Anything × TIED agent management (**reference only**).
- **Wave 3:** **Defer** unless sponsor scopes operator doc for dual MCP (Craft + TIED YAML) or scoped **`add-feature`**.