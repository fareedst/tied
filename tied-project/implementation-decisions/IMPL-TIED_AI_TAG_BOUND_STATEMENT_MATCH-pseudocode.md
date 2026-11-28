# IMPL-TIED_AI_TAG_BOUND_STATEMENT_MATCH — essence pseudocode

## IS_TAG_BOUND_POLARITY_CONTRADICTION

<!-- [REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH] [ARCH-TIED_AI_TAG_BOUND_STATEMENT_MATCH] [IMPL-TIED_AI_TAG_BOUND_STATEMENT_MATCH]
How: narrow verdict-driving kind mismatch on tag-bound direction A only. -->

```
DERIVE_OBSERVATION_POLARITY(observation)
  INPUT: evidence observation (optional observation.polarity from C# adapter)
  EFFECTS: reject when polarity set to reject OR value matches Assert.Throws*
  RETURN neutral otherwise

IS_TAG_BOUND_POLARITY_CONTRADICTION(statement, observation)
  INPUT: specification statement and test observation with kinds already known to differ
  PRE: observation.evidenceBinding == statement_tag AND direction == A

  IF statement.outcome == accept AND DERIVE_OBSERVATION_POLARITY(observation) == reject THEN
    RETURN true
  ENDIF
  IF statement.outcome IN (reject, any) OR statement.outcome == accept AND obs polarity != reject THEN
  // accept+reject only; reject/any statements never contradiction via outcome
    RETURN false
  ENDIF

  IF statement.kind == failure AND observation.kind == behavior THEN
    IF value matches Assert.True or Assert.False call
      AND value lacks rejection-support tokens (incl. Assert.Equal, ex., Message) THEN
      RETURN true
    ENDIF
  ENDIF

  // behavior + failure: informational in v1 (AssertRejected / negative paths)

  RETURN false
  TERMINATION: total
```

## COMPARE_DIRECTION_TAG_BOUND_KIND_CLASS

<!-- [REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH] [ARCH-TIED_AI_TAG_BOUND_STATEMENT_MATCH] [IMPL-TIED_AI_TAG_BOUND_STATEMENT_MATCH]
How: direction-A tag-bound observations satisfy on statementId + kind; kind mismatch is informational unless polarity contradiction. -->

```
COMPARE_DIRECTION_TAG_BOUND_KIND_CLASS(observation, statement, direction)
  INPUT: paired observation and specification statement for compareDirection inner loop
  PRE: observation.reliable and not unresolved
  DATA: tagBoundA := direction == "A" AND observation.evidenceBinding == "statement_tag"

  IF tagBoundA THEN
    IF observation.kind == statement.kind THEN
      // matching kind: no value or order reliability for this pair
    ELSE IF IS_TAG_BOUND_POLARITY_CONTRADICTION(statement, observation) THEN
      EFFECTS: emit reliability finding, proofBoundary tag_bound_semantic
    ELSE
      EFFECTS: emit informational finding, proofBoundary tag_bound_semantic
    ENDIF
  ELSE
    IF observation.kind != statement.kind OR observation.value != statement.value THEN
      EFFECTS: emit reliability finding, proofBoundary semantic_fidelity
    ENDIF
    IF observation.order != statement.order THEN
      EFFECTS: emit order reliability finding
    ENDIF
  ENDIF

  POST: untagged pairs unchanged strict semantics; informational does not drive UNRELIABLE
  FAILURE_MODES: polarity heuristic misclassifies edge asserts
```

## CLASSIFY_FIDELITY_VERDICT

```
  hasReliability := findings.any(kind == reliability)
  // informational findings listed but do not set UNRELIABLE
```