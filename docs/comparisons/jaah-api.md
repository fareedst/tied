# Jaah API reference

| Field | Value |
| --- | --- |
| **Source** | [Jaah API reference — Jaah Docs](https://docs.jaah.ai/jaah-api) — full page text is **not** stored in this repository |
| **Authors** | Jaah (publisher; no individual author named on the index page) |
| **Published** | *(not stated on the index page)* |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the article body. |
| **Captured** | 2026-11-26 |
| **Analysis (sibling)** | [jaah-api-vs-tied-agent-management.md](jaah-api-vs-tied-agent-management.md) |
| **Plan (working)** | [PLAN-refine-pass1.md](../../tied-project/working/DOC-JAAH-API-COMPARISON/PLAN-refine-pass1.md) |

---

## Why this file has no article body

The index page was used to author the sibling analysis, but the **full page is not kept in-repo**, and the sub-pages (auth, errors, pagination, rate limits, endpoint groups) were **not read** in this capture. This stub retains metadata, **TL;DR**, and pointers. Read the page at the **Source** link; do not paste its body back into this repository.

---

## TL;DR

Summarizes the index page of the Jaah API reference (**Jaah-reported**; not independently verified here).

- **What it is:** An HTTP API that the Jaah web console calls to run coding agents on work items (tasks) against an organization's repositories. The page says these endpoints are the console's own, not a separately designed public API.
- **Surface:** Paths under `/api/`, JSON by default. Resource groups include tasks, projects, nodes, agents, agent accounts, credentials, sessions, automations, schedules, triggers, webhooks, access, billing, and audit.
- **Auth and limits:** Script auth is described on a sub-page; rate-limited endpoints are listed on another sub-page. No numbers appear on the index.
- **Events:** Outgoing webhooks deliver task and pull-request events as signed requests; inbound triggers can file tasks from signed webhooks.
- **Provenance:** Each finished task and epic is said to receive a signed AI-provenance **compliance manifest**.
- **Status:** No GA or beta status and no API version scheme are stated. The footer version is a docs build number.

---

## Notes for stdd readers

- Claims above are **Jaah-reported** and must not be treated as TIED methodology proof or as evidence of agent quality, routing accuracy, or compliance value.
- The index does not give base host, auth header name, rate-limit values, or pricing. Those need the sub-pages before any Wave 3 work.
- Wave 2: [jaah-api-vs-tied-agent-management.md](jaah-api-vs-tied-agent-management.md) — agent-run platform API × TIED agent management (**reference only**).
