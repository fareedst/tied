# Persante KB import registry

**Purpose:** Index KB articles this repository depends on. Track **import time**, URLs, local **canonical snapshots**, and **etag** at import for drift detection.

**MCP:** See your repo `docs/tools/knowledge-base-mcp.md` or org KB MCP doc.  
**Skills:** `@kb-import-curation`, `@kb-import-register`, `@kb-import-drift-check`.

## Refresh procedure

1. `knowledge_get` for each `article_id`.
2. If `structuredContent.etag` ≠ `kb_etag_at_import`, re-curate the snapshot and update the row (`imported_at`, etag, revision, `last_reviewed_at`).
3. Record pass in your working folder `evidence/session-handoff.md` if applicable.

## Import registry

| article_id | title | kb_url | imported_at | kb_revision_at_import | kb_etag_at_import | kb_modification_time_at_import | kb_editorial_hint | snapshot_path | import_kind | consumer_refs | last_reviewed_at |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| _example-article-id_ | Example title | https://kb.persante.com/knowledge/articles/example-article-id | YYYY-MM-DD | 1 | `"1-…"` | YYYY-MM-DDTHH:MM:SSZ | — | docs/kb-imports/snapshots/example.md | curated_summary | — | YYYY-MM-DD |

_Remove the example row when adding real imports._