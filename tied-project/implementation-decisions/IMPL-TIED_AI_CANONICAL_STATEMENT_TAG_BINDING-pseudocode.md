# IMPL-TIED_AI_CANONICAL_STATEMENT_TAG_BINDING

<!-- [REQ-TIED_AI_CANONICAL_STATEMENT_TAG_BINDING] [ARCH-TIED_AI_CANONICAL_STATEMENT_TAG_BINDING] [IMPL-TIED_AI_CANONICAL_STATEMENT_TAG_BINDING]
How: trailing-only bind plus placement diagnostics at C# preflight/parse. -->

```
PROCEDURE RESOLVE_STATEMENT_IDS_FOR_OBSERVATION(lineLocalId, lines, lineIndex, language)
  INPUT: assertion line context
  OUTPUT: statementIds[]
  PRE: lineIndex points at assertion source line
  lineTags := PARSE_STATEMENT_TAGS_FROM_LINE lines[lineIndex]
  IF lineTags not empty THEN RETURN lineTags
  POST: RETURN [lineLocalId] without preamble inheritance
END PROCEDURE

PROCEDURE VALIDATE_STATEMENT_TAG_PLACEMENT(source, language)
  OUTPUT: diagnostics[]
  EFFECTS: emit tag_binding_deprecated_preamble for preamble-only comment tags
  EFFECTS: emit tag_binding_anchor_mismatch for tags outside test method anchors
  POST: wired through PREFLIGHT_CSHARP_ASSERTIONS and PARSE_CSHARP_TEST_EVIDENCE
END PROCEDURE
```