# LaneConductor (repository)

| Field | Value |
| --- | --- |
| **Source** | [meller/laneconductor](https://github.com/meller/laneconductor) |
| **Authors** | Repository owner `meller` (LaneConductor project) |
| **Published** | Last push 2026-11-25 (repository metadata) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce README or source text. |
| **Captured** | 2026-11-26 |
| **Analysis (sibling)** | [laneconductor-agent-management-vs-tied-agent-management.md](laneconductor-agent-management-vs-tied-agent-management.md) |
| **Related capture (sibling)** | [laneconductor-stop-guessing-what-your-agent-is-doing.md](laneconductor-stop-guessing-what-your-agent-is-doing.md) |

---

## Why this file has no article body

This is a read-only index for a comparison. No README text, file contents, or source tree is copied here. Read the repository link for originals.

---

## TL;DR

Paraphrased. Repository metadata and the top-level layout are the basis. Package-level and skill-level details were **not** read in this pass.

- Describes itself as a local-first control plane for AI-assisted development with a Kanban view. The core idea is Claude plus git, with each unit of work kept as a folder of Markdown files (state, spec, plan, test, conversation).
- Three Claude Code plugins from one marketplace: a Markdown-only base with commands and a read-only plan reviewer, plus two optional add-ons (a parallel-work connector and a board script).
- Lane pipeline: plan, implement, review, quality gate, merge. Quality gates decide completion.
- A board is published as a private artifact with a privacy scan that withholds files containing apparent secrets or contact data.
- An older database and daemon stack is kept at a legacy tag and is described as experimental and unmaintained.
- License is listed as "Other" in repository metadata. Read the LICENSE file before any reuse.

---

## Notes for stdd readers

- Vendor claims are **LaneConductor-reported**. Stars and metadata are not TIED evidence.
- Wave 2 analysis: [laneconductor-agent-management-vs-tied-agent-management.md](laneconductor-agent-management-vs-tied-agent-management.md).
