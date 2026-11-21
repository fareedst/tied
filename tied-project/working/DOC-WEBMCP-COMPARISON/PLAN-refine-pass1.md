# WebMCP × TIED — refined plan (pass 1)

| Field | Value |
| --- | --- |
| **Working token** | `DOC-WEBMCP-COMPARISON` (outreach doc bundle; **no REQ mint**) |
| **Refined** | 2026-11-20 |
| **Source** | [webmcp.dev](https://webmcp.dev/) · [jasonjmcghee/WebMCP](https://github.com/jasonjmcghee/WebMCP) — read-only fetch/API |
| **Evidence** | [evidence/url-fetch-receipt.md](./evidence/url-fetch-receipt.md) — themes only |
| **Process** | [@external-service-comparison](../../../tools/bundled-prompt-type-skills/external-service-comparison/SKILL.md) |
| **Tracker** | [checklist-tracker-refine.yaml](./checklist-tracker-refine.yaml) |

**Sibling pattern:** [plannotator-review-inbox-vs-tied-agent-management.md](../../../docs/comparisons/plannotator-review-inbox-vs-tied-agent-management.md) (harness MCP plane); [morluto-rea-reverse-engineering-vs-tied-agent-management.md](../../../docs/comparisons/morluto-rea-reverse-engineering-vs-tied-agent-management.md) (dual MCP seam).

---

## Distinct from

| Sibling | Owns | This bundle owns |
| --- | --- | --- |
| Plannotator × TIED | Sponsor review UI + Inbox MCP | **Website-as-MCP-server** bridge via browser widget |
| TIED YAML MCP (`tied-yaml`) | Project REQ/ARCH/IMPL writes | **Ephemeral page tools** scoped by domain |
| Morluto REA × TIED | Investigation MCP + add-feature handoff | **Consumer web** tool registration, not repo investigation |
| Cursor harness × TIED | Fleet telemetry, tool reliability | **Localhost WebSocket** trust boundary for web tools |
| agent-browser skill (stdd) | Agent drives browser CLI | **Page exposes tools** to desktop MCP client |
| W3C `webmachinelearning/webmcp` | Standards-track WebMCP | **Jason early impl** explicitly **not** W3C-compliant (**maintainer-reported**) |

**Wave 3:** **Defer** REQ unless sponsor scopes client **`add-feature`** for WebMCP bridge documentation or W3C spec tracking.

---

## Implement

| Artifact | Action |
| --- | --- |
| `docs/comparisons/webmcp-website-mcp.md` | Wave 1 stub |
| `docs/comparisons/webmcp-website-mcp-vs-tied-agent-management.md` | Wave 2 (14 sections) |
| `.gitignore` | Two `!docs/comparisons/…` lines |

**Verification:** claim labels, section parity, no REQ mint, no site/README paste, anti-pattern “paste vendor article” present.