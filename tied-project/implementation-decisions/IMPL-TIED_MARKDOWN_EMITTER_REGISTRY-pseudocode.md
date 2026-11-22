# [IMPL-TIED_MARKDOWN_EMITTER_REGISTRY] [ARCH-TIED_MARKDOWN_PROCESS_LAYERS] [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS] — Emitter catalog

Grammar-Version: v2

## EMITTER_REGISTRY

- [IMPL-TIED_MARKDOWN_EMITTER_REGISTRY] [ARCH-TIED_MARKDOWN_PROCESS_LAYERS] [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS] How: static in-repo list of emitters with contract_version and validator_mode.
procedure EMITTER_REGISTRY:
  Contract:
    INPUT: none
    OUTPUT: readonly EmitterRegistryEntry[]
    EFFECTS: pure
  RETURN entries including checklist-load-turns contract_version instruction-contract.v1 validator_mode emitter