# IMPL-TIED_AI_NON_BEHAVIORAL_EVIDENCE

<!-- [REQ-TIED_AI_NON_BEHAVIORAL_EVIDENCE] [ARCH-TIED_AI_NON_BEHAVIORAL_EVIDENCE] [IMPL-TIED_AI_NON_BEHAVIORAL_EVIDENCE]
How: compareDirection skips completeness when evidence is meta-only. -->

```
PROCEDURE COMPARE_DIRECTION(specification, observations, direction, expectedRevision)
  FOR EACH statement IN specification
    matches := observations grouped by statement.id
    IF matches every item has evidenceClass == non_behavioral THEN
      SKIP completeness and further findings for statement.id
    END IF
    // existing reliability / semantic_fidelity / tag_bound_semantic logic unchanged
  END FOR
END PROCEDURE
```