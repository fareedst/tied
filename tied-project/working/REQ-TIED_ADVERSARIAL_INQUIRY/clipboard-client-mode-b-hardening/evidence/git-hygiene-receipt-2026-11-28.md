# Git hygiene receipt — clipboard-client-mode-b-hardening

| Field | Value |
| --- | --- |
| **date** | 2026-11-28 |
| **context_mode** | `plan_close_out` |
| **apply** | `false` |
| **tool** | `tied_git_hygiene` |

## Scope for sponsor-requested commit

Include **only** clipboard hardening product + LEAP (untracked list from preview):

- `mcp-server/src/adversarial-inquiry/` — structured-errors, ledger-line-kinds, statement-tag-validator, and related wave edits
- `mcp-server/src/checklist-validator.ts`, `mcp-server/src/tools/index.ts`
- `docs/adversarial-inquiry-adoption.md`
- `CHANGELOG.md` (Unreleased bullet)
- `tied-project/{requirements,architecture-decisions,implementation-decisions}.yaml` and new `REQ/ARCH/IMPL-TIED_AI_*` detail files + pseudo-code sidecars
- `tied-project/citdp/CITDP-Clipboard-Client-Mode-B-Hardening.yaml`
- `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/clipboard-client-mode-b-hardening/`

## Exclude (do not stage)

- Unrelated `tracked_dirty` (other CITDPs, fixture envelopes, graph indexes, other working handoffs)
- `tied-project/spill/`
- Test fixture envelope churn unless explicitly in scope

## Committed working stage candidates (not in commit scope)

- `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/evidence/request-evidence-envelope.v1.json`