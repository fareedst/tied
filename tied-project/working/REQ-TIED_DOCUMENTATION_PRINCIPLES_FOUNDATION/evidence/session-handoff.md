# Session handoff: REQ-TIED_DOCUMENTATION_PRINCIPLES_FOUNDATION

plan_phase: pre-implementation

## Plan execution steps

1. Create REQ record via `tied-yaml` (token `REQ-TIED_DOCUMENTATION_PRINCIPLES_FOUNDATION`). Next: `@build-plan`.
2. Move guide to `tied-bundle/docs/documentation-principles.md`; add `DOCS_TO_COPY` entry; delete `docs/design/` copy; fix `agent-instruction-markdown-authoring.md` link.
3. Add AGENTS.md and ai-principles.md pointers; add `prompt-shared/documentation-principles.md`; reference from four skills and the comparison template.
4. Add `documentation-principles-doc.test.mjs`; update parity tests; run tests and `tied_validate_consistency`.
5. LEAP.md trial re-creation to `evidence/trial/LEAP.trial.md`; present readout to sponsor. Stop before regeneration.

**Do next:** `@build-plan` (per plan-build-sequence-guard).
