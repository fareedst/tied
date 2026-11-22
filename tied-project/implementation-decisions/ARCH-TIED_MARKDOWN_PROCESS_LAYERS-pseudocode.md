# [ARCH-TIED_MARKDOWN_PROCESS_LAYERS] [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS] — Six concerns and validation seam

Grammar-Version: v2

## MARKDOWN_PROCESS_LAYERS

- [ARCH-TIED_MARKDOWN_PROCESS_LAYERS] [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS] How: separate emitter catalog, schema version, validator, and consumer-boundary for agent instruction Markdown.
procedure MARKDOWN_PROCESS_LAYERS:
  Contract:
    INPUT: emitter id, markdown text, validator mode
    OUTPUT: validated markdown or diagnostics
    EFFECTS: pure
  LAYER registry: EMITTER_REGISTRY pins contract_version per emitter
  LAYER validate: VALIDATE_INSTRUCTION_MARKDOWN mode emitter|corpus
  LAYER emit: checklist and other emitters produce instruction-contract.v1 views
  BOUNDARY: agents consume validated markdown; no inference of executable meaning from loose prose