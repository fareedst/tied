---
name: kb-import-register
description: "Register or update one Persante KB article in docs/kb-imports README: knowledge_get metadata, etag/revision, snapshot_path. Use @kb-import-register with articleId or URL."
disable-model-invocation: true
---

# kb-import-register

[REQ-KB_ARTICLE_IMPORT_REGISTRY] [IMPL-KB_IMPORT_CURATION_SKILL_BUNDLE]

## Procedure

1. Read [kb-import-curation-adjunct.md](../../prompt-shared/kb-import-curation-adjunct.md) — RESOLVE MCP server id and registry path.
2. **INPUT:** `articleId` (or parse slug from KB URL).
3. `knowledge_get` → copy `structuredContent` metadata (`revision`, `etag`, `modificationTime`, `title`).
4. Set `imported_at` / `last_reviewed_at` to today's UTC date (repo pass).
5. Choose or create `snapshot_path`; apply `project-local/kb-import/curation-skill/templates/snapshot-header.md.tpl` when creating new snapshot files.
6. Append or replace row in registry markdown table (columns per adjunct).
7. If `tied-project/` exists, add `consumer_refs` (REQ tokens, evidence paths).
8. Do not commit KB credentials or full verbatim dumps unless sponsor sets `import_kind: verbatim_excerpt`.

## Gate

Do not mark import complete without recording `kb_etag_at_import`.