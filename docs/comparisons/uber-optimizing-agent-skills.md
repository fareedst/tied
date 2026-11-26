# How Uber Evals 1 Million Agent Skill Invocations a Month

| Field | Value |
| --- | --- |
| **Source** | [Uber Engineering Blog](https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/) |
| **Authors** | Andrew Mager, Jason Varbedain, Uday Kiran Medisetty |
| **Published** | 2026-11-23 |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the article body. |
| **Captured** | 2026-11-26 |
| **Analysis (sibling)** | [uber-optimizing-agent-skills-vs-tied-agent-management.md](uber-optimizing-agent-skills-vs-tied-agent-management.md) |
| **Related analysis (sibling)** | [google-agent-skills-vs-tied-agent-management.md](google-agent-skills-vs-tied-agent-management.md) (skill release gates and eval suites) |

---

## Why this file has no article body

The source was used to author the sibling analysis, but the **full text is not kept in-repo**. This stub retains metadata, **TL;DR**, and pointers. Read at the **Source** link; do not paste vendor prose back into this repository.

---

## TL;DR

- Uber's shared skills marketplace grew from one skill to more than 5,000 in about a year, with over one million invocations in a month (**Uber-reported**).
- The article frames skill management, quality, efficiency, and distribution as the hard problems at that scale, and warns that a skill can break silently when models, tools, or harnesses change.
- Skills use **three-stage progressive disclosure**: a short name and description always loaded, a body loaded when the skill runs (kept under about 500 lines), and scripts and references loaded only on demand.
- Uber writes a spec first and generates `SKILL.md` and test prompts from it, recompiling when a model or agent changes.
- A lint-style rule set checks steps (numbered, one objective, verifiable), concrete commands, and an error-recovery table of failures and fixes.
- The eval mix is roughly 5% golden cases, 80% real prompts graded on trajectory, and 15% author-judged cases. Pass rates of 70–90% are described as more useful than 100%.
- Ablation (with and without the skill, blind judging) reports that skills made sessions more successful and cheaper in most cases (**Uber-reported**).
- Cost levers include moving deterministic steps into scripts, running skills in cheaper worker subagents, injecting small script output at load time, and moving polling out of the main session (**Uber-reported** percentages).
- A "papercut" skill lets agents file structured friction reports, which are triaged into fixes (**Uber-reported**).
- Code-mode utility scripts replace preloaded tool definitions for high-volume flows, and Uber blocks `.mcp.json` files in skills and plugins (**Uber-reported**).

---

## Notes for stdd readers

- Claims above are **summary-only** for comparison traceability (labeled **Uber-reported** where they are vendor metrics).
- Wave 2 sibling analysis holds the TIED mapping — **reference only**; effectiveness not_measured unless enrolled.
- The article covers runtime skills at marketplace scale. This repository's bundled prompt-type skills are explicit-only, document-producing workflows, so only the authoring and evaluation lessons transfer directly.
