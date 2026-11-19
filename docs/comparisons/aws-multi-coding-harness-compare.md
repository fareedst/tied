# AWS multi-coding-harness-compare

| Field | Value |
| --- | --- |
| **Source** | [awslabs/multi-coding-harness-compare](https://github.com/awslabs/multi-coding-harness-compare) |
| **Authors** | **target-repo-observed** — `awslabs` org (Amazon Web Labs); individual authors not enumerated in stub |
| **Published** | Repository created **target-repo-observed** 2026-11-11; active through 2026-11-18 per API `updated_at` |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the repository README or source. |
| **Captured** | 2026-11-18 |
| **Analysis (sibling)** | [aws-multi-coding-harness-compare-vs-tied-agent-management.md](aws-multi-coding-harness-compare-vs-tied-agent-management.md) |
| **Plan (working)** | [PLAN-refine-pass1.md](../../tied-project/working/DOC-AWS-MULTI-CODING-HARNESS-COMPARE-COMPARISON/PLAN-refine-pass1.md) |

---

## Why this file has no article body

The MCHC README, launch runbook, IAM policy JSON, and Python modules are read **off-repo** at the **Source** link. This stub retains metadata, **TL;DR**, and pointers only. Do not paste README tables, `deploy.properties` templates, evaluator source, or UI assets into repository paths.

**Off-repo read:** [github.com/awslabs/multi-coding-harness-compare](https://github.com/awslabs/multi-coding-harness-compare)

---

## TL;DR

Summarizes themes for the sibling analysis (**AWS-reported** / **target-repo-observed** where noted; not independently verified in stdd).

- **Framing:** Local **arena application** that runs **Claude Code, Codex, and Kiro** against the same development work **in parallel**, preserving each product’s native agent loop, then **scores resulting implementations** with **Strands Evals 1.2.0** (**AWS-reported**).
- **Honesty boundary:** Real command execution, isolated checkouts, durable history, and exports; visible blockers when runtime, credentials, model, or checks fail—**no simulated coding stand-ins** (**AWS-reported**).
- **Two deployable parts:** **`arena/`** (web UI, API, worker, native adapters, evaluation engine, bootstrap/preflight) and **`harness_image/`** (AgentCore bundle build/deploy); linked only through **`deploy.properties`** and shared data-dir artifacts (**target-repo-observed** README architecture themes).
- **Isolation choices:** **`agentcore`** runs harnesses in **Bedrock AgentCore microVMs** (recommended for untrusted tasks; per-turn secret handling themes) vs **`native`** **macOS Seatbelt** sandbox with constrained writes and broad HTTPS egress (**AWS-reported**).
- **Operator bootstrap:** **`./bootstrap.sh`** with JSON-line stage output and **exit-code handoff** for humans and **any AI assistant**; canonical instructions in **`AGENTS.md`** + launch runbook (**target-repo-observed**).
- **Human in the loop:** Clarification and **approval mailboxes**; **`AUTO_APPROVE`** trades automatic in-sandbox harness permission answers against sponsor-facing approval cards (**AWS-reported**).
- **Configuration plane:** Gitignored **`deploy.properties`** holds AWS/account/bucket/repo-root coordinates; **`config.toml`** holds behavioral limits; **`REPOSITORY_ROOTS`** allowlist scopes target codebases (**AWS-reported**).
- **Security:** Prompt-injection warning on untrusted repos; loopback-only UI binding themes; AWS cost and IAM permission docs; **not for production** or sensitive data (**AWS-reported**).
- **Evaluation:** Custom **Strands** evaluators and rubric-weighted groups (acceptance/regression/candidate/project themes); judge and planning models on **Bedrock**; evaluation on **stored snapshots** without re-driving harnesses during judge (**target-repo-observed** paraphrase).
- **Data durability:** SQLite WAL store and per-comparison workspaces under configurable **`DATA_DIR`**; S3 archival/transfer paths when AgentCore is enabled (**AWS-reported**).
- **Implementation:** **target-repo-observed** — Python **3.12**, **Apache-2.0**, broad automated test suite themes; version **1.2.x** release train (**release note themes**).

---

## Notes for stdd readers

- Claims above are **summary-only** for comparison traceability. They are **not** TIED methodology proof unless labeled **TIED-existing** in Wave 2.
- MCHC is a **harness benchmarking and evaluation appliance**, not TIED YAML/MCP. Wave 2 maps **multi-harness comparison**, **sponsor approval**, and **empirical scoring** to TIED **HMEP**, **harness trace loop**, **checklist gates**, and **`tied_verify`**—**not** adoption of MCHC as TIED core.
- Arena win rates, judge scores, and AWS spend are **AWS-reported** / **`not_measured`** in stdd.
- **Wave 2:** [aws-multi-coding-harness-compare-vs-tied-agent-management.md](aws-multi-coding-harness-compare-vs-tied-agent-management.md) — MCHC × TIED agent management (**reference only**).
- **Wave 3 compose:** [aws-mchc-harness-arena-compose.md](../../tied-bundle/docs/aws-mchc-harness-arena-compose.md) — § Three-harness arena vs Strands evals vs **`tied_verify`**.