# LazyCodex — summary

| Field | Value |
| --- | --- |
| **Source** | [GitHub — code-yeongyu/lazycodex](https://github.com/code-yeongyu/lazycodex) · docs: [lazycodex.ai](https://lazycodex.ai) (**Vendor-reported**) |
| **Authors** | Yeongyu Kim / Sisyphus Labs lineage via [oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent) (**Vendor-reported** / **target-repo-observed**) |
| **Published** | Ongoing open-source repo; primary language **TypeScript** (**target-repo-observed**) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the article body. |
| **Captured** | 2026-11-22 |
| **Analysis (sibling)** | [lazycodex-agent-harness-vs-tied-agent-management.md](lazycodex-agent-harness-vs-tied-agent-management.md) |
| **Related capture (sibling)** | [aws-multi-coding-harness-compare.md](aws-multi-coding-harness-compare.md) (multi-harness arena); [bdfinst-agentic-dev-team.md](bdfinst-agentic-dev-team.md) (Claude plugin team); [plannotator-review-inbox.md](plannotator-review-inbox.md) (human plan inbox) |

---

## Why this file has no article body

The source was used to author the sibling analysis, but the **full text is not kept in-repo**. This stub retains metadata, **TL;DR**, and pointers. Read at the **Source** link; do not paste vendor prose back into this repository.

---

## TL;DR

- **LazyCodex** packages **OmO (oh-my-openagent)** for **OpenAI Codex** as an “agent harness for complex codebases” — project memory, planning, execution, and verified completion (**Vendor-reported**).
- **Install:** `npx lazycodex-ai install` (no global npm); optional `--no-tui --codex-autonomous`; **`doctor`** subcommand for health (**Vendor-reported**).
- **Codex marketplace (experimental):** add `https://github.com/code-yeongyu/lazycodex`, install `omo@sisyphuslabs`; hooks require startup approval; background bootstrap and upgrade re-approval (**Vendor-reported**).
- **Three command pillars:** `$ulw-plan` (writes `plans/<slug>.md`, no product code), `$start-work` (executes plan with **Boulder progress**), `$ulw-loop` (loops until **Oracle-verified** completion; capped iterations) (**Vendor-reported**).
- **`$init-deep`:** generates hierarchical **`AGENTS.md`** project memory for large repos (**Vendor-reported**).
- **Skills:** specialist commands (`review-work`, `programming`, LSP, AST-grep MCP, UI/UX, slop cleanup, etc.) invoked with `$` prefix in Codex (**Vendor-reported**).
- **Sub-agent roles** (`explorer`, `librarian`, `plan`, `momus`, `metis`, `codex-ultrawork-reviewer`) via Codex `spawn_agent` / `agent_type` when supported (**Vendor-reported**).
- **Upstream sync:** `plugins/omo/**` and core harness track **oh-my-openagent**; `src/` is a submodule (**target-repo-observed** in repo `AGENTS.md` themes).

---

## Notes for stdd readers

- Claims above are **summary-only** for comparison traceability (**Vendor-reported** / **target-repo-observed** as labeled).
- Wave 2 sibling analysis holds the TIED mapping — **reference only**; effectiveness **`not_measured`** unless enrolled.
- **Wave 2:** [lazycodex-agent-harness-vs-tied-agent-management.md](lazycodex-agent-harness-vs-tied-agent-management.md) — LazyCodex × TIED agent management (**reference only**).