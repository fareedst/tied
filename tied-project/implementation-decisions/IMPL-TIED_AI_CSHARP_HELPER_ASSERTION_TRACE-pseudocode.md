# IMPL-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE — essence pseudocode

## COLLAPSE_REJECTION_ASSERTION_CHAIN

<!-- [REQ-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE] [ARCH-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE] [IMPL-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE]
How: within each C# test method, suppress tag-bound behavior observations that reference the exception variable from a preceding Assert.Throws on the same S-nn. -->

```
COLLAPSE_REJECTION_ASSERTION_CHAIN(lines, observations)
  INPUT: parsed C# test lines and emitted observations from PARSE_CSHARP_TEST_EVIDENCE
  PRE: observations produced by xUnit/NUnit/MSTest line parsers plus AssertRejected expansion
  DATA: bindings := empty list of { fromLine, varName, statementIds }

  FOR each line index within test method scope:
    IF line matches pattern var IDENT = Assert.Throws THEN
      tagged := statement ids from tag binding for Throws construct on that line
      IF tagged is non-empty THEN
        append binding { fromLine, varName := IDENT, statementIds := tagged }
      ENDIF
    ENDIF
  ENDFOR

  OUTPUT: filtered observations
  FOR each observation:
    IF observation.kind == behavior
      AND observation.evidenceBinding == statement_tag
      AND exists binding with observation.line > binding.fromLine
      AND observation.statementId in binding.statementIds
      AND observation.value references binding.varName member access THEN
      suppress observation
    ELSE
      keep observation
    ENDIF
  ENDFOR

  POST: rejection chains (Throws + message assert on same S-nn) yield one establishing failure fact
  FAILURE_MODES: message assert without var capture or different S-nn tags remain separate facts
  TERMINATION: total
```

## EXPAND_ASSERT_REJECTED_HELPER

<!-- Existing v1 helper trace; unchanged by rejection chain collapse. -->

```
EXPAND_ASSERT_REJECTED_HELPER
  PRE: tagged AssertRejected call site in test method
  EFFECTS: one-hop in-file helper body assertions inherit method S-nn tags or emit helper_assertion_unbound
```