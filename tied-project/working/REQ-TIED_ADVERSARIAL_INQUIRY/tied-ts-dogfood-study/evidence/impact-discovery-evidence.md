# impact-discovery — TIED TS dogfood study

**Modules:** ~426 `*.test.ts` under `mcp-server/`; study selects **25–40** via inventory rubric.

**Tier 0–1 boundaries:** `mcp-server/src/adversarial-inquiry`, orchestrator, checklist-integration, gate MCP tools, yaml loader/canonicalizer, consistency validation, request-evidence-envelope.

**Packages:** `agentstream`, `harness-eval`, `markdown-process-semantics` (Tier 2–3).

**Tokens:** `[REQ-TIED_ADVERSARIAL_INQUIRY]`, `[IMPL-TIED_ADVERSARIAL_INQUIRY]`; no new tokens.

**Repo-root scripts/tools:** No production `.test.ts` suite today; out of band unless promoted.