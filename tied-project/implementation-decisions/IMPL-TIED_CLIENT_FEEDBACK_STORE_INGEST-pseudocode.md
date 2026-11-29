# [IMPL-TIED_CLIENT_FEEDBACK_STORE_INGEST] [ARCH-TIED_CLIENT_FEEDBACK_STORE_INGEST] [REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST] — Filesystem dual-write after local Kaizen capture.

Grammar-Version: v2

## Store target resolution

procedure RESOLVE_STORE_FEEDBACK_TARGET:
  # [IMPL-TIED_CLIENT_FEEDBACK_STORE_INGEST] [ARCH-TIED_CLIENT_FEEDBACK_STORE_INGEST] [REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST] How: resolve store tied-project from explicit TIED_STORE_ROOT with same-repo guard.
  Contract:
    INPUT: client_tied_base_path, process_env
    PRE: client_tied_base_path resolvable on disk
    OUTPUT: store_tied_path OR disposition skipped_no_store OR disposition skipped_same_repo
    POST: success yields store_tied_path; skipped yields disposition only
    FAILURE_MODES: skipped_no_store, skipped_same_repo
    DATA: none
    DATA_TRANSITION: N/A
    EFFECTS: pure
    TERMINATION: total
  READ TIED_STORE_ROOT from process_env
  IF store_root empty THEN RETURN disposition skipped_no_store
  LET store_tied BE JOIN store_root with tied-project segment
  LET client_root BE PARENT of client_tied_base_path
  IF NORMALIZED client_root EQUALS NORMALIZED store_root THEN RETURN disposition skipped_same_repo
  RETURN store_tied_path store_tied

## Client slug safety

procedure SANITIZE_CLIENT_SLUG:
  # [IMPL-TIED_CLIENT_FEEDBACK_STORE_INGEST] [ARCH-TIED_CLIENT_FEEDBACK_STORE_INGEST] [REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST] How: reject traversal segments in slug input.
  Contract:
    INPUT: client_slug string
    PRE: client_slug is non-empty string
    OUTPUT: sanitized slug OR error invalid_slug
    POST: success yields sanitized slug without path separators
    FAILURE_MODES: invalid_slug
    EFFECTS: pure
    TERMINATION: total
  IF client_slug contains dot-dot OR path separators THEN RETURN error invalid_slug
  RETURN sanitized slug TRIM client_slug

## Inbox markdown body

procedure WRITE_CLIENT_FEEDBACK_INBOX_MARKDOWN:
  # [IMPL-TIED_CLIENT_FEEDBACK_STORE_INGEST] [ARCH-TIED_CLIENT_FEEDBACK_STORE_INGEST] [REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST] How: write full witness markdown inbox body file.
  Contract:
    INPUT: store_tied_path, client_slug, store_feedback_id, witness fields
    PRE: sanitized client_slug; store_feedback_id assigned
    OUTPUT: body_ref relative to store tied-project
    POST: success yields body_ref and persisted markdown witness body
    FAILURE_MODES: io_error, duplicate_path
    EFFECTS: IO
    TERMINATION: total
  LET rel BE client-feedback/inbox/{slug}/{store_feedback_id}.md
  WRITE markdown body atomically to JOIN store_tied_path rel
  RETURN body_ref rel

## Store index mirror row

procedure APPEND_STORE_FEEDBACK_MIRROR:
  # [IMPL-TIED_CLIENT_FEEDBACK_STORE_INGEST] [ARCH-TIED_CLIENT_FEEDBACK_STORE_INGEST] [REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST] How: append store feedback.yaml mirror row with client_originated context.
  Contract:
    INPUT: store_tied_path, client entry snapshot, body_ref, store_feedback_id
    PRE: local client capture already persisted
    OUTPUT: store_feedback_id with disposition ingested OR idempotent_replay
    POST:
      - row includes context.source_origin client_originated, source_feedback_id, client_project, body_ref, idempotency_key when present
    FAILURE_MODES: yaml_write_error
    IDEMPOTENCY: same idempotency_key returns idempotent_replay without second inbox file
    EFFECTS: IO State
    TERMINATION: total
  IF FIND store row BY idempotency_key THEN RETURN idempotent_replay existing id
  APPEND entry to store feedback.yaml with short description plus body_ref
  RETURN ingested store_feedback_id

## Capture receipt merge

procedure MERGE_UPSTREAM_INTO_CAPTURE_RECEIPT:
  # [IMPL-TIED_CLIENT_FEEDBACK_STORE_INGEST] [ARCH-TIED_CLIENT_FEEDBACK_STORE_INGEST] [REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST] How: receipt.upstream mirrors store ingest disposition without changing local ok.
  Contract:
    INPUT: capture receipt, upstream result summary
    PRE: local capture receipt already built
    OUTPUT: receipt with upstream disposition store_feedback_id body_ref error fields
    POST:
      - local ok unchanged when upstream failed
    EFFECTS: pure
    TERMINATION: total
  SET receipt.upstream from upstream summary fields
  RETURN receipt