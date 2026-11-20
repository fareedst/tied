# HumanMaxxing: skills, templates, and onboarding for AI coding agents

| Field | Value |
| --- | --- |
| **Source** | [pgartlan/humanmaxxing](https://github.com/pgartlan/humanmaxxing) |
| **Authors** | pgartlan (repository owner; see GitHub) |
| **Published** | First public release **0.1.0** (target-repo-observed **2026-07** repo creation) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the article body. |
| **Captured** | 2026-11-19 |
| **Analysis (sibling)** | [humanmaxxing-vs-tied-agent-management.md](humanmaxxing-vs-tied-agent-management.md) |
| **Related analysis (sibling)** | [google-agent-skills-vs-tied-agent-management.md](google-agent-skills-vs-tied-agent-management.md); [persante-sdd-skills-vs-tied-agent-management.md](persante-sdd-skills-vs-tied-agent-management.md); [claude-code-team-code-review-vs-tied.md](claude-code-team-code-review-vs-tied.md) |

---

## Why this file has no article body

The source was used to author the sibling analysis, but the **full text is not kept in-repo**. This stub retains metadata, **TL;DR**, and pointers. Read at the **Source** link and [humanmaxxing.ai](https://humanmaxxing.ai); do not paste vendor prose back into this repository.

---

## TL;DR

- **HumanMaxxing-reported / target-repo-observed:** Open **MIT** framework emphasizing **human judgment**, **craft**, and **trust** in AI-assisted development; companion site advertises measurable team process and **receipts** (effectiveness **not_measured** in stdd).
- Ships **generic** Claude Code–oriented **skills** (`SKILL.md` + optional `references/`), **templates** for project behavioral contracts, and a **getting-started** flow that **interviews**, surveys the repo, proposes an install plan behind a **human gate**, and records progress in a **resumable ledger**.
- **Eleven skills** cover the delivery loop: issue **start** (root-cause + reviewed plan), **review-plan**, **review-code** (multi-lens review + fix pass + second opinion; **sentinels** for downstream gates), **peer-review**, **worktree** management, **checkpoint** commits, **ship** (commit → PR → merge with blocking quality/E2E), **retro**, **trim** (context compaction with review checks), and repo **bootstrap** helpers for subagents and folder-level guidance.
- **Claude Code hooks** pack: protected-file guard, commit-while-checks-fail guard, pending-question reprint; onboarding installs in **warn** mode first (**HumanMaxxing-reported**).
- **Shell-first automation** (`ship`, hooks, lockfile tools, CI on `bash tests/run.sh`) with stated portability to other harnesses that read `SKILL.md` (Cursor, Codex, etc.) with **visible degradation** when a capability is missing.
- **hm-lock.sh** tracks which release each installed artifact came from; **hm-feedback.sh** sends only sponsor-approved onboarding notes (**HumanMaxxing-reported** privacy posture).

---

## Notes for stdd readers

- Claims above are **summary-only** for comparison traceability (**HumanMaxxing-reported** / **target-repo-observed** as labeled).
- Wave 2 sibling analysis holds the TIED mapping — **reference only**; effectiveness **not_measured** unless enrolled.
- Star count and runtime experiments were **not** run for this capture (GitHub metadata only).