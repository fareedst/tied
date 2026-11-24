# The Problem is Prompt Debt (Drew Breunig)

| Field | Value |
| --- | --- |
| **Source** | [Drew Breunig — The Problem is Prompt Debt](https://www.dbreunig.com/2026/06/22/the-problem-is-prompt-debt.html) — full article text is **not** stored in this repository |
| **Author** | Drew Breunig (**Breunig-reported**) |
| **Published** | 2026-06-22 (**Breunig-reported**) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the article body. |
| **Captured** | 2026-11-22 (summary for analysis); full-text capture **withheld** per stub policy |
| **Analysis (sibling)** | [dbreunig-prompt-debt-vs-tied-agent-management.md](dbreunig-prompt-debt-vs-tied-agent-management.md) |
| **Related capture (sibling)** | [dave-farley-spec-must-be-executable.md](dave-farley-spec-must-be-executable.md) (executable intent vs prose); [langchain-harness-engineering.md](langchain-improving-deep-agents-harness-engineering.md) (harness metrics) |
| **Plan (working)** | [PLAN-refine-pass1.md](../../tied-project/working/DOC-DBREUNIG-PROMPT-DEBT-COMPARISON/PLAN-refine-pass1.md) |

**Hero image (off-repo):** `https://www.dbreunig.com/img/proust.jpg` (**Breunig-reported**)

---

## Why this file has no article body

An off-repo read was used to author the sibling analysis, but the **full post is not kept in-repo**. This stub retains metadata, **TL;DR**, and pointers. Read the essay at the **Source** link; do not paste the HTML body, scraped sections, or long quoted system prompts back into this repository.

**Off-repo read:** [The Problem is Prompt Debt](https://www.dbreunig.com/2026/06/22/the-problem-is-prompt-debt.html)

---

## TL;DR

Summarizes themes used in the sibling analysis (**Breunig-reported**; read off-repo for wording; not independently verified here).

- **Core claim:** Plain-English prompts excel at **prototypes** but are a weak **engineering specification** for reliable systems; unpaid cost is **prompt debt**.
- **Symptom 1 — slowing iteration:** Edge-case fixes stack into repeated, conflicting instructions; one-line hotfixes stop working (**Breunig-reported**).
- **Symptom 2 — team paralysis:** Prompts/templates become illegible; runtime-assembled prompt segments drift without shared semantics (**Breunig-reported**).
- **Symptom 3 — model lock-in:** Hotfixes tuned to one model (e.g. GPT-4o) fail on successors; operators defer upgrades (**Datadog-reported** traffic stats cited **Breunig-reported**).
- **Why it happens:** Natural language is imprecise; models are probabilistic; unrelated prompt lines can change outputs; fixing errors often means **fighting the weights** with duplicated rules (**Breunig-reported** examples from leaked/vendor prompts).
- **Model versioning:** Models are not semver-clean software; enterprise stickiness on older models is **Breunig-reported** (Berkeley-led study cite).
- **Prevention A — measurements:** Evals, metrics, typed specifications—especially **tests** for coding agents—are legible shared artifacts (**Breunig-reported**).
- **Prevention B — prompt search:** Hand-crafted prompts should give way to **search/optimization** against metrics (DSPy, GEPA named **Breunig-reported**); model evaluation becomes routine maintenance.
- **Historical analogy:** Hand tuning yields to automation (compilers, planners, GC) in mature disciplines (**Breunig-reported**).

---

## Notes for stdd readers

- Claims above are **summary-only** for comparison traceability. They are **not** independently verified in Wave 1–2 and must not be treated as TIED methodology proof.
- Leaked third-party system prompts and study citations in the essay are **Breunig-reported**; stdd did not reproduce or audit those prompts.
- **Wave 2:** [dbreunig-prompt-debt-vs-tied-agent-management.md](dbreunig-prompt-debt-vs-tied-agent-management.md) — prompt debt × TIED agent management (**reference only**).
- **Wave 3:** [breunig-prompt-debt-compose.md](../../tied-bundle/docs/breunig-prompt-debt-compose.md) + [client eval playbook](../../tied-bundle/docs/prompt-debt-client-eval-playbook.md) — [REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3](../../tied-project/requirements/REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3.yaml).