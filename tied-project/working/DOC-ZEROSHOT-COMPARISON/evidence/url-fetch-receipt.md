# URL fetch receipt — the-open-engine/zeroshot

| Field | Value |
| --- | --- |
| **URL** | https://github.com/the-open-engine/zeroshot |
| **Access** | Read-only GitHub API (`gh repo view`, `gh api contents`, `gh api readme`) |
| **Date** | 2026-11-26 |
| **Repo pushed** | 2026-11-26 (metadata) |
| **License** | MIT |
| **Primary language** | Rust |
| **Pasted body text** | none |

## Themes observed (paraphrase only)

- Positioned as a multi-agent graph engine for coding agents; the agent that writes the change is not the one that approves it.
- Process is a JSON graph enforced by the engine: writer, reviewers, end-to-end test, PR, CI, repair loop.
- Reviewers return enum verdicts; the graph routes on them. Retry limits are set by the graph, not by agents.
- Graphs are validated before a run starts (type mismatches, unbounded loops, unreachable branches).
- Reusable profiles; per-node agent and model selection across several harnesses (Claude Code, Codex, Copilot CLI, Pi, and contributed adapters).
- Delivery modes: working copy, branch, PR, or merge on GitHub, GitHub Enterprise, or GitLab.
- Plan decomposition into small PRs; cross-run Active Memory.
- Changelog: v8.0.0 replaced the former Node product with a native executable as the only runtime.

## Not read

- `docs/guides/review-loop.md`, `docs/guides/active-memory.md`, `docs/reference/cluster/graph.md` bodies.
- No tests, binaries, or bundled skill bodies were executed or copied.
