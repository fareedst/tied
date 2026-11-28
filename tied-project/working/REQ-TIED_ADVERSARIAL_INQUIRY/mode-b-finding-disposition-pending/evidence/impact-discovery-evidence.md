# impact-discovery — finding disposition

| Token | Role |
| --- | --- |
| `REQ-TIED_ADVERSARIAL_INQUIRY` | Owns Mode B artifacts + new disposition tool |
| `REQ-TIED_CHECKLIST_GATE_ENFORCEMENT` | `VALIDATE_FINDING_DISPOSITION` replay |
| **New (build LEAP):** `REQ/ARCH/IMPL-TIED_AI_MODE_B_FINDING_DISPOSITION` | Optional dedicated slice for tool contract |

**Modules:** `checklist-validator.ts`, `checklist-integration.ts` (ledger path + `LedgerLine` union), new `finding-disposition` module, `tools/index.ts`, envelope `build.ts` (shared replay export).

**Fixtures:** `mcp-server/test/fixtures/adversarial-inquiry-csharp-mode-b/` envelope refresh expected at build.