# Program task register (template)

**Canonical path (client):** `tied-project/working/PROGRAM-TASK-REGISTER.md`  
**Tokens:** [REQ-TIED_PROGRAM_TASK_REGISTER], [PROC-PROGRAM_TASK_REGISTER]  
**Methodology feedback:** client `fb-mx2cybzz-mktbjh` · store `fb-mx2cyc06-sogdw9`  
**Derived from:** clipboard-file-deployment pilot (2026-11-29)

Copy this file to `PROGRAM-TASK-REGISTER.md` and replace every `{{placeholder}}`.

---

## Purpose and boundaries

**Purpose:** One human-facing rollup of **pending** and **planned** work across the repository or program. Sponsors and agents read this first; they open per-task artifacts only when they need depth.

**This register is for:**

- Overseeing multi-REQ, multi-phase, multi-wave work without losing track of completed, postponed, deferred, failed, or forgotten items.
- Separating **what to do next** (here) from **how it is executed** (per-task plans, trackers, handoffs, gates).

**This register is not:**

- A substitute for `tied-project/working/{REQ-TOKEN}/PLAN.md`, `checklist-tracker.yaml`, `evidence/session-handoff.md`, or CITDP detail.
- A duplicate of the implementation checklist, adversarial ledgers, or gate JSON (those stay local or under `tied-bundle/working/`).
- An authoritative REQ index (use `tied-project/requirements.yaml` and TIED MCP for that).

**Update policy:**

1. Update when work **starts** (note task ID in the owning handoff changelog).
2. Update when work **closes successfully** (move row to **Completed archive** or remove if fully subsumed by REQ close-out).
3. Prefer updating in the **same session** as traceable commit or `@close-out`, not as a separate chore.

**Non-TIED work:** Rows may reference `tied-project/working/non-tied-plans/{slug}/` (or project equivalent). Use the same priority bands and per-row links; do not invent REQ tokens.

---

## Header (required)

```markdown
# Program task register (primary rollup)

**Purpose:** … (short; point to this template section)

**Does not replace:** Per-request detail in `working/{REQ-TOKEN}/` …

**Program context:** Link to product roadmap or charter (e.g. `docs/ROADMAP.md`).

**Last reviewed:** {{ISO date}}  
**Git baseline:** `{{short-sha}}` (`{{branch}}`) — optional link to close-out or handoff evidence
```

---

## Section 1 — Umbrella scope (optional but recommended)

Use when one REQ or program thread dominates.

| Token / label | Role | Plan phase (register truth rule) |
|---|---|---|
| [{{REQ-UMBRELLA}}] | One-line scope | **{{phase}}** — if handoff contradicts PLAN header, note **LEAP pending** |

**Depends on (subordinate):** bullet list of REQ tokens or non-TIED slugs.

**Recent delivery:** one line per traceable commit or wave (optional).

**Truth rule:** `session-handoff.md` changelog and gate receipts override stale `PLAN.md` headers until LEAP-synced.

---

## Section 2 — Dependency overview (recommended)

Mermaid or ASCII diagram: nodes = REQ tokens or non-TIED slugs; edges = hard dependencies only.

Keep the diagram small; detail stays in PLAN files.

---

## Section 3 — Priority-ordered pending tasks (required)

Work top-to-bottom unless the sponsor reorders. Stable **task IDs** across sessions (`P0-1`, not dates).

### Priority bands (standard)

| Band | Typical owner | Meaning |
|---|---|---|
| **P0** | Agent / process | Close-out, traceability, tracker/envelope hygiene, LEAP drift |
| **P1** | Agent (build authority) | Authorized product or test scope in an existing PLAN |
| **P2** | Sponsor | Decisions, access, physical runs, waivers — **no `@build-plan`** until cleared |
| **P3** | Agent (sequenced) | Work explicitly blocked on P2; planned sequence after unblock |

Optional **Px** subsections: one-off audits (e.g. “P1-6 verification”) — fold into P1 or archive when promoted to a REQ.

**Row schema (required columns):**

| ID | Owner | Task | Scope | Evidence / notes |
|---|---|---|---|---|
| P0-1 | Agent \| Sponsor | Imperative one line | REQ token, non-TIED slug, or multi | Link to handoff, PLAN §, or register subsection |

**Scope column:** `[REQ-…]`, `non-tied:{slug}`, or comma-separated multi-REQ.

**Do not** paste full checklists or IMPL pseudo-code into rows.

---

## Section 4 — Per-scope status snapshot (required)

One row per active REQ **and** per active non-TIED plan slug.

| Scope | Plan phase | Build | Close-out / status | Next single action |
|---|---|---|---|---|
| REQ-… | pre-implementation \| post-build \| closed | one line | gate/envelope summary | **P#-n** or `@build-plan` |

**Plan phase:** use register-judged phase when PLAN header is stale.

---

## Section 5 — Planned (not yet authorized) (recommended)

Roadmap or charter items **without** a `working/{REQ}/` folder or non-TIED plan yet.

| Label | Deliverable | Exit criterion | Blocker |
|---|---|---|---|

No `@build-plan` until promoted into Section 4.

---

## Section 6 — Process hygiene (optional)

Cross-cutting drift: tracker `execution_evidence.completed` vs handoff, stale gates, open store feedback, envelope gaps. One line each; link to owning REQ.

---

## Section 7 — Maintenance rules (required)

1. **Starting work:** Reference task ID in owning `session-handoff.md` changelog.
2. **Finishing work:** Archive in **Completed** with date and ID; remove redundant pending rows.
3. **New scope:** Add snapshot row + P-band row; create `working/{REQ}/` or `non-tied-plans/{slug}/` via `@add-feature` or non-TIED plan flow — do not grow the register into a second PLAN.
4. **Sponsor decisions:** Keep in **P2** until recorded in PLAN/CITDP.
5. **Failed or deferred:** Move to **Completed archive** with status `failed:` or `deferred:` and reason; do not delete history.
6. **Forgotten work:** During `@close-out` or periodic review, reconcile register vs open `working/*` folders and git log; add missing rows.

### Completed (archive) (required)

| Date | ID | Summary |
|---|---|---|
| {{date}} | P1-6 | … or `—` for commit-only waves |

Keep recent history; trim only after sponsor ack or annual hygiene.

---

## Section 8 — Quick links (required)

| Artifact | Path |
|---|---|
| This register | `tied-project/working/PROGRAM-TASK-REGISTER.md` |
| Product roadmap | `docs/…` |
| Per-REQ plans | `working/{REQ-TOKEN}/PLAN.md` |
| Non-TIED plans | `working/non-tied-plans/{slug}/` |

---

## Integration with TIED lifecycle

| Event | Register action |
|---|---|
| `@add-feature` | Add snapshot row; P1 or P3 row; quick link |
| `@build-plan` | Update build column; adjust next action |
| `@close-out` success | Archive related P-rows; update git baseline in header |
| LEAP / PLAN header fix | Clear “LEAP pending” notes |
| Sponsor defers REQ | P2 or archive `deferred:` |

**Routing (client vocab):** Add a row to `tied-project/vocab/routing.md` — keywords: pending, backlog, program register, what is next.

**README:** One link in the contents table to the register.

---

## Anti-patterns (from pilot)

- Duplicating handoff changelogs verbatim — summarize and link.
- Letting PLAN `plan_phase` diverge from reality without a register note.
- Task IDs that change every session — breaks sponsor mental model.
- Using the register as the only close-out evidence — gates and envelopes remain authoritative.