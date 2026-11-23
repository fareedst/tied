# Agent Session Insights — summary

| Field | Value |
| --- | --- |
| **Source** | [GitHub — markrussinovich/agent-session-insights](https://github.com/markrussinovich/agent-session-insights) (**target-repo-observed**) |
| **Authors** | Mark Russinovich (**target-repo-observed**) |
| **Published** | Public repo created **2026-11-12**; Python primary language (**target-repo-observed**) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the article body. |
| **Captured** | 2026-11-23 |
| **Analysis (sibling)** | [markrussinovich-agent-session-insights-vs-tied-agent-management.md](markrussinovich-agent-session-insights-vs-tied-agent-management.md) |
| **Related capture (sibling)** | [afurmanov-harness-profiler.md](afurmanov-harness-profiler.md) (live JSONL factory profile); [cursor-harness-engineering-vs-tied-agent-management.md](cursor-harness-engineering-vs-tied-agent-management.md) (Cursor harness engineering); [langchain-harness-engineering-vs-tied-agent-management.md](langchain-harness-engineering-vs-tied-agent-management.md) (trace bench) |

---

## Why this file has no article body

The source was used to author the sibling analysis, but the **full text is not kept in-repo**. This stub retains metadata, **TL;DR**, and pointers. Read at the **Source** link; do not paste vendor prose back into this repository.

---

## TL;DR

- **Agent Session Insights** builds **offline HTML/PDF reports** and a **standalone player** from coding-agent conversation logs, with **evidence-linked** qualitative notes and **per-model token/cost** views (**Vendor-reported**).
- **Install:** Python 3.12+, `pip install agent-session-insights`, Playwright Chromium; CLI entry `agent-session-insights` or `python -m agent_session_insights` (**Vendor-reported**).
- **Harness coverage:** automatic **repo-scoped discovery** for Copilot, Claude, and Codex native session stores; **Cursor** and **Replit** require explicit exports/manifests (**Vendor-reported**).
- **`repo --repo PATH`:** picks newest matching session (or `--session` / `--all`), freezes sources with **SHA-256**, optional **headless harness relaunch** for annotations, then renders verified artifacts (**Vendor-reported** / **target-repo-observed** in DESIGN).
- **`--noagent`:** deterministic accounting and replay **without** qualitative agent review; missing harness is an **error**, not a silent fallback (**Vendor-reported**).
- **`prepare` / `run`:** split **frozen evidence + metrics** from **publish**; `run --manifest` rerenders without rereading live logs or relaunching review agents (**Vendor-reported**).
- **`--logs-only`:** exports raw `session-logs.zip` (manifest + discovery metadata) with **no** analysis or model calls; logs are **not redacted** (**Vendor-reported**).
- **Outputs** default under `agent-session-reports/<repo-name>` in the caller’s cwd; includes `report.html`, `report.pdf`, `player.html`, `manifest.json`, verification metadata (**Vendor-reported**).
- **Interpretation limits:** retail API-equivalent **estimates are not invoices**; timeline bins are not measured working time (**Vendor-reported**).
- **Repo skills** (`.github/skills/`): collect, analyze, publish-review themes for agent-driven workflows (**target-repo-observed**).

---

## Notes for stdd readers

- Claims above are **summary-only** for comparison traceability (**Vendor-reported** / **target-repo-observed** as labeled).
- Wave 2 sibling analysis holds the TIED mapping — **reference only**; effectiveness **`not_measured`** unless enrolled.
- **Wave 2:** [markrussinovich-agent-session-insights-vs-tied-agent-management.md](markrussinovich-agent-session-insights-vs-tied-agent-management.md) — Agent Session Insights × TIED agent management (**reference only**).