# Agentic Dev Team (bdfinst) — summary

| Field | Value |
| --- | --- |
| **Source** | [GitHub — bdfinst/agentic-dev-team](https://github.com/bdfinst/agentic-dev-team) · docs: [devteam.bryanfinster.com](https://devteam.bryanfinster.com/) (**Vendor-reported**) |
| **Authors** | Bryan Finster / bdfinst marketplace maintainers (**target-repo-observed** from repo identity) |
| **Published** | Ongoing open-source plugin repo (primary language **Python** per GitHub metadata, **target-repo-observed**) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the article body. |
| **Captured** | 2026-11-22 |
| **Analysis (sibling)** | [bdfinst-agentic-dev-team-vs-tied-agent-management.md](bdfinst-agentic-dev-team-vs-tied-agent-management.md) |
| **Related capture (sibling)** | [persante-sdd-skills.md](persante-sdd-skills.md) (wiki SDD skills); [claude-code-team-code-review-vs-tied.md](claude-code-team-code-review-vs-tied.md) (Anthropic PR review essay) |

---

## Why this file has no article body

The source was used to author the sibling analysis, but the **full text is not kept in-repo**. This stub retains metadata, **TL;DR**, and pointers. Read at the **Source** link; do not paste vendor prose back into this repository.

---

## TL;DR

- **Three Claude Code plugins** in one marketplace: **`dev-team`** (persona orchestrator + `/specs`→`/plan`→`/build`→`/pr`), **`security-assessment`** (tool-first SAST pipeline + red-team), **`marketplace-dev`** (plugin scaffolding and audit) — **target-repo-observed**.
- **`dev-team`** installs via `claude plugin marketplace add bdfinst/agentic-dev-team` then `dev-team@bfinster`; project onboarding uses **`/setup`** for stack-aware tool install and `CLAUDE.md` — **Vendor-reported** in README.
- **Feature workflow**: specify intent and acceptance (consistency gate) → plan with **Gherkin** slices and multi-persona plan critics → **TDD build** with inline review checkpoints → **`/pr`** quality gates and PR open — **Vendor-reported**.
- **Commit gate**: **PreToolUse hook** blocks `git commit` until **`/code-review`** produces a pass artifact; `--no-verify` bypass documented — **Vendor-reported**.
- **Security plugin** shares **`codebase-recon`** and **`ACCEPTED-RISKS.md`** with dev-team; phases mix deterministic scanners (semgrep, gitleaks, trivy, etc.) and judgment agents — **Vendor-reported**.
- Maintainer rules favor **deterministic tools over model guesses**, default **GitHub issues** for specs/plans (file fallback only without GitHub), and converting repeat mechanical findings into **repo invariant checks** — **target-repo-observed** in `CLAUDE.md`.
- **Benchmark harness** for `/code-review` against Defects4J/BugsJS exists; live corpus sweeps need local dataset installs — **Vendor-reported**.

---

## Notes for stdd readers

- Claims above are **summary-only** for comparison traceability (**Vendor-reported** / **target-repo-observed** as labeled).
- Wave 2 sibling analysis holds the TIED mapping — **reference only**; effectiveness **`not_measured`** unless enrolled.