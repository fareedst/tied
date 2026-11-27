# [IMPL-ACW-HISTORY_CONTRACT] [ARCH-ACW-EVENT_MODEL] [REQ-ACW-HISTORY] [REQ-ACW-PENDING_WORK] - Top-level: return a bounded causal event window with a continuation reference and an explicit non-audit declaration.
PROCEDURE BuildHistoryWindow
  INPUT: event_log, max_items, max_age, continuation_token
  OUTPUT: window { events, window_start, window_end, complete: false, continuation }
  PRE: max_items > 0
  POST: window.complete is always false; events are ordered by sequence
  EFFECTS: none (read-only)
  FAILURE_MODES: InvalidContinuation
  TERMINATION: total
  # [REQ-ACW-HISTORY] - Events are limited by size or age; the window is declared.
  selected <- filter(event_log, within(max_items, max_age, continuation_token))
  # [ARCH-ACW-EVENT_MODEL] [REQ-ACW-HISTORY] - Each event carries cause, prior and new state, outcome, and operation id.
  events <- project(selected, [actor, entity, cause, prior_state, new_state, outcome, timestamp, operation_id])
  # [REQ-ACW-PENDING_WORK] - Outcome is reported as recorded; absence of an event is not treated as failure.
  RETURN { events, window_start, window_end, complete: false, continuation: next_token(selected) }
