# Pseudo-code draft — build-plan copies into IMPL sidecar

**Token:** `IMPL-TIED_AI_TAG_BOUND_STATEMENT_MATCH`  
**Not authoritative until** `resolve-pseudocode` + `pseudocode_validate` in `@build-plan`.

## IS_TAG_BOUND_POLARITY_CONTRADICTION

<!-- [REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH] [ARCH-TIED_AI_TAG_BOUND_STATEMENT_MATCH] [IMPL-TIED_AI_TAG_BOUND_STATEMENT_MATCH]
How: narrow verdict-driving kind mismatch on tag-bound direction A only. -->

```
IS_TAG_BOUND_POLARITY_CONTRADICTION(statement, observation)
  INPUT: specification statement and test observation with kinds already known to differ
  PRE: observation.evidenceBinding == statement_tag AND direction == A
  DATA: value := observation.value

  IF statement.kind == failure AND observation.kind == behavior THEN
    IF value matches success-path assert pattern
      AND value lacks rejection-support tokens THEN
      RETURN true
    ENDIF
  ENDIF

  IF statement.kind == behavior AND observation.kind == failure THEN
    IF value matches throws-style rejection pattern THEN
      RETURN true
    ENDIF
  ENDIF

  RETURN false
  TERMINATION: total
```

**Patterns (v1, language-agnostic strings on observation.value):**

- Success-path: `Assert.Equal`, `Assert.True`, `Assert.False`, `Assert.Empty`, `Assert.NotNull`, `Assert.Null` (and NUnit/MSTest equivalents if present in value).
- Rejection-support (suppresses failure+behavior contradiction): `Throws`, `AssertRejected`, `.Message`, `ex.`, `Exception`.
- Throws-style: `Assert.Throws`, `Assert.ThrowsAsync`, `Assert.ThrowsException`, `Assert.ThrowsAny`.

## COMPARE_DIRECTION_TAG_BOUND_KIND_CLASS (amend)

Replace kind-mismatch branch:

```
  IF tagBoundA THEN
    IF observation.kind == statement.kind THEN
      // skip value and order (unchanged)
    ELSE IF IS_TAG_BOUND_POLARITY_CONTRADICTION(statement, observation) THEN
      EFFECTS: emit reliability finding, proofBoundary tag_bound_semantic
    ELSE
      EFFECTS: emit informational finding, proofBoundary tag_bound_semantic
    ENDIF
  ENDIF
```

## CLASSIFY_FIDELITY_VERDICT (amend)

```
  hasReliability := findings.any(kind == reliability)
  // informational findings do not participate
```