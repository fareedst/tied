# PLAN — JAAH-API comparison (refine pass 1)

| Field | Value |
| --- | --- |
| **Slug** | JAAH-API |
| **Source** | https://docs.jaah.ai/jaah-api (read 2026-11-26, index page only) |
| **Outputs** | Wave 1 `docs/comparisons/jaah-api.md`; Wave 2 `docs/comparisons/jaah-api-vs-tied-agent-management.md` |
| **Evidence** | [url-fetch-receipt.md](evidence/url-fetch-receipt.md) (themes only, no body) |
| **Wave 3** | Deferred. Any integration or TIED behavior change routes to `add-feature`; none proposed. |

## Distinct from

| Sibling | Lens | Overlap with this study |
| --- | --- | --- |
| [LaneConductor](../../../docs/comparisons/laneconductor-agent-management-vs-tied-agent-management.md) | Agent work visibility | Both cover controlling agent runs; this study is about the API surface and proof boundary |
| [zeroshot](../../../docs/comparisons/the-open-engine-zeroshot-vs-tied-agent-management.md) | Agent orchestration engine | Both run agents on tasks; zeroshot is an engine, Jaah is a hosted console-backed platform |
| [MCP spec 2026-07-28](../../../docs/comparisons/mcp-spec-2026-07-28-vs-tied-agent-management.md) | Open protocol for tools | Both expose agent-facing interfaces; Jaah's surface is proprietary |

## Steps completed

1. Working folder and evidence receipt created.
2. Wave 1 stub written with the "Why this file has no article body" section.
3. Wave 2 analysis written with the 14 template sections.
4. `.gitignore` allowlist entries added.
5. Verification: stub marker, section count, relative-link resolution, `check-ignore` negation.

## Open items

- Only the index page was read. The auth header, base host, rate-limit numbers, and error format are unknown until the sub-pages are read. This is the main gap in the analysis.
- The index was summarized by a small model; treat specifics as paraphrase and re-check against the live page before relying on them.
- Jaah's signed-manifest and routing claims are **Jaah-reported** and were not verified.
- No REQ token minted; `tied_checklist_gate_validate` not run (this skill does not call it).
