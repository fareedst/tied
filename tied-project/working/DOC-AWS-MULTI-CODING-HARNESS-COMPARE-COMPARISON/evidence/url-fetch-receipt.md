# URL fetch receipt — themes only

| Field | Value |
| --- | --- |
| **URL** | https://github.com/awslabs/multi-coding-harness-compare |
| **Fetched** | 2026-11-18 |
| **Method** | Read-only `gh api` (README head, repo metadata, `AGENTS.md` head, release note themes) — **no body or source paste** |

## Observed themes (paraphrase)

**target-repo-observed** unless noted **AWS-reported** (README/description).

- Product: local comparison app dispatching **Claude Code, Codex, and Kiro** on the same development task **concurrently**, keeping each harness’s native agent loop (**README opening**).
- Evaluation: generated implementations judged with **Strands Evals 1.2.0** and custom evaluators; missing runtime/credential/model surfaces as visible blockers, not simulated work (**README**).
- Architecture split: **`arena/`** UI/API/worker/adapters vs **`harness_image/`** AgentCore bundle deploy; shared **`deploy.properties`** and file artifacts (`agentcore-runtimes.json`, version lock) (**README architecture table**).
- Runtimes: **`agentcore`** (Bedrock AgentCore microVM, per-turn secret transfer, recommended for untrusted tasks) vs **`native`** (macOS Seatbelt sandbox with constrained writes) (**README security**).
- Operator bootstrap: **`./bootstrap.sh`** idempotent stages, JSON-line progress, exit-code protocol for AI assistants; **`AGENTS.md`** defers assistants to runbook; questions table synced with preflight tests (**README / AGENTS.md themes**).
- Human gates: clarification and **approval mailboxes**; **`AUTO_APPROVE`** controls in-sandbox harness permission prompts vs sponsor approval cards (**README**).
- Configuration: **`deploy.properties`** for AWS/project coordinates; **`config.toml`** for behavior limits; repository roots allowlist; local loopback UI with token auth (**README**).
- Data: SQLite WAL store under configurable **`DATA_DIR`**; comparison workspaces; S3 for archives/transfers when using AgentCore (**README**).
- Security posture: prompt-injection warning on untrusted repos; not for production/sensitive data; IAM docs under **`docs/iam/`** (**README**).
- Repo: **Apache-2.0**, Python 3.12 / uv toolchain, substantial **`tests/`** suite per README themes; created 2026-11-11 (**API metadata**).
- Evaluation layer themes (paraphrase only): frozen rubrics, grouped acceptance/regression/candidate/project weights; judge/planning models on Bedrock; evaluation operates on stored snapshots without re-invoking harnesses during judge pass (**evaluation module themes — not source copy**).

## Not stored here

Full README, `deploy.properties` tables, IAM JSON, `arena/` source, lockfiles, or UI assets.