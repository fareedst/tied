---
name: STDD program task register dogfood
request_token: PLAN-STDD-PROGRAM-REGISTER-DOGFOOD
working_slug: store-dogfood-register
parent_req: REQ-TIED_PROGRAM_TASK_REGISTER
refine: refine-plan pass 1
plan_phase: post-build
depth_tier: minimal
gate_policy: advisory
source_plan: file:///Users/fareed/.cursor/plans/stdd_program_register_f8d7edbe.plan.md
---

# PLAN — STDD `PROGRAM-TASK-REGISTER.md` bootstrap (dogfood)

**Linked refine:** `@refine-plan` pass 1 (2026-11-29)  
**Source plan:** [stdd_program_register_f8d7edbe.plan.md](file:///Users/fareed/.cursor/plans/stdd_program_register_f8d7edbe.plan.md)  
**Parent methodology:** [../PLAN.md](../PLAN.md) · optional step `store-dogfood-register` on [parent handoff](../evidence/session-handoff.md)  
**Tracker:** [`checklist-tracker.yaml`](checklist-tracker.yaml)  
**CITDP (working):** [`CITDP-PLAN-STDD-PROGRAM-REGISTER-DOGFOOD.yaml`](CITDP-PLAN-STDD-PROGRAM-REGISTER-DOGFOOD.yaml)  
**Test strategy:** [`test-strategy.md`](test-strategy.md)  
**Persist CITDP to `tied-project/citdp/`:** optional after dogfood close-out (operational PLAN token; no new REQ)

**Jev plan-skills adjunct:** skipped (markdown inventory + register only).  
**Plan process tools adjunct:** skipped.

**`plan_phase`:** `post-build`  
**Do next:** Optional **`@close-out`** or traceable commit when sponsor requests

---

## 0. Refine locks (pass 1)

| Topic | Decision |
| --- | --- |
| **TIED stack** | **No** new REQ/ARCH/IMPL; compose [PROC-PROGRAM_TASK_REGISTER](../../../tied-bundle/docs/processes.md) + parent [REQ-TIED_PROGRAM_TASK_REGISTER](../../../requirements/REQ-TIED_PROGRAM_TASK_REGISTER.yaml) |
| **Deliverable path** | [`tied-project/working/PROGRAM-TASK-REGISTER.md`](../../PROGRAM-TASK-REGISTER.md) (sibling to per-REQ folders) |
| **Snapshot scope** | **Active/curated** (sponsor lock): Nov 2026 handoffs first; extend to 2026-10 only if §4 row count &lt; **15** |
| **Nested folders** | Roll up under parent `REQ-*` in §4; at most **one** nested bullet list per parent (link pattern from [adversarial parent handoff](../../REQ-TIED_ADVERSARIAL_INQUIRY/evidence/session-handoff.md)) |
| **WF facilitator folders** | Include only if handoff **Do next** is non-empty and dated 2026-11; otherwise omit from §4 (avoid matrix noise) |
| **non-tied-plans** | Include slugs with `PLAN.md` + active handoff only; comparison captures without handoff → **exclude** |
| **Routing + README** | **In scope** for build-plan wave 4 (template §8 integration); not optional in this refine pass |
| **Lint / automation** | `tied_project_lint` register freshness → **deferred**; no committed reconcile script in v1 dogfood |
| **Structural reference** | Pilot: `clipboard-file-deployment/tied-project/working/PROGRAM-TASK-REGISTER.md` |
| **Template** | [`program-task-register.v1.template.md`](../../../tied-bundle/templates/program-task-register.v1.template.md) |

### Consequence ladder

| Choice | Ladder | Disposition |
| --- | --- | --- |
| Mint new REQ for dogfood | Reversible | **Reject** — parent optional step |
| List all ~351 `PLAN.md` in §4 | Costly | **Reject** — curated snapshot |
| Blocking close-out on register freshness | Costly | **Reject** — advisory reconcile only |
| Commit register without inventory evidence | Reversible | **Reject** — require `register-inventory.v1.md` |
| Routing row in `tied-project/vocab/routing.md` | Reversible | **Accept** |

**Depth / gates:** `depth_tier: minimal`, `gate_policy: advisory`. **`sub-adversarial-inquiry-pass`:** not_applicable.

---

## 1. Refine (Touchpoint 1 — RESOLVE)

| Sponsor term | Resolution |
| --- | --- |
| Primary register | `tied-project/working/PROGRAM-TASK-REGISTER.md` |
| Authority | Per-scope `PLAN.md`, trackers, handoffs, gates |
| Collection truth order | `session-handoff.md` → `PLAN.md` frontmatter |
| Operational PLAN token | `PLAN-STDD-PROGRAM-REGISTER-DOGFOOD` |

**Vocabulary PRELOAD:** [working-artifact-placement](../../../tied-bundle/docs/working-artifact-placement.md), [program-task-register.md](../../../tied-bundle/docs/program-task-register.md), [project-operations-mcp.md](../../../vocab/project-operations-mcp.md).

---

## 2. Problem

The TIED store has **~351** `PLAN.md` files under `tied-project/working/` but **no** live `PROGRAM-TASK-REGISTER.md`. Methodology for the register shipped in [REQ-TIED_PROGRAM_TASK_REGISTER](../PLAN.md); parent handoff still lists unchecked **store-dogfood-register**. Sponsors cannot see priority-ordered pending work without opening many handoffs.

---

## 3. Solution (build-plan waves)

| Wave | Id | Output |
| --- | --- | --- |
| 0 | `w0-inventory` | [`evidence/register-inventory.v1.md`](evidence/register-inventory.v1.md) — curated scope table + P-row seeds |
| 1 | `w1-register-core` | `PROGRAM-TASK-REGISTER.md` header, §1 umbrella, §8 quick links |
| 2 | `w2-priority-snapshot` | §3 P0–P3, §4 snapshot (target **15–35** rows) |
| 3 | `w3-deps-archive` | §2 mermaid (hard deps only), §5–§7 maintenance + completed seed |
| 4 | `w4-integrate` | Parent handoff checkbox; routing row; README link; §6 reconcile gaps |

### 2.1 Umbrella hypothesis (validate at w0)

| Thread | Role | Evidence |
| --- | --- | --- |
| [REQ-TIED_ADVERSARIAL_INQUIRY](../../REQ-TIED_ADVERSARIAL_INQUIRY/) | Primary multi-sub-scope thread | [parent handoff](../../REQ-TIED_ADVERSARIAL_INQUIRY/evidence/session-handoff.md) |
| [PLAN-CLIPBOARD-MB-LEAP-RING](../../PLAN-CLIPBOARD-MB-LEAP-RING/) | Ordered LEAP ring follow-on | [PLAN.md](../../PLAN-CLIPBOARD-MB-LEAP-RING/PLAN.md) |
| [REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY](../../REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY/) | Recently closed store slice; operator Phase 2 | [handoff](../../REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY/evidence/session-handoff.md) |
| **This dogfood** | Register bootstrap | this PLAN |

### 2.2 P-row seeds (promote at w0 if still open)

| ID | Band | Task (one line) | Scope | Source handoff |
| --- | --- | --- | --- | --- |
| P0-1 | P0 | Bootstrap `PROGRAM-TASK-REGISTER.md` + inventory evidence | PTR dogfood | this PLAN |
| P1-1 | P1 | `@build-plan` clipboard-client-mode-b-hardening | ADVERSARIAL | adversarial parent Do next #1 |
| P1-2 | P1 | `@refine-plan` mode-b-fidelity-spec-join (if not closed) | ADVERSARIAL / ring P1 | adversarial Do next #2; verify sub handoff |
| P1-3 | P1 | `@refine-plan` minitest-statement-tag-binding (LEAP ring P0) | ADVERSARIAL | PLAN-CLIPBOARD-MB-LEAP-RING |
| P2-1 | P2 | Operator hl7receiver `tied_detail_shape_repair` Phase 2 | DETAIL_SHAPE | detail-shape handoff Do next |

Reconcile IDs at w0; strike through completed items per pilot register style.

### 2.3 Collection algorithm (w0)

1. Enumerate top-level `tied-project/working/*/` with `PLAN.md` or `evidence/session-handoff.md`.
2. For nested paths, bucket under nearest `REQ-*` root.
3. **Active filter:** handoff date/changelog **2026-11** OR `plan_phase` ∉ `{closed, close_out}` OR open Plan execution steps / Do next.
4. Extract: slug, register-judged phase, next action (one line), links.
5. Cap §4 at **35** rows; §3 P-rows at **40**; summarize + link (no handoff paste).

**Build-plan hint (non-normative):** ripgrep `2026-11` under `tied-project/working/**/evidence/session-handoff.md` for candidate paths.

---

## 4. Acceptance (human)

- Sponsor finds **top 3 next actions** from §3 in under 5 minutes.
- Every §4 row has folder + handoff or PLAN link.
- Adversarial sub-scopes appear under parent, not as 20 duplicate top-level rows.
- §6 notes reconcile gaps if open `working/REQ-*` folders lack snapshot rows.

---

## 5. Out of scope

- `tied_project_lint` register freshness extension.
- Automated register generator in repo.
- Mutating methodology `tied-bundle/` for this dogfood.

---

## 6. CITDP / LEAP

No canonical stack change. Optional LEAP: if inventory proves methodology template gap, file `leap-proposals/` note — do not block dogfood.