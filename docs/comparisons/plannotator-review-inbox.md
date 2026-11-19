# Plannotator (review & Inbox)

| Field | Value |
| --- | --- |
| **Source** | [backnotprop/plannotator](https://github.com/backnotprop/plannotator) |
| **Authors** | **target-repo-observed** — `backnotprop` org; individual authors not enumerated in stub |
| **Published** | Repository active **target-repo-observed** (`pushed_at` 2026-11-19 per API); product site [plannotator.ai](https://plannotator.ai/) (**Plannotator-reported** in README links) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the repository README. |
| **Captured** | 2026-11-18 |
| **Analysis (sibling)** | [plannotator-review-inbox-vs-tied-agent-management.md](plannotator-review-inbox-vs-tied-agent-management.md) |
| **Plan (working)** | [PLAN-refine-pass1.md](../../tied-project/working/DOC-PLANNOTATOR-REVIEW-INBOX-COMPARISON/PLAN-refine-pass1.md) |

---

## Why this file has no article body

The Plannotator README, installation docs, and agent guides are read **off-repo** at the **Source** link and [docs.plannotator.ai](https://docs.plannotator.ai/). This stub retains metadata, **TL;DR**, and pointers only. Do not paste README HTML tables, hook JSON, or `docs/agent-guides/` bodies into repository paths.

**Off-repo read:** [github.com/backnotprop/plannotator](https://github.com/backnotprop/plannotator)

---

## TL;DR

Summarizes themes for the sibling analysis (**Plannotator-reported** / **target-repo-observed** where noted; not independently verified here).

- **Framing:** Local **browser-based review workspace** so sponsors stay in the loop with coding agents: annotate plans and specs, review diffs and PRs, send structured feedback back into the agent session (**Plannotator-reported**).
- **Plan review:** Intercepts agent **plan mode** via per-harness **hooks** (e.g. Claude `ExitPlanMode`); opens review UI; approve proceeds, deny returns annotated feedback and can show plan diffs on revision (**target-repo-observed** README flow diagram themes).
- **Code review:** Slash commands / CLI for uncommitted changes, GitHub/GitLab URLs, GitButler/Jujutsu/Perforce paths; optional **guided review** where an agent orders diff “chapters” (**Plannotator-reported**).
- **Annotate:** Markdown files/folders, URLs, HTML (including live `localhost` via proxy), and the agent’s last message (**Plannotator-reported**).
- **Plannotator Inbox:** Consolidated local **inbox** for questions, files, and reviews from multiple agents and assistants; answers do not block agent sessions; `plannotator inbox` and **MCP** entry for non-plugin agents (**Plannotator-reported**).
- **Harness coverage:** Installer auto-wires plugins, hooks, and commands for many agents (Claude Code, Codex, Copilot CLI, Gemini, OpenCode, Pi, Amp, Droid, Kiro, etc.) (**Plannotator-reported** install table themes).
- **Extensions:** VS Code marketplace webview; export approved plans to Obsidian, Bear, Notion; encrypted **sharing** links with configurable disable (**Plannotator-reported**).
- **Terminal path:** Herdr Annotate and standalone TUI for markdown review without browser (**Plannotator-reported**).
- **Implementation:** **target-repo-observed** — TypeScript monorepo, Apache-2.0, Bun-oriented server stack; contributor `AGENTS.md` routes agents to focused guides under `docs/agent-guides/`.
- **Commercial:** Workspaces waitlist advertised (**Plannotator-reported**); open-source core remains local-first.

---

## Notes for stdd readers

- Claims above are **summary-only** for comparison traceability. They are **not** TIED methodology proof unless labeled **TIED-existing** in Wave 2.
- Plannotator is a **harness-adjacent human review product**, not TIED YAML/MCP. Wave 2 maps **sponsor agency**, **plan approval**, and **feedback loops** to TIED **sponsor-agent-relationship**, **refine-plan**, **`tied_sponsor_questions`**, and checklist gates — **not** adoption of Plannotator as TIED core.
- Review UX satisfaction and installer reliability are **Plannotator-reported** / **`not_measured`** in stdd.
- **Wave 2:** [plannotator-review-inbox-vs-tied-agent-management.md](plannotator-review-inbox-vs-tied-agent-management.md) — Plannotator × TIED agent management (**reference only**).
- **Wave 3 compose:** [plannotator-sponsor-review-plane-compose.md](../../tied-bundle/docs/plannotator-sponsor-review-plane-compose.md) — § Plan hooks vs refine-plan.