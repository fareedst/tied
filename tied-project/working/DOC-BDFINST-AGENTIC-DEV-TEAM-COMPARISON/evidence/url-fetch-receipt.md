# URL fetch receipt — bdfinst/agentic-dev-team

| Field | Value |
| --- | --- |
| **URL** | https://github.com/bdfinst/agentic-dev-team |
| **Fetched** | 2026-11-22 |
| **Method** | Read-only `gh api` (README, `plugins/dev-team/README.md`, `CLAUDE.md`); **no** vendor tree committed |
| **Body paste** | **None** — themes only |

## Observed themes (target-repo-observed)

- Claude Code **marketplace** with three plugins: `dev-team`, `security-assessment`, `marketplace-dev` (**Bryan Finster / bfinster** marketplace).
- Feature spine **`/specs` → `/plan` → `/build` → `/pr`** with human approval between phases; Gherkin per plan slice; RED-GREEN-REFACTOR in `/build`.
- **Orchestrator** routes to persona agents; plan tier scales **plan-review critics** (acceptance, design, UX, strategic, parallelization).
- **`/code-review`** with **PreToolUse hook** blocking `git commit` until review pass file exists; bypass via `--no-verify` documented.
- **`/setup`** stack detection; installs `jq`, `python3`, linters/test runners, optional `gh`, semgrep, Playwright, docker scanners.
- **Security-assessment**: six-phase pipeline — recon, tool-first SAST, agent judgment, `ACCEPTED-RISKS.md` suppression, FP filter, exec report; shared **`codebase-recon`** contract with `dev-team`.
- Maintainer **CLAUDE.md**: deterministic tools over inference; specs/plans default to **GitHub issues** not files; mechanical findings → `repo_invariants.py` checks; extensive **hooks** guard (destructive, boundary, feature record, etc.).
- **Eval**: `evals/code-review-benchmark/` against Defects4J/BugsJS (**Vendor-reported** prerequisites).
- Published docs at **devteam.bryanfinster.com** (**Vendor-reported**).

## Not measured in stdd

- Plugin install, hook execution, benchmark sweeps, security pipeline runs on sample repos.