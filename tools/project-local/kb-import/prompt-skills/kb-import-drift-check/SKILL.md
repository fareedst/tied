---
name: kb-import-drift-check
description: "Compare docs/kb-imports registry kb_etag_at_import values to live Persante KB via knowledge_get. Use @kb-import-drift-check for drift report."
disable-model-invocation: true
---

# kb-import-drift-check

[REQ-KB_ARTICLE_IMPORT_REGISTRY] [IMPL-KB_IMPORT_CURATION_SKILL_BUNDLE]

## Procedure

1. Read registry README (default `docs/kb-imports/README.md`).
2. For each data row with `article_id` and `kb_etag_at_import`:
   - `knowledge_get` → read live `etag` and `revision`.
   - If equal (string match on etag): row **ok**.
   - If different: row **drift** — list article_id, imported etag, live etag, `modificationTime`.
3. Emit markdown drift report in chat (or append to working `evidence/session-handoff.md` when executing under a REQ).
4. Do not auto-edit snapshots on drift unless sponsor confirms re-import in the same turn.

## Optional

Run `project-local/kb-import/curation-skill/scripts/kb-mcp-article-metadata.sh` per row when scripting (env auth required).