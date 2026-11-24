# KB import curation adjunct

Used by `kb-import-register`, `kb-import-drift-check`, and `kb-import-curation`.

## MCP RESOLVE

| Client doc | Typical server id |
| --- | --- |
| `docs/tools/knowledge-base-mcp.md` | `persante-kb` |
| `docs/remote-org-http-mcp.md` | `org-kb` |

Tool: `knowledge_get` / `articleId`. Metadata lives in `structuredContent`.

## structuredContent fields (drift)

| Field | Registry column |
| --- | --- |
| `id` | `article_id` |
| `title` | `title` |
| `revision` | `kb_revision_at_import` |
| `etag` | `kb_etag_at_import` |
| `modificationTime` | `kb_modification_time_at_import` |
| `source` | optional `kb_editorial_hint` (human) |

## Default registry path

`docs/kb-imports/README.md` unless `KB_IMPORT_REGISTRY_README` is set.

## Drift rule

If live `etag` ≠ row `kb_etag_at_import` → sponsor re-import queue (update snapshot + row). If only `aclRevision` changed → note in registry; body review optional.