# URL fetch receipt — themes only

| Field | Value |
| --- | --- |
| **URL** | https://github.com/markrussinovich/agent-session-insights |
| **Fetched** | 2026-11-23 |
| **Method** | Read-only GitHub API (`repos/...`, `readme`, `trees/main`, `contents/DESIGN.md`) |
| **Body** | **Not stored** — themes recorded below only |

## Themes (target-repo-observed / Vendor-reported)

- MIT-licensed **Python 3.12+** package **`agent-session-insights`**; Chromium/Playwright for PDF/HTML (**target-repo-observed**).
- Offline **reports** from coding-agent conversations: messages, **evidence-linked** analysis, per-model **token/cost** comparison, zoomable timeline (**Vendor-reported**).
- Harnesses: native discovery for **Copilot, Claude, Codex**; **Cursor/Replit** need explicit exports/manifests (**Vendor-reported**).
- CLI spine: **`discover`**, **`repo`** (newest match or `--session`/`--all`), **`prepare`**, **`run`** (rerender from manifest); **`--noagent`** skips qualitative harness review (**Vendor-reported**).
- Pipeline stages in DESIGN: **collect** (freeze + SHA-256), **normalize**, **analyze** (deterministic metrics), **publish**; optional **annotation** via relaunched native harness in isolated temp workspace (**target-repo-observed**).
- **`--logs-only`**: `session-logs.zip` without model or report (**Vendor-reported**).
- Safety: raw logs **not redacted**; POSIX 0700; overwrite prompts; missing harness **error** not silent `--noagent` (**Vendor-reported**).
- Repo includes `.github/skills/` (analyze/collect/publish) and example **creation** artifacts (**target-repo-observed**).
- Retail API pricing card; estimates are **not invoices** (**Vendor-reported**).