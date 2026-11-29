# Pseudo-code draft — Clipboard Mode B hardening

Sidecar targets on build: amend `IMPL-TIED_ADVERSARIAL_INQUIRY`; new IMPL detail files per token in PLAN.

```
// [IMPL-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_AI_STRUCTURED_INQUIRY_ERRORS] [ARCH-TIED_ADVERSARIAL_INQUIRY]
// How: STRUCTURED_INQUIRY_ERROR wraps ledger/adapter failures with stable codes.

TYPE AdversarialInquiryDiagnostic
  DATA code: string
  DATA message: string
  DATA file?: string
  DATA line?: number
  DATA phase?: string
  DATA ledger_line?: number
END TYPE

PROCEDURE raiseInquiryError(code, message, context)
  PRE: code is non-empty snake_case
  EFFECTS: throw Error subclass OR return { ok: false, code, diagnostics: [context] } per call site policy
END PROCEDURE
```

```
// [IMPL-TIED_AI_LEDGER_LINE_CONTRACT] [REQ-TIED_ADVERSARIAL_INQUIRY]
// How: LEDGER_LINE_KINDS unifies append ingest and replay.

CONST KNOWN_LEDGER_LINE_KINDS := ["finding", "duplicate_link", "disposition"]

PROCEDURE parseLedgerLine(lineText, lineNumber)
  PRE: lineText is single JSONL row
  POST: parsed.kind in KNOWN_LEDGER_LINE_KINDS OR raise unknown_ledger_line_kind
  FAILURE_MODES: malformed_ledger_line at lineNumber when JSON.parse fails
END PROCEDURE

PROCEDURE replayEffectiveFindingLifecycles(ledgerText)
  FOR EACH line WITH index
    parsed := parseLedgerLine(line, index)
    // existing finding + disposition lifecycle merge unchanged
  END FOR
END PROCEDURE
```

```
// [IMPL-TIED_AI_CSHARP_ASSERT_PREFLIGHT] [REQ-TIED_ADVERSARIAL_INQUIRY]
// How: PREFLIGHT_CSHARP_ASSERTIONS scans source before PARSE_CSHARP_TEST_EVIDENCE.

PROCEDURE preflightCsharpAssertions(source)
  INPUT: source text
  OUTPUT: { unsupported: [{ code, message, source: { line, column } }] }
  EFFECTS: walk lines; match XUNIT_BEHAVIOR union and XUNIT_UNSUPPORTED patterns
  POST: every unsupported_adapter pattern in source appears in unsupported with line
END PROCEDURE

PROCEDURE RUN_CSHARP_MODE_B(...)
  diagnostics := preflightCsharpAssertions(testSource)
  IF diagnostics.unsupported not empty THEN
    RETURN fail closed with structured list (no observations)
  END IF
  // existing parse path
END PROCEDURE
```

```
// [IMPL-TIED_AI_CANONICAL_STATEMENT_TAG_BINDING] [REQ-TIED_ADVERSARIAL_INQUIRY]
// How: RESOLVE_STATEMENT_IDS trailing-only; VALIDATE_STATEMENT_TAG_PLACEMENT warns on preamble-only.

PROCEDURE resolveStatementIdsForObservation(...)
  lineTags := parse trailing from assertion line
  IF lineTags not empty THEN RETURN lineTags
  IF preamble tags exist above method anchor THEN
    EMIT diagnostic tag_binding_deprecated_preamble
  END IF
  RETURN [lineLocalId]  // no preamble inheritance
END PROCEDURE

PROCEDURE validateStatementTagPlacement(lines, language)
  OUTPUT: diagnostics[]
  // tag_binding_anchor_mismatch when S-nn on comment line not under test method containing assertion
END PROCEDURE
```

```
// [IMPL-TIED_AI_NON_BEHAVIORAL_EVIDENCE] [REQ-TIED_ADVERSARIAL_INQUIRY]
// How: COMPARE_DIRECTION skips completeness for non_behavioral observations.

PROCEDURE compareDirection(spec, observations)
  FOR EACH observation
    IF observation.evidenceClass == "non_behavioral" THEN
      SKIP completeness for observation.statementId
    END IF
  END FOR
  // existing direction A/B logic unchanged
END PROCEDURE
```

```
// [IMPL-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE] [REQ-TIED_ADVERSARIAL_INQUIRY]
// How: COLLAPSE_REJECTION_ASSERTION_CHAIN extended for message/me asserts on same S-nn.

PROCEDURE collapseRejectionAssertionChain(observations, lines)
  PRE: post-pass on parsed observations within method scope
  EFFECTS: suppress secondary tag-bound obs sharing statementId with establishing Throws/AssertRejected failure obs
  POST: at most one establishing failure obs per S-nn per rejection test
END PROCEDURE
```

```
// [IMPL-TIED_AI_MODE_B_FINDING_DISPOSITION] [REQ-TIED_AI_MODE_B_FINDING_DISPOSITION]
// How: DISPOSITION_LINE audit fields.

PROCEDURE applyFindingDisposition(dispositions[])
  FOR EACH item in non-bulk dispositions
    PRE: item.sponsor_ref required when to_lifecycle == accepted
    DATA optional accepted_risk_expires_at ISO8601 on ledger line
  END FOR
END PROCEDURE

PROCEDURE validateFindingDisposition(ledger)
  FOR EACH finding with lifecycle accepted
    IF accepted_risk_expires_at before NOW THEN
      EMIT advisory accepted_risk_expired
    END IF
  END FOR
END PROCEDURE
```