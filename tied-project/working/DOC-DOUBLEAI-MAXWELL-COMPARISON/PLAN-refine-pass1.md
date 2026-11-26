# PLAN — DOUBLEAI-MAXWELL comparison (refine pass 1)

| Field | Value |
| --- | --- |
| **Slug** | DOUBLEAI-MAXWELL |
| **Source** | https://heymaxwell.ai/manifesto (read 2026-11-26) |
| **Outputs** | Wave 1 `docs/comparisons/doubleai-maxwell.md`; Wave 2 `docs/comparisons/doubleai-maxwell-vs-tied-agent-management.md` |
| **Evidence** | [url-fetch-receipt.md](evidence/url-fetch-receipt.md) (themes only, no body) |
| **Wave 3** | None proposed. Any behavior change routes to `add-feature`; doc-only changes would route to a non-tied plan. |

## Distinct from

| Sibling | Lens | Overlap with this study |
| --- | --- | --- |
| TLA+ tools | Specification-time model checking | Proof technique only |
| Anthropic LLM formal verification | LLM-assisted proofs of math artifacts | Proof technique only |
| LangChain goal engineering | Goal scoping for agents | None material |

## Steps completed

1. Working folder and evidence receipt created.
2. Wave 1 stub written with the required "Why this file has no article body" section.
3. Wave 2 analysis written with 14 `##` sections.
4. `.gitignore` allowlist entries added (see below).
5. Verification: stub marker count, section count, and relative-link resolution.

## Open items

- Linked research posts and the LTX repository were not fetched; their claims stay **doubleAI-reported**.
- No REQ token minted; no `tied_checklist_gate_validate` run (this skill does not call it).
