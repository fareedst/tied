---
in_progress: false
build_complete: true
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
sub_scope: clipboard-client-mode-b-hardening
build_wave: wave-cd
prompt_type: build-plan
plan_phase: post-build-wave-cd
handoff_from: handoff
date: "2026-11-28"
handoff_evidence: evidence/handoff-build-plan-wave-cd-evidence.md
session_handoff: evidence/session-handoff.md
---

# Phase handoff — build-plan (wave CD)

## Invoke

```
@build-plan
```

Attach:

- `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/clipboard-client-mode-b-hardening/PLAN.md`
- `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/clipboard-client-mode-b-hardening/evidence/session-handoff.md`
- `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/clipboard-client-mode-b-hardening/test-strategy.md` (§ Build wave CD)
- `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/clipboard-client-mode-b-hardening/pseudo-code-draft.md`

Invocation remainder (optional):

```text
wave CD only — do not start wave E in the same session unless sponsor asks
```

## Build slice — wave CD (P1)

| # | Module / file | RED IDs | Outcome |
| --- | --- | --- | --- |
| 1 | `statement-tag-binding.ts` | T-BIND-01..03 | Trailing-only `S-nn`; no preamble inheritance; diagnostics |
| 2 | `statement-tag-validator.ts` (new) | T-BIND-03 | `validateStatementTagPlacement`; wire C# preflight/orchestrator |
| 3 | `types.ts` + `core.ts` | T-META-01..02 | `evidenceClass: non_behavioral` skips completeness |
| 4 | `csharp-evidence-adapter.ts` | T-REJ-01..03 | Extend rejection-chain suppress (R1 baseline) |
| 5 | `docs/adversarial-inquiry-adoption.md` | — | Statement id binding: authoritative trailing-only |
| 6 | LEAP (MCP) | — | REQ/ARCH/IMPL for canonical binding + non_behavioral tokens |

## Sponsor decisions (do not re-litigate)

- Trailing `// S-nn` on assertion line only (preamble → diagnostic, not bind).
- Multi-assert rejection: adapter suppress, not informational kind rows.
- `Assert.DoesNotContain`: already preflight-listed (wave AB); no allowlist expansion.

## Prerequisites

- Wave AB green: [handoff-build-plan-wave-ab-evidence.md](handoff-build-plan-wave-ab-evidence.md)
- `mcp-server` built; `npx tsc -b` clean

## After wave CD

1. Update [session-handoff.md](session-handoff.md) — mark `build-wave-cd` done; **Do next** → `@build-plan` wave E.
2. Optional: `evidence/client-smoke-evidence.md` stub for clipboard-file-deployment (manual).

## Do not

- Edit `clipboard-file-deployment` client repo in store build.
- Reopen Option C taxonomy for non-rejection kind labels.