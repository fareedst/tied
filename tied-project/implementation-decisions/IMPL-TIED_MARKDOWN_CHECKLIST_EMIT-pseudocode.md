# [IMPL-TIED_MARKDOWN_CHECKLIST_EMIT] [ARCH-TIED_MARKDOWN_PROCESS_LAYERS] [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS] — Opt-in checklist contract emission

Grammar-Version: v2

## FORMAT_MAIN_STEP_CONTRACT_BRANCH

- [IMPL-TIED_MARKDOWN_CHECKLIST_EMIT] [ARCH-TIED_MARKDOWN_PROCESS_LAYERS] [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS] [REQ-GOAGENT-YAML-STEP-RENDER] How: when instructionContractV1, emit contracts for shell-like tasks in formatMainStep only.
procedure FORMAT_MAIN_STEP_CONTRACT_BRANCH:
  Contract:
    INPUT: step, instructionContractV1 flag
    PRE: instructionContractV1 false => legacy bullet tasks unchanged
    OUTPUT: Markdown turn body
    POST: instructionContractV1 true => Content role banner present; each shell-like task is instruction-contract fence; narrative tasks remain bullets
    EFFECTS: pure
  IF instructionContractV1 THEN append Content role authority
  FOR EACH task in step.tasks:
    IF instructionContractV1 AND isShellLikeTask(task) THEN EMIT instruction-contract block TASK-{slug}-n
    ELSE append bullet task
  IF instructionContractV1 THEN CALL ASSERT_INSTRUCTION_MARKDOWN_EMITTER_VALID on full body ELSE skip

## LOAD_CHECKLIST_TURNS_VALIDATE

- [IMPL-TIED_MARKDOWN_CHECKLIST_EMIT] [IMPL-TIED_MARKDOWN_INSTRUCTION_VALIDATE] [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS] How: fail closed post-emit when opt-in flag set.
procedure LOAD_CHECKLIST_TURNS_VALIDATE:
  Contract:
    INPUT: rendered step text, path, stepStub
    PRE: instructionContractV1 true
    OUTPUT: void or throw
    FAILURE_MODES: validation_fatal
    EFFECTS: pure
  CALL VALIDATE_INSTRUCTION_MARKDOWN mode emitter
  IF fatal diagnostics THEN THROW with diagnostic JSON