# Methodology: standard PROGRAM-TASK-REGISTER template for TIED clients

| Field | Value |
| --- | --- |
| **client receipt** | `fb-mx2cybzz-mktbjh` |
| **type** | `methodology_improvement` |
| **created_at** | 2026-11-29T21:35:16.799Z |
| **occurred_at** | 2026-11-29T21:35:16.799Z |

## Witness description

Sponsor request (/feedback): define a primary task register template for all TIED projects, based on clipboard-file-deployment pilot tied-project/working/PROGRAM-TASK-REGISTER.md.

Problem: Multi-REQ, multi-phase, multi-wave development produces an unmanageable count of completed, postponed, deferred, failed, and forgotten tasks. Per-REQ PLAN.md, trackers, and handoffs are correct for execution detail but poor for human oversight.

Proposed solution:
1. Canonical committed path: tied-project/working/PROGRAM-TASK-REGISTER.md (client-owned process evidence per working-artifact-placement).
2. Ship a methodology template (suggest tied-bundle/templates/program-task-register.template.md) derived from client pilot tied-project/working/PROGRAM-TASK-REGISTER.template.md in this repo.
3. Register role: pending + planned rollup only; detail by link to working/{REQ-TOKEN}/ or non-tied-plans/{slug}/; update on successful close-out and traceable commit.
4. Standard priority bands P0 (hygiene/close-out), P1 (authorized build), P2 (sponsor-blocked), P3 (sequenced after unblock).
5. Required sections: header, priority table with stable IDs, per-scope snapshot, planned-not-authorized, maintenance rules, completed archive, quick links; optional umbrella, dependency diagram, process hygiene, verification subsections.
6. Non-TIED plans: same row schema with scope non-tied:{slug}; reference non-tied-plans layout.
7. PROC token PROC-PROGRAM_TASK_REGISTER (or equivalent) in checklist: close-out sub-step "reconcile program register"; add-feature row in client-development-index.

Pilot evidence:
- /Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-project/working/PROGRAM-TASK-REGISTER.md
- /Users/fareed/Documents/persante/repos/clipboard-file-deployment/tied-project/working/PROGRAM-TASK-REGISTER.template.md

Requested store action: adopt template, document in tied-bundle/docs, optional MCP tied_project_lint check for register freshness vs open working folders.
