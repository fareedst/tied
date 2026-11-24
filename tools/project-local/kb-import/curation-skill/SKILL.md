---
name: kb-import-curation
description: "Persante KB import registry conventions: docs/kb-imports README table, etag drift via MCP knowledge_get, curated snapshots. Use for @kb-import-curation or before kb-import-register / kb-import-drift-check. TIED-optional."
disable-model-invocation: true
---

# kb-import-curation

Explicit invocation: `@kb-import-curation`.

## When to use

- Bootstrap or maintain **`docs/kb-imports/README.md`** in any repo that cites Persante KB articles
- Record **`kb_etag_at_import`** at import time; detect drift when live KB changes

## Leaf skills

| Invoke | Use |
| --- | --- |
| `@kb-import-register` | Add or update one registry row after MCP fetch |
| `@kb-import-drift-check` | Compare all rows to live MCP metadata |

## Shared reference

Read [reference.md](reference.md) and prompt-type adjunct `tools/project-local/kb-import/prompt-shared/kb-import-curation-adjunct.md` (project-local; not installed into clients).

## Templates (bundled skill)

| File | Purpose |
| --- | --- |
| `tools/project-local/kb-import/curation-skill/templates/README.registry.md.tpl` | Empty registry for new repos |
| `tools/project-local/kb-import/curation-skill/templates/snapshot-header.md.tpl` | Header block for canonical snapshots |

## Optional script

`scripts/kb-mcp-article-metadata.sh` — prints JSON metadata for one `articleId` (requires env auth; no secrets in repo).

## TIED

When `tied-project/` exists, link registry rows to working REQ evidence. Skip TIED token updates when absent.