# Test strategy — REQ-TIED_PROGRAM_TASK_REGISTER

**CITDP:** [`CITDP-REQ-TIED_PROGRAM_TASK_REGISTER.yaml`](CITDP-REQ-TIED_PROGRAM_TASK_REGISTER.yaml)  
**Depth:** `minimal` · **gate_policy:** `advisory`  
**Authority:** RED in `@build-plan` only.

---

## Module boundaries

| Module | Responsibility | Mock strategy |
| --- | --- | --- |
| `bootstrap-doc-contract` | Assert methodology files exist and cross-link | Filesystem read only; repo root from `import.meta.url` |
| `tied-yaml-stack` | REQ/ARCH/IMPL consistency | MCP `tied_validate_consistency` (build-plan close-out) |

No `mcp-server` product code changes in v1.

---

## RED theme — `program-task-register-doc.test.mjs`

| Id | Assert |
| --- | --- |
| T1 | `tied-bundle/templates/program-task-register.v1.template.md` exists |
| T2 | Template contains markers: `Purpose and boundaries`, `Priority bands`, `Per-scope status snapshot`, `Maintenance rules`, `Completed (archive)`, `Quick links` |
| T3 | `tied-bundle/docs/program-task-register.md` exists with `Proof boundary` or equivalent section |
| T4 | Guide links to template path and `working-artifact-placement.md` |
| T5 | `tied-bundle/docs/working-artifact-placement.md` mentions `PROGRAM-TASK-REGISTER.md` |
| T6 | `tied-bundle/docs/client-development-index.md` references program task register (quick read or scenario) |
| T7 | `tied-bundle/docs/agent-req-implementation-checklist.yaml` contains `PROC-PROGRAM_TASK_REGISTER` or slug `sub-program-register-reconcile` |
| T8 | Feedback witness ids `fb-mx2cyc06-sogdw9` or `fb-mx2cybzz-mktbjh` in template or guide footnote |

Pattern: [`pre-handoff-charter-doc.test.mjs`](../../../tools/bootstrap/lib/pre-handoff-charter-doc.test.mjs).

---

## Build-plan sequence

1. Author RED test (fails).
2. Mint TIED stack via MCP.
3. Ship bundle docs + checklist + template (GREEN).
4. `node --test tools/bootstrap/lib/program-task-register-doc.test.mjs`
5. `tied_validate_consistency`

---

## Not in scope

- Unit tests for `runProjectLint` register extension (deferred wave).
- E2E Cursor skill invocation.
- Composition tests for MCP (no handler changes).

---

## Verification gate (build-plan)

- Bootstrap test green.
- `tied_validate_consistency` after project YAML writes.
- Minimal close-out: machine gate advisory; envelope doc paths only.