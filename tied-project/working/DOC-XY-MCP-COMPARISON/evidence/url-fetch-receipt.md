# URL fetch receipt — XY Developer MCP docs

| Field | Value |
| --- | --- |
| **URL** | https://www.xy.ai/developers/mcp |
| **Fetched** | 2026-11-22 |
| **Method** | Read-only HTTPS fetch (themes only; **no body pasted here**) |

## Themes observed (XY-reported unless noted)

- Production **Streamable HTTP** MCP endpoint `https://mcp.xy.ai/mcp`; OAuth-capable clients vs **Personal/Service API keys** at same URL.
- **`tools/list`** returns only tools permitted by current OAuth grant or API key scopes (context reduction).
- Product areas exposed via MCP: catalog agents, Knowledge Base, Integration Factory (extend/test), **Planner** workspaces, Browser Studio, Queue UI Designer, analytics (read vs `dashboards:propose`), schedules, run observability, credential metadata (`credentials:read`, IDs not secrets).
- **Resource-order sequences** documented (install agent → execute; KB URL/file upload; Planner send/wait/publish; dashboard proposals stop at **PREVIEW_READY**; queue design/publish with human vs **system** approval split).
- **Planner MCP**: relay user messages; do not run second planning loop in host chat; **state_version** / **run_id** optimistic concurrency; explicit user approval before `planner_workspace_publish` and before internet/tests allowances.
- **Governance**: analytics dashboard and queue **publication/approval** largely **human web actions**; `dashboards:propose` opt-in separate from `dashboards:read`; retired `dashboards:write` grants nothing; **GOVERNED_QUERY_REQUIRED** for non-registered metrics.
- **Security posture**: no passwords/TOTP in AI chat; API keys from secret manager; OAuth bound to user/org/resource/scopes; audit records per tool call (**Vendor-reported**).
- Live **tool catalog** on page refreshed from production registry (~minute cadence, **Vendor-reported**); public page shows all contracts, authenticated list is narrower.
- **`workflow_execute`**: default **test** run; production needs explicit user consent (`is_test` false + `confirm`); references in-app **WebMCP** for test labeling (**Vendor-reported** cross-reference only).

## Not performed

- No XY MCP server connection, OAuth flow, or tool invocation in stdd.
- No vendor scripts executed.