# Client feedback inbox (store)

Committed witness bodies from TIED **clients** when `/feedback` sets `upstream_to_store: true` on `tied_feedback_capture_observation` ([REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST]).

## Layout

```
tied-project/client-feedback/inbox/{client_slug}/{store_feedback_id}.md
```

- **`client_slug`**: sanitized client project name (no `..` or path separators).
- **`store_feedback_id`**: store-allocated `fb-*` id (matches index row in store `feedback.yaml`).

## Index linkage

Each ingest also appends a row to store `tied-project/feedback.yaml` with:

| Field | Value |
| --- | --- |
| `context.source_origin` | `client_originated` |
| `context.source_feedback_id` | client receipt `fb-*` |
| `context.client_project` | `{client_slug}` |
| `context.body_ref` | relative path to inbox markdown |
| `context.idempotency_key` | when present on capture |

Short description lives in YAML; full witness narrative lives in the inbox markdown file.

## Local-first

Client local capture **must succeed** even when store ingest fails (`receipt.upstream.disposition: failed`).

## Same-repo skip

When the client operates on the store repository itself (`TIED_STORE_ROOT` resolves to the same project root), store ingest is skipped (`skipped_same_repo`).