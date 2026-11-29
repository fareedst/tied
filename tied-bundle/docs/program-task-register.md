# Program task register

**Audience:** Sponsors and agents in TIED clients running **multiple concurrent REQs** or non-TIED plans.

**Traceability:** [REQ-TIED_PROGRAM_TASK_REGISTER](../../tied-project/requirements/REQ-TIED_PROGRAM_TASK_REGISTER.yaml) · **Process:** [PROC-PROGRAM_TASK_REGISTER](processes.md) · **Witness:** feedback `fb-mx2cybzz-mktbjh` / store `fb-mx2cyc06-sogdw9`

---

## Proof boundary

| In scope | Out of scope |
| --- | --- |
| Optional **committed** rollup at `tied-project/working/PROGRAM-TASK-REGISTER.md` | Replacing per-REQ `PLAN.md`, tracker, envelope, or gates |
| P0–P3 priority bands and stable task IDs | Auto-sync from tracker YAML or MCP |
| Links into `working/{REQ-TOKEN}/` and `non-tied-plans/{slug}/` | Mandatory adoption in every client |
| Advisory reconcile at `@close-out` via checklist | Blocking close-out on register freshness (v1) |

The register is **human oversight**. Per-request artifacts remain **authority** for scope, gates, and evidence.

---

## Bootstrap

1. After `tied-install.sh --refresh`, copy [program-task-register.v1.template.md](../templates/program-task-register.v1.template.md) to `tied-project/working/PROGRAM-TASK-REGISTER.md`.
2. Replace `{{placeholders}}` and fill header (last reviewed, optional git baseline).
3. Add one **per-scope snapshot** row per active `working/{REQ}/` (and non-TIED slugs).
4. Optional: link from project `README.md` and add a **routing** row in `tied-project/vocab/routing.md` (keywords: program register, what is next, backlog).

Placement rules: [working-artifact-placement.md](working-artifact-placement.md).

---

## Priority bands (summary)

| Band | Meaning |
| --- | --- |
| **P0** | Close-out, traceability, hygiene, LEAP drift |
| **P1** | Authorized build in an existing PLAN |
| **P2** | Sponsor-blocked — no `@build-plan` until cleared |
| **P3** | Sequenced after P2 unblock |

Full row schema and sections: see the template.

---

## Lifecycle (register actions)

| Event | Action |
| --- | --- |
| `@add-feature` | Snapshot row + pending P-band row |
| `@build-plan` | Update build / next-action columns |
| `@close-out` success | Archive completed IDs; refresh header baseline |
| LEAP / PLAN fix | Clear stale “LEAP pending” notes |

At **traceable-commit**, when the register file exists, the checklist may **CALL** `sub-program-register-reconcile` ([PROC-PROGRAM_TASK_REGISTER](processes.md)) — **advisory**; reconcile open `working/*` folders vs snapshot rows and archive finished work.

---

## Related docs

- [client-development-index.md](client-development-index.md) — multi-REQ oversight scenario
- [tied-improvement-pending-work-queue.md](tied-improvement-pending-work-queue.md) — local TIQ queue (ignored); distinct from committed program register
- [session-handoff-structure.md](../../tools/bundled-prompt-type-skills/prompt-shared/session-handoff-structure.md) — per-REQ handoff authority