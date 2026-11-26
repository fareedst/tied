# zeroshot — multi-agent graph harness for coding agents

| Field | Value |
| --- | --- |
| **Source** | [GitHub — the-open-engine/zeroshot](https://github.com/the-open-engine/zeroshot) |
| **Authors** | The Open Engine (org); maintainers per repository history |
| **Published** | Repository created 2025-12-25; metadata read 2026-11-26 |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the README or docs body. |
| **Captured** | 2026-11-26 |
| **Analysis (sibling)** | [the-open-engine-zeroshot-vs-tied-agent-management.md](the-open-engine-zeroshot-vs-tied-agent-management.md) |
| **Related capture (sibling)** | *(none)* |

---

## Why this file has no article body

This repository is a source-code project, not an article. Its README and docs are vendor material. Per the TIED three-wave policy, this file records only the link, metadata, and a paraphrased summary. It does not copy README text, docs pages, or source trees into the repository.

---

## TL;DR

- **The-Open-Engine-reported:** zeroshot is a multi-agent orchestration engine whose stated goal is to keep coding agents from approving their own work.
- **The-Open-Engine-reported:** the process is a JSON graph the engine enforces. The graph defines writers, reviewers, test steps, delivery (PR or merge), CI, and a repair loop back to the writer.
- **The-Open-Engine-reported:** reviewers return enum verdicts and the graph routes on them. Retry limits are set in the graph, and agents cannot raise them.
- **The-Open-Engine-reported:** graphs are validated before a run starts; type mismatches, unbounded loops, and unreachable branches are refused.
- **The-Open-Engine-reported:** graphs can be saved as reusable profiles and run across tasks.
- **The-Open-Engine-reported:** each node can use a different agent harness and model (Claude Code, Codex, Copilot CLI, Pi, and contributed adapters).
- **The-Open-Engine-reported:** plans split a large change into small PRs, each with required tests.
- **The-Open-Engine-reported:** a cross-run Active Memory gives agents lessons from earlier runs on the same repo or graph.
- **Repository-observed:** MIT license; Rust; v8.0.0 changelog replaced the former Node.js product with a native executable.

---

## Notes for stdd readers

- Vendor claims (including any benchmark on its blog) are **{Vendor}-reported** and are not TIED effectiveness evidence.
- Wave 2 analysis: [the-open-engine-zeroshot-vs-tied-agent-management.md](the-open-engine-zeroshot-vs-tied-agent-management.md) (reference only; no token mint).
