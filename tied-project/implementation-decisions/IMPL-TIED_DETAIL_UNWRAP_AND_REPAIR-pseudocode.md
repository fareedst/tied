# IMPL-TIED_DETAIL_UNWRAP_AND_REPAIR essence pseudo-code
# [IMPL-TIED_DETAIL_UNWRAP_AND_REPAIR] [ARCH-TIED_DETAIL_SHAPE_VALIDATION] [REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY]

MAIN detect_and_repair_detail_shape:
  INPUT raw yaml text, token id
  DATA envelope record under token key
  OUTPUT peeled canonical record OR DIAGNOSTIC DETAIL_DOUBLE_WRAP on mutate paths
  PRE token matches REQ|ARCH|IMPL pattern
  POST project-owned double-wrap reported in consistency shape_issues
  EFFECTS repair tool rewrites only explicit apply invocations

  IF detect_double_wrap(envelope, token) AND path_is_mutate:
    RETURN fail_closed DIAGNOSTIC: DETAIL_DOUBLE_WRAP
  ELSE IF detect_double_wrap AND path_is_read_only:
  # [REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY] peel for adversarial inquiry and yaml_detail_read
    RETURN peelDetailRecord(envelope, token)
  END IF