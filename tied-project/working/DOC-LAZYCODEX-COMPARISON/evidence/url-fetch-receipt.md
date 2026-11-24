# URL fetch receipt — code-yeongyu/lazycodex

| Field | Value |
| --- | --- |
| **URL** | https://github.com/code-yeongyu/lazycodex |
| **Fetched** | 2026-11-22 |
| **Method** | Read-only `gh api` (README decode, `package.json`, `AGENTS.md` prefix); **no** vendor tree committed |
| **Body paste** | **None** — themes only |

## Observed themes (target-repo-observed / Vendor-reported)

- **LazyCodex** positions as the **Codex** packaging of **[OmO (oh-my-openagent)](https://github.com/code-yeongyu/oh-my-openagent)** — “agent harness for complex codebases” with project memory, planning, execution, and verified completion (**Vendor-reported** tagline).
- **Primary install:** `npx lazycodex-ai install` (alias to `npx --yes --package oh-my-openagent omo install --platform=codex`); optional `--no-tui --codex-autonomous` (**Vendor-reported**).
- **Experimental Codex marketplace** path: add marketplace repo, install `omo@sisyphuslabs`, hook approval on startup, background bootstrap, `codex plugin marketplace upgrade` (**Vendor-reported**).
- **`npx lazycodex-ai doctor`** health report: plugin cache, hooks, MCP servers, agents, config (**Vendor-reported**).
- **Command spine:** `$ulw-plan` (strategic plan → `plans/<slug>.md`, no product code), `$start-work` (execute plan with **Boulder progress** until checkboxes done), `$ulw-loop` (self-referential loop until **Oracle-verified** completion; iteration caps 500 ultrawork / 100 normal) (**Vendor-reported**).
- **`$init-deep`:** hierarchical **`AGENTS.md`** / project memory for large repos (**Vendor-reported**).
- **Skills layer:** `review-work`, `remove-ai-slops`, `frontend-ui-ux`, `programming`, LSP, AST-grep MCP (`sg` binary), `rules`, `comment-checker` (**Vendor-reported** table themes).
- **Sub-agent roles** in `~/.codex/agents/`: explorer, librarian, plan, momus, metis, codex-ultrawork-reviewer; routed via `spawn_agent` / `agent_type` (**Vendor-reported**).
- **Repo layout:** TypeScript primary language; `src/` submodule to oh-my-openagent; synced `plugins/omo/**` from upstream (**target-repo-observed**).
- **npm package** `lazycodex-ai` v0.2.2; docs at **lazycodex.ai** (**target-repo-observed** from `package.json`).
- **GitHub stars** ~3941 at fetch time (**target-repo-observed** metadata; not TIED effectiveness proof).

## Not measured in stdd

- `npx` install, Codex hook execution, `$ulw-loop` completion claims, marketplace bootstrap, or live `doctor` output on operator machines.