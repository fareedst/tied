# XY Developer Platform — MCP documentation (summary)

| Field | Value |
| --- | --- |
| **Source** | [XY Developer MCP](https://www.xy.ai/developers/mcp) (**Vendor-reported**) |
| **Authors** | XY.ai platform maintainers (**Vendor-reported**) |
| **Published** | Live documentation; tool registry on page refreshes from production MCP (~minute cadence, **Vendor-reported**) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the article body. |
| **Captured** | 2026-11-22 |
| **Analysis (sibling)** | [xy-developer-mcp-vs-tied-agent-management.md](xy-developer-mcp-vs-tied-agent-management.md) |
| **Related capture (sibling)** | [webmcp-website-mcp.md](webmcp-website-mcp.md) (browser WebMCP bridge); [traefik-harness-platform-vs-tied-agent-management.md](traefik-harness-platform-vs-tied-agent-management.md) (harness/platform seam) |

---

## Why this file has no article body

The XY MCP developer page (including live tool schema blocks) was read **off-repo** at the **Source** link. This stub retains metadata, **TL;DR**, and pointers only. Do not paste page HTML, JSON schemas, or registry dumps into repository paths.

**Off-repo read:** [www.xy.ai/developers/mcp](https://www.xy.ai/developers/mcp)

---

## TL;DR

- **Endpoint:** Production **Streamable HTTP** MCP at `https://mcp.xy.ai/mcp` — **Vendor-reported**.
- **Auth:** **Interactive OAuth** (recommended for humans; browser approval, org-bound) or **Personal/Service API keys** with Bearer header; keys must live in secret manager, not shared config — **Vendor-reported**.
- **Scope-filtered discovery:** `tools/list` exposes only tools the current grant/key may call, reducing unusable tools in model context — **Vendor-reported**.
- **Domains:** Catalog agents (install, hosted auth handoffs, execute), Knowledge Base sources, Integration Factory extensions, **Planner** workspaces, Browser Studio, Queue UI Designer, schedules, run phases / durable progress, credential **metadata** (`credentials:read`), workflow execution, analytics read, dashboard **proposals**, webhooks — **Vendor-reported** (thematic grouping).
- **Explicit lifecycles:** Documented **resource-order** sequences; MCP exposes primitives, not a hidden second lifecycle — **Vendor-reported**.
- **Human / system gates:** Analytics dashboard and many publish paths stop at **PREVIEW_READY** or require **human review in XY web**; some queue flows allow **system API key** approval (audited separately from human review) — **Vendor-reported**.
- **Planner rules:** Host client relays messages; must not run a parallel planning loop; **state_version** + **run_id** for concurrency; explicit user approval before publish and before elevated Planner allowances — **Vendor-reported**.
- **Secrets policy:** Do not paste portal passwords, TOTP, or PINs into AI chat; vault credentials resolved by ID only — **Vendor-reported**.
- **Governed analytics:** `dashboards:propose` is opt-in; arbitrary queries blocked via **GOVERNED_QUERY_REQUIRED** — **Vendor-reported**.
- **Test vs production runs:** `workflow_execute` defaults to **test** mode; production execution needs explicit user confirmation — **Vendor-reported** (doc cross-references in-app WebMCP labeling).
- **Audit:** Tool calls receive request IDs and payload-free audit records (credential, actor, org, outcome) — **Vendor-reported**.

---

## Notes for stdd readers

- Claims above are **summary-only** for comparison traceability (**Vendor-reported** as labeled).
- XY MCP is a **hosted product control plane**, not TIED **`tied-project/`** methodology authority.
- Wave 2 sibling analysis holds the TIED mapping — **reference only**; effectiveness **`not_measured`** unless enrolled.
- stdd did **not** connect an XY MCP client or complete OAuth during capture.