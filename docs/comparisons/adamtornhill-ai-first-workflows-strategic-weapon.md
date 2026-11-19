# AI-First Workflows: Code as a Strategic Weapon

| Field | Value |
| --- | --- |
| **Source** | [Adam Tornhill on Substack](https://adamtornhill.substack.com/p/ai-first-workflows-code-as-a-strategic) |
| **Authors** | Adam Tornhill (**Tornhill-reported**) |
| **Published** | 2026-11-11 (**Tornhill-reported**, page metadata) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the article body. |
| **Captured** | 2026-11-18 |
| **Analysis (sibling)** | [adamtornhill-ai-first-workflows-strategic-weapon-vs-tied-agent-management.md](adamtornhill-ai-first-workflows-strategic-weapon-vs-tied-agent-management.md) |
| **Plan (working)** | [PLAN-refine-pass1.md](../../tied-project/working/DOC-TORNHILL-AI-FIRST-WORKFLOWS-COMPARISON/PLAN-refine-pass1.md) |
| **Related capture (sibling)** | [dave-farley-spec-must-be-executable.md](dave-farley-spec-must-be-executable.md) (cited in post) |

---

## Why this file has no article body

An off-repo read was used to author the sibling analysis, but the **full post is not kept in-repo**. This stub retains metadata, **TL;DR**, and pointers. Read the essay at the **Source** link; do not paste Substack body or long test-code excerpts back into this repository.

**Off-repo read:** [AI-First Workflows: Code as a Strategic Weapon](https://adamtornhill.substack.com/p/ai-first-workflows-code-as-a-strategic)

---

## TL;DR

Summarizes themes used in the sibling analysis (**Tornhill-reported**; read off-repo for wording; not independently verified here).

- **Code for agents:** Agentic era inverts “code for humans first”; code still bridges human intent and machine execution and should stay **humanly inspectable** at boundaries (**Tornhill-reported**).
- **NL insufficient:** Prose specs and prompts lack precision; **SDD-as-artifact** leadership narrative is risky (**Tornhill-reported**); cites Farley on SDD diagnosis vs medium (**Farley-reported** via cite).
- **Code as machine instructions:** Code communicates with agents with precision and compactness; use it for **observable behavior**, not only as throwaway implementation (**Tornhill-reported**).
- **Workflow:** Purpose/constraints → **E2E tests** as living plan → commit tests → agents implement; iterate NL spec when edge cases teach (**Tornhill-reported**).
- **Inspectable tests:** Domain language and custom assertions so experts trust behavior without reading production code (**Tornhill-reported**).
- **Protect tests:** Commit before agent work because agents may weaken or delete failing tests (**Tornhill-reported**).
- **Cheap test iteration:** Agents enable sweeping test refactors that were painful under manual TDD (**Tornhill-reported**).
- **System-level outcomes:** Focus on endpoints, MCP tools, reports; delegate plumbing to agents (**Tornhill-reported**).
- **Discipline stack:** **Tornhill-reported** personal bar — 100% coverage, E2E per feature, automated multi-review; effectiveness **`not_measured`** in stdd.
- **Coder advantage:** Coverage gates do not prove **completeness**; executable inspectable specs are evidence non-coders lack (**Tornhill-reported**).

---

## Notes for stdd readers

- Claims above are **summary-only** for comparison traceability. They are **not** independently verified in Wave 1–2 and must not be treated as TIED methodology proof.
- This essay is **practitioner advocacy** tied to CodeScene/code-health research framing (**Tornhill-reported**), not a TIED product spec.
- **Wave 2:** [adamtornhill-ai-first-workflows-strategic-weapon-vs-tied-agent-management.md](adamtornhill-ai-first-workflows-strategic-weapon-vs-tied-agent-management.md) — AI-first E2E workflow × TIED agent management (**reference only**).
- **Wave 3:** [farley-executable-spec-compose.md §Inspectable boundary tests (Tornhill literacy)](../../tied-bundle/docs/farley-executable-spec-compose.md#inspectable-boundary-tests-tornhill-literacy) — [REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3](../../tied-project/requirements/REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3.yaml).