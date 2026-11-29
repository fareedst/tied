# change-definition — PowerShell Mode B amendment

**Current:** Mode B `test_path` rejects `.ps1`; no `powershell` classifier or tag language.

**Desired:** Accept `*.ps1` with classifier `powershell`; static-parse adapter for Pester + clipboard harness call sites; orchestrator dispatch; docs §C row.

**Non-goals:** pwsh execution; docs-only workaround; `.psm1` in v1.

**Amend-only:** `[REQ-TIED_ADVERSARIAL_INQUIRY]` / `[ARCH-TIED_ADVERSARIAL_INQUIRY]` / `[IMPL-TIED_ADVERSARIAL_INQUIRY]`.