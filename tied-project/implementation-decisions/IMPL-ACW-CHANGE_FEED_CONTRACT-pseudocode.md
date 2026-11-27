# [IMPL-ACW-CHANGE_FEED_CONTRACT] [ARCH-ACW-REVISION_CONSISTENCY] [REQ-ACW-CHANGES] [REQ-ACW-CAPABILITY_INDEX] - Top-level: return deltas since an acknowledged version, or a gap signal with a resync route when the delta cannot be trusted.
PROCEDURE BuildChangeFeed
  INPUT: acknowledged_version, current_version, change_log
  OUTPUT: feed { kind: delta | gap, changes, resync_route }
  PRE: acknowledged_version is an integer
  POST: kind = delta only when versions are contiguous; otherwise kind = gap
  EFFECTS: none (read-only)
  FAILURE_MODES: UnknownVersion
  TERMINATION: total
  # [REQ-ACW-CHANGES] - A missing or non-contiguous delta yields an explicit gap, never a partial delta.
  IF current_version - acknowledged_version > length(change_log) THEN RETURN { kind: gap, resync_route: snapshot_route() }
  # [ARCH-ACW-REVISION_CONSISTENCY] - Changes are relative to the acknowledged version.
  changes <- select(change_log, after: acknowledged_version)
  # [REQ-ACW-CAPABILITY_INDEX] - Action availability changes and invalidations are included so stale action descriptions are dropped.
  RETURN { kind: delta, changes, resync_route: null }
