# [IMPL-TIED_MARKDOWN_INSTRUCTION_VALIDATE] [ARCH-TIED_MARKDOWN_PROCESS_LAYERS] [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS] — Parse-only instruction-contract validator

Grammar-Version: v2

## VALIDATE_INSTRUCTION_MARKDOWN

- [IMPL-TIED_MARKDOWN_INSTRUCTION_VALIDATE] [ARCH-TIED_MARKDOWN_PROCESS_LAYERS] [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS] How: scan Markdown for instruction-contract fences and naked bash; return deterministic diagnostics JSON.
procedure VALIDATE_INSTRUCTION_MARKDOWN:
  Contract:
    INPUT: text (string), options.mode (emitter | corpus)
    PRE: text is UTF-8
    OUTPUT: { ok: boolean, diagnostics: Diagnostic[] }
    POST: ok => no diagnostic has severity fatal; not ok => at least one fatal
    EFFECTS: pure
  COLLECT naked ```bash fence line numbers
  IF options.mode is emitter AND naked bash present THEN append fatal NAKED_BASH_FENCE
  IF options.mode is corpus AND naked bash present THEN append warning NAKED_BASH_FENCE
  PARSE each ```instruction-contract fence body as YAML
  FOR EACH contract:
    REQUIRE schema instruction-contract.v1
    REQUIRE id, role, executor, command, success_criteria (len>=1), repeatability
    ENFORCE role in authority|draft|evidence; executor human|agent; repeatability enum
  DETECT duplicate contract ids => fatal CONTRACT_DUPLICATE_ID
  RETURN ok and diagnostics