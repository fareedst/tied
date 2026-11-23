# MCP specification 2026-07-28 × TIED — refined plan (pass 1)

| Field | Value |
| --- | --- |
| **Working token** | `DOC-MCP-SPEC-2026-07-28-COMPARISON` (outreach doc bundle; **no REQ mint**) |
| **Refined** | 2026-11-22 |
| **Source** | [MCP Specification 2026-07-28](https://modelcontextprotocol.io/specification/2026-07-28) — read-only URL fetch |
| **Evidence** | [evidence/url-fetch-receipt.md](./evidence/url-fetch-receipt.md) — themes only |
| **Process** | [@external-service-comparison](../../../tools/bundled-prompt-type-skills/external-service-comparison/SKILL.md) |
| **Tracker** | [checklist-tracker-refine.yaml](./checklist-tracker-refine.yaml) |

## Distinct from

| Sibling | Owns | This bundle owns |
| --- | --- | --- |
| [XY Developer MCP × TIED](../../../docs/comparisons/xy-developer-mcp-vs-tied-agent-management.md) | Hosted **vendor** workflow MCP product | **Neutral protocol** revision (stateless HTTP, MRTR, deprecations) |
| [WebMCP × TIED](../../../docs/comparisons/webmcp-website-mcp-vs-tied-agent-management.md) | Browser-local bridge | **Spec transport + capability** model, not WebMCP |
| [Traefik × TIED](../../../docs/comparisons/traefik-harness-platform-vs-tied-agent-management.md) | Harness/platform seam vocabulary | **Wire protocol** evolution vs TIED **YAML authority** |
| [Google Agent Skills × TIED](../../../docs/comparisons/google-agent-skills-vs-tied-agent-management.md) | Product “skills” packaging | Spec **Skills over MCP** **extension** (Vendor-reported opt-in) |

**Wave 3:** **Defer** protocol upgrade REQ until sponsor scopes **add-feature** for `2026-07-28` server/client alignment; doc-only operator notes on MRTR/consent **Defer**.

## Implement

| Artifact | Action |
| --- | --- |
| `docs/comparisons/mcp-spec-2026-07-28.md` | Wave 1 stub |
| `docs/comparisons/mcp-spec-2026-07-28-vs-tied-agent-management.md` | Wave 2 (14 sections) |
| `.gitignore` | Two `!docs/comparisons/…` lines |

**Verification:** claim labels, section parity, no REQ mint, no spec body paste, anti-pattern “paste vendor article” present.