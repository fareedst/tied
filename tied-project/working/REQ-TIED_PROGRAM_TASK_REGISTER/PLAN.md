---
name: Program task register (methodology)
request_token: REQ-TIED_PROGRAM_TASK_REGISTER
working_slug: REQ-TIED_PROGRAM_TASK_REGISTER
refine: refine-plan pass 1
plan_phase: post-build
depth_tier: minimal
gate_policy: advisory
upstream_feedback:
  client_receipt: fb-mx2cybzz-mktbjh
  store_ingest: fb-mx2cyc06-sogdw9
---

# PLAN — REQ-TIED_PROGRAM_TASK_REGISTER (refined pass 1)

**Linked refine:** `@refine-plan` pass 1 (2026-11-29)  
**Source plan:** [`.cursor/plans/program_task_register_5d6a9f61.plan.md`](file:///Users/fareed/.cursor/plans/program_task_register_5d6a9f61.plan.md)  
**Tracker:** [`checklist-tracker.yaml`](checklist-tracker.yaml)  
**CITDP (working):** [`CITDP-REQ-TIED_PROGRAM_TASK_REGISTER.yaml`](CITDP-REQ-TIED_PROGRAM_TASK_REGISTER.yaml)  
**Test strategy:** [`test-strategy.md`](test-strategy.md)  
**Persist CITDP to `tied-project/citdp/`:** after `@build-plan` close-out  

**Jev plan-skills adjunct:** skipped (methodology template + doc only).  
**Plan process tools adjunct:** skipped.

---

## 1. Refine (Touchpoint 1 — RESOLVE)

| Sponsor / field term | Resolved meaning |
| --- | --- |
| **Primary task register** | Client-committed rollup at `tied-project/working/PROGRAM-TASK-REGISTER.md`; P0–P3 bands; stable task IDs; links to `working/{REQ}/` and `working/non-tied-plans/{slug}/` |
| **Methodology template** | `tied-bundle/templates/program-task-register.v1.template.md` (naming aligned with `session-handoff.v1.template.md`) |
| **Authority** | Per-REQ `PLAN.md`, tracker, envelope, gates remain authoritative; register **summarizes** |
| **Close-out reconcile** | Advisory `[PROC-PROGRAM_TASK_REGISTER]` hook at `traceable-commit`; optional dedicated sub-call **`sub-program-register-reconcile`** (new) when register file exists |
| **Register lint** | `tied_project_lint` freshness vs open `working/REQ-*` — **deferred** (extends `REQ-TIED_PROJECT_LINT`; separate wave) |
| **Store dogfood** | Live `tied-project/working/PROGRAM-TASK-REGISTER.md` in this repo — **optional**; not in v1 satisfaction criteria |

**Vocabulary PRELOAD (@build-plan):** [`working-artifact-placement.md`](../../../tied-bundle/docs/working-artifact-placement.md), [`project-operations-mcp.md`](../../vocab/project-operations-mcp.md), [`feedback-to-tied.md`](../../vocab/feedback-to-tied.md).

**Witness**

| Field | Value |
| --- | --- |
| Client receipt | `fb-mx2cybzz-mktbjh` |
| Store ingest | [`fb-mx2cyc06-sogdw9`](../../client-feedback/inbox/clipboard-file-deployment/fb-mx2cyc06-sogdw9.md) |
| Pilot template | `/Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-project/working/PROGRAM-TASK-REGISTER.template.md` |
| Pilot live register | `/Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-project/working/PROGRAM-TASK-REGISTER.md` |

### Consequence ladder

| Choice | Ladder | Disposition |
| --- | --- | --- |
| Mandatory register for every client | **Costly** | **Reject** — opt-in copy from template |
| Blocking close-out on register staleness | **Costly** | **Reject** — advisory reconcile only in v1 |
| MCP lint in v1 | **Reversible** | **Defer** to `REQ-TIED_PROJECT_LINT` extension |
| New `sub-program-register-reconcile` slug | **Reversible** | **Accept** — mirrors `gitignore-close-out-hygiene` pattern |
| Store dogfood register in same commit | **Reversible** | **Defer** — sponsor may open follow-up |

**Depth / gates:** `depth_tier: minimal`, `gate_policy: advisory`. Adversarial inquiry: **not applicable** at minimal depth (N/A receipt at build-plan if gate requires slug).

---

## 2. TIED stack

| Layer | Token | Build-plan action |
| --- | --- | --- |
| REQ | `REQ-TIED_PROGRAM_TASK_REGISTER` | Index + detail |
| ARCH | `ARCH-TIED_PROGRAM_TASK_REGISTER` | Client committed register vs bundle template; compose with working-artifact-placement |
| IMPL | `IMPL-TIED_PROGRAM_TASK_REGISTER` | Sidecar: `SHIP_BUNDLE_TEMPLATE`, `AUTHOR_OPERATOR_GUIDE`, `WIRE_PROC_AND_CHECKLIST` |
| PROC | `PROC-PROGRAM_TASK_REGISTER` | Entry in [`tied-bundle/docs/processes.md`](../../../tied-bundle/docs/processes.md) only (not `templates/processes.md`) |

Register three REQ/ARCH/IMPL tokens in `tied-project/semantic-tokens.yaml`. MCP writes only.

---

## 3. Methodology deliverables (`tied-bundle/`)

| # | Path | Action |
| --- | --- | --- |
| 1 | `templates/program-task-register.v1.template.md` | Copy pilot; normalize tokens/feedback footer; remove client-specific roadmap rows |
| 2 | `docs/program-task-register.md` | Operator guide: purpose, boundaries, P0–P3, lifecycle table (`@add-feature` / `@build-plan` / `@close-out`), bootstrap instructions |
| 3 | `docs/working-artifact-placement.md` | Row for `PROGRAM-TASK-REGISTER.md` (program-level, sibling to per-REQ folders) |
| 4 | `docs/processes.md` | `[PROC-PROGRAM_TASK_REGISTER]` |
| 5 | `docs/agent-req-implementation-checklist.yaml` | New sub-procedure `sub-program-register-reconcile` (advisory); `traceable-commit` calls it when register exists |
| 6 | `docs/agent-req-implementation-checklist.md` | Mirror new sub-procedure if md/yaml parity requires |
| 7 | `docs/client-development-index.md` | Quick read + scenario row (multi-REQ oversight) |

**Compose (do not duplicate):** [`tied-improvement-pending-work-queue.md`](../../../tied-bundle/docs/tied-improvement-pending-work-queue.md) (local TIQ vs committed program register), [`session-handoff-structure.md`](../../../tools/bundled-prompt-type-skills/prompt-shared/session-handoff-structure.md) (pending prior requests table is separate from register).

---

## 4. Verification

| Path | Role |
| --- | --- |
| `tools/bootstrap/lib/program-task-register-doc.test.mjs` | Contract: template + guide + index + checklist PROC reference + placement cross-link |

Pattern: [`pre-handoff-charter-doc.test.mjs`](../../../tools/bootstrap/lib/pre-handoff-charter-doc.test.mjs).

**Build-plan RED:** test fails until artifacts exist; GREEN after doc commit.

---

## 5. Kaizen (wave tail)

- Record outcome on `fb-mx2cyc06-sogdw9` per feedback loop policy (`tied_feedback_capture_observation` or operational add if build session produces observation).
- Cross-link inbox body in operator guide footnote.

---

## 6. Satisfaction criteria

| ID | Criterion |
| --- | --- |
| `SC-TEMPLATE-SHIPS` | Template includes required sections from pilot (purpose, header, P-band table, per-scope snapshot, planned-not-authorized, maintenance, completed archive, quick links, anti-patterns) |
| `SC-GUIDE-DOC` | Guide states proof boundary vs per-REQ artifacts |
| `SC-PLACEMENT` | working-artifact-placement names client path |
| `SC-PROC-CHECKLIST` | `PROC-PROGRAM_TASK_REGISTER` + `sub-program-register-reconcile` in checklist YAML |
| `SC-INDEX` | client-development-index quick read + scenario |
| `SC-BOOTSTRAP-TEST` | `program-task-register-doc.test.mjs` green |
| `SC-TIED-CONSISTENCY` | `tied_validate_consistency` after YAML mint |

---

## 7. Plan execution steps (@build-plan)

1. **wave-0-tied-stack** — REQ/ARCH/IMPL indexes, details, semantic tokens via MCP.
2. **wave-1-impl-pseudocode** — sidecar with token comments; `pseudocode_validate` (doc-only blocks).
3. **wave-2-red-bootstrap-test** — add failing `program-task-register-doc.test.mjs`.
4. **wave-3-bundle-template-guide** — template + `program-task-register.md` + placement doc patch.
5. **wave-4-proc-checklist** — `processes.md`, checklist sub-procedure, checklist.md parity, client-development-index.
6. **wave-5-green-bootstrap-test** — run bootstrap test green.
7. **wave-6-verify** — `tied_validate_consistency`; advisory verification gate.
8. **wave-7-close-out** — persist CITDP; traceable commit; feedback outcome optional.

**Deferred wave (document in CITDP):** `tied_project_lint` register staleness warnings.

---

## 8. Proof boundaries

| In scope | Out of scope |
| --- | --- |
| Template, guide, PROC, checklist hook, index | Auto-sync from tracker YAML |
| Vocab RECORD: program register, priority band | MCP section validator for register markdown |
| Feedback traceability | Mandatory store dogfood register |

---

## Handoff

**Build-plan:** complete 2026-11-29 ([`evidence/phase-handoff-build-plan.md`](evidence/phase-handoff-build-plan.md)).  
**Do next:** `@close-out` on `tied-project/working/REQ-TIED_PROGRAM_TASK_REGISTER/`.