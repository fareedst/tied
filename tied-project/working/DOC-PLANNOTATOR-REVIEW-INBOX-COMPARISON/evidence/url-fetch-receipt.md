# URL fetch receipt — themes only

| Field | Value |
| --- | --- |
| **URL** | https://github.com/backnotprop/plannotator |
| **Fetched** | 2026-11-18 |
| **Method** | Read-only `gh api` (README, repo metadata, `AGENTS.md` head) — **no body paste** |

## Observed themes (paraphrase)

**target-repo-observed** unless noted **Plannotator-reported** (README/description).

- Tagline: workspace to stay in the loop with agents — shape, decide, plan, annotate, review code, share, send feedback to agents (**description field**).
- Local browser UI: annotate plans, specs, markdown, HTML; code review diffs/PRs; feedback returns to agent session (**README themes**).
- **Plannotator Inbox:** single local window for agent messages/questions/files; non-blocking (agents keep working); CLI `plannotator inbox`; MCP `plannotator inbox mcp` (**README themes**).
- Harness integration: plugins, hooks, slash commands for Claude Code, Codex, Copilot, Gemini, OpenCode, Pi, Amp, Droid, Kiro, etc.; plan mode wired via hooks (**README themes**).
- Plan flow: `ExitPlanMode` → hook → local server → browser → approve/deny + structured feedback (**README “How it works”**).
- Code review: local diff, GitHub/GitLab URL, GitButler/Jujutsu/Perforce; guided review chapters via agent (**README themes**).
- Herdr Annotate / TUI terminal annotation path (**README themes**).
- Install script from plannotator.ai; binary + per-agent config; `--minimal` mode (**README themes**).
- Sharing: encrypted links, 7-day expiry option; `PLANNOTATOR_SHARE=disabled` (**README themes**).
- VS Code marketplace extension; Obsidian/Bear/Notion plan export (**README themes**).
- Remote/SSH: fixed port behavior; security note on `0.0.0.0` listen (**README themes**).
- Repo: TypeScript, Apache-2.0, topics include plan-mode, code-review, agents, skills (**API metadata**).
- Contributor `AGENTS.md`: map to `docs/agent-guides/`; hard rules on UX, dual server runtimes, test sandboxes, no browser in tests (**AGENTS.md head — paraphrase only**).

## Not stored here

Full README, install tables, hook JSON, or agent-guide bodies.