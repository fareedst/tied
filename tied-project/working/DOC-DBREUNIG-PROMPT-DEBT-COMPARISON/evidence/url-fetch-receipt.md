# URL fetch receipt — Drew Breunig “The Problem is Prompt Debt”

| Field | Value |
| --- | --- |
| **URL** | https://www.dbreunig.com/2026/06/22/the-problem-is-prompt-debt.html |
| **Fetched** | 2026-11-22 (read-only; themes only for Wave 1–2) |
| **Author** | Drew Breunig (**Breunig-reported**, dbreunig.com) |
| **Published** | 2026-06-22 (**Breunig-reported**) |

## Themes observed (no article body)

1. **Thesis:** Prototyping via plain-English prompts is fast for one-offs but a poor durable **specification** mechanism; “prompt debt” accumulates like technical debt.
2. **Symptoms (three):** (a) iteration slows as fixes add contradictory or repeated instructions; (b) team cannot maintain/read prompt templates; (c) **model lock-in** when hotfixes only work on one model (**Datadog-reported** GPT-4o concentration cited **Breunig-reported**).
3. **Mechanism:** NL imprecision + stochastic models; unrelated prompt text can shift behavior; repeated “fight the weights” rules (examples: Fable copyright sections, Claude Code multi-tool-call reminders, ChatGPT image silence rules — **Breunig-reported**).
4. **Studies cited **Breunig-reported**:** clinical question voice flip; NFL team spurious refusal effect; Berkeley enterprise model stickiness; Anthropic Fable skills degradation in release notes.
5. **Prevention (two principles):** (1) specify behavior with **measurements** (evals, metrics, typed specs) — tests as primary artifact for coding agents; (2) **stop hand-crafting prompts** — search/optimize against metrics (DSPy, GEPA named **Breunig-reported**); model swaps become chore not fire drill.
6. **Analogy:** compilers, query planners, GC — mature fields automate what was once hand-tuned craft.

**Proof boundary:** Receipt is operator paraphrase for comparison traceability only; not TIED methodology proof. Full text stays off-repo per stub policy.