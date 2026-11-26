# Stop guessing what your agent is doing

| Field | Value |
| --- | --- |
| **Source** | [LaneConductor](https://laneconductor.com/posts/stop-guessing-what-your-agent-is-doing.html) |
| **Authors** | Not stated on the page. First-person author of the LaneConductor project (linked profiles attribute it to the LaneConductor maintainer). |
| **Published** | 2026-11-22 |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the article body. |
| **Captured** | 2026-11-26 |
| **Analysis (sibling)** | [laneconductor-agent-management-vs-tied-agent-management.md](laneconductor-agent-management-vs-tied-agent-management.md) |
| **Related capture (sibling)** | [laneconductor-repository.md](laneconductor-repository.md) |

---

## Why this file has no article body

This file is a read-only index for a comparison. It is not a copy of the post. The post text, its layout, and its navigation are not reproduced here. Read the source link for the original.

---

## TL;DR

Paraphrased. Every claim below is **LaneConductor-reported**.

- Coding agents usually show what they did only at the end, and some runs record nothing about where the effort went. The author wants agent work to be visible and measurable.
- A "track" is a folder of plain files in git. The plan is a checkbox list of phases that a person can read and edit before code is written.
- The agent ticks a box when a task and its check pass. A board reads the git files, so progress, failed checks, and parked items are visible without scrolling a chat.
- Post-run measurement works like an `EXPLAIN` for agent work. A local command joins session records with track git history and reports cost by lane and phase. The agent does not report its own numbers.
- The main finding: cost comes mostly from how much context the agent carries on each reply, not from what it writes.
- Sub-agents with fresh context are argued to cost far less than long main-session work. The project default now sends lane work to a sub-agent unless the user says otherwise.
- The same analysis was applied to the author's own long coordinating conversation.
- A board panel ranks suggested actions (High, Medium, Low) by counting how many recent tracks triggered each rule. The rules use token counts, not a model.
- Stated limits: one repository, a few tracks, possible double-counting from overlapping time windows, and many runs with no recorded start time. The author calls it a personal, exploratory project.

---

## Notes for stdd readers

- Proof boundary: all figures are vendor-reported and are not TIED evidence. Effectiveness for TIED is `not_measured`.
- Wave 2 analysis: [laneconductor-agent-management-vs-tied-agent-management.md](laneconductor-agent-management-vs-tied-agent-management.md).
