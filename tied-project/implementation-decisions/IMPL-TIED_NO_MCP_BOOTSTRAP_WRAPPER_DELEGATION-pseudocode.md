# [IMPL-TIED_NO_MCP_BOOTSTRAP_WRAPPER_DELEGATION] [REQ-TIED_NO_MCP_BOOTSTRAP_WRAPPER_DELEGATION] [ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM]
# How: Wrapper delegates all install behaviour to tied-install.

procedure BOOTSTRAP_WITHOUT_MCP(targetArgs):
  # [IMPL-TIED_NO_MCP_BOOTSTRAP_WRAPPER_DELEGATION] [REQ-TIED_NO_MCP_BOOTSTRAP_WRAPPER_DELEGATION]
  # How: Pass the target through, defaulting to the current directory.
  Contract:
    INPUT: targetArgs (optional path)
    OUTPUT: installed client layout; exit status from tied-install
    DATA: target directory; tied-install entry point
    CONTROL: no argument means '.'; never invoke copy_files
    PRE: tied-install entry point exists beside the wrapper
    POST: tied-project/ and tied-bundle/ exist in target on exit 0
    EFFECTS: Process — runs tied-install
    FAILURE_MODES: ENTRYPOINT_MISSING; INSTALL_FAILED
    TERMINATION: total — one delegation
  RUN tied-install with targetArgs, or '.' when empty
  RETURN tied-install exit status
