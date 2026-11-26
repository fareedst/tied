# realfast principles — repository summary (read-only capture)

| Field | Value |
| --- | --- |
| **Source** | [realfastAI/principles](https://github.com/realfastAI/principles) (Apache-2.0; Ruby gem and Claude Code plugin) |
| **Authors** | realfast (Sidu Ponnappa and Ontic Pte. Ltd. credited as copyright holders in `NOTICE`) |
| **Published** | Repository public; latest CHANGELOG release `0.1.3` dated 2026-11-24 (**realfast-reported**, `CHANGELOG.md`) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the README or any source file. |
| **Captured** | 2026-11-26 |
| **Analysis (sibling)** | [realfast-principles-repository-vs-tied-agent-management.md](realfast-principles-repository-vs-tied-agent-management.md) |
| **Related capture (sibling)** | [dbreunig-prompt-debt.md](dbreunig-prompt-debt.md) — prompt-debt framing that overlaps the drift/debt framing here |

---

## Why this file has no article body

The repository's README and source are the vendor's material. This capture records only the link, repository metadata observed through the read-only GitHub API, and a paraphrased TL;DR. Vendor prose, README excerpts, and source trees are not copied into this repository.

---

## TL;DR

- **Gem and plugin** — a Ruby CLI (`principles`) that helps an agent map every place in a harness (CLAUDE.md / AGENTS.md, skills, subagents, hooks, scripts) that carries the same operating principle (**realfast-reported**, README).
- **Harness drift framing** — the same rule written in several harness files drifts apart; the vendor calls the accumulated result "debt" and proposes detecting it between files, not inside one file (**realfast-reported**).
- **Agent does the judgement, CLI keeps the books** — the CLI never edits the harness and calls no model; the agent reads and judges, and the CLI records maps, change detection, audits, and findings as JSON under a committed `.principles/` folder (**realfast-reported**, `lib/principles/` layout observed as **target-repo-observed**).
- **Change detection at session start and after commit** — plugin hooks report which mapped members changed since their last audit (**realfast-reported**; hook files `hooks/hooks.json` and `hooks/codex-hooks.json` observed as **target-repo-observed**).
- **Audit with citation checks** — a full audit asks the agent to judge whether mapped places still agree; the CLI checks that each cited passage exists and records the result (**realfast-reported**).
- **Findings must be fixed or recorded** — each finding is fixed, or deferred with a stated dependency; the README also lists a "rules stated twice / loaded but unused" trimming aid (**realfast-reported**).
- **Maturity signals** — Apache-2.0, about 30 GitHub stars at capture, Claude Code first with Codex partially supported and Pi planned; the README states Codex hook entries have not yet been tried in a real Codex session (**realfast-reported**, observed star count **target-repo-observed**).
- **Release discipline visible in the repo** — a changelog kept in Keep a Changelog form with curated, user-facing entries and a documented breaking change in 0.1.2 (**target-repo-observed**, `CHANGELOG.md`).

---

## Notes for stdd readers

- Vendor claims above are **realfast-reported** unless tagged **target-repo-observed**. No efficiency figures from the vendor are verified here.
- Proof boundary: nothing in this capture is evidence of TIED effectiveness. TIED-side comparison lives in the sibling analysis, which mints no tokens.
- Wave 1 exit: stub marker present; no article body or source extract committed; `.gitignore` allowlist added for both files.
