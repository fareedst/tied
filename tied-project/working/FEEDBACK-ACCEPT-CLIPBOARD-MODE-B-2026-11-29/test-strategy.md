# Test strategy — PLAN-FEEDBACK-ACCEPT-CLIPBOARD-MB

**Approach:** Tool verification only (no RED unit tests). Mirrors [PLAN-CLOSE-OUT-W5-FIELD-FEEDBACK](../PLAN-CLOSE-OUT-W5-FIELD-FEEDBACK/test-strategy.md) pattern.

**Base path:** `tied_config_get_base_path` → `/Users/fareed/Documents/dev/chatgpt/stdd/tied-project`

**Project root for LEAP tools:** `/Users/fareed/Documents/dev/chatgpt/stdd`

---

## 1. Preconditions

| Check | Expected |
| --- | --- |
| Store rows exist | Five ids in `tied-project/feedback.yaml` with `context.source_feedback_id` |
| Inbox bodies | Five markdown files under `client-feedback/inbox/clipboard-file-deployment/` |
| `promotion_status` | Absent or patchable (not `canonical_ready`) |

---

## 2. `tied_feedback_promote` payloads (×5)

Common:

- `canonical_write: false`
- `project_root`: `/Users/fareed/Documents/dev/chatgpt/stdd`
- `review.reviewer`: `sponsor`
- `review.decision`: `create_proposal`
- `review.evidence_links`: inbox path for that store id

### 2.1 `fb-mx2h18yc-c911cx` (client `fb-mx2h18y6-msqis6`)

| Field | Value |
| --- | --- |
| `proposed_req` | `REQ-TIED_ADVERSARIAL_INQUIRY` |
| `review.rationale` | Minitest adapter lacks statement_tag evidenceBinding parity with C#/PowerShell. |
| `entry.duplicate_group` | `minitest-statement-tag-binding-2026-11-29` |
| `entry.source_type` | `user_report` |
| `entry.source_id` | `fb-mx2h18y6-msqis6` |

### 2.2 `fb-mx2h19u1-2xe7lo` (client `fb-mx2h19ty-pbqdpd`)

| Field | Value |
| --- | --- |
| `proposed_req` | `REQ-TIED_ADVERSARIAL_INQUIRY` |
| `review.rationale` | block_scope SERVE fails STALE_BLOCK_NAME when SERVE is inner section not BLOCK header. |
| `entry.duplicate_group` | `mode-b-block-scope-subblocks-2026-11-29` |
| `entry.source_id` | `fb-mx2h19ty-pbqdpd` |

### 2.3 `fb-mx2h1asq-p4d5kx` (client `fb-mx2h1asm-kngvsn`)

| Field | Value |
| --- | --- |
| `proposed_req` | `REQ-TIED_ADVERSARIAL_INQUIRY` |
| `review.rationale` | Completeness gaps on statement-1..N alongside tagged S-nn coverage. |
| `entry.duplicate_group` | `mode-b-statement-n-completeness-2026-11-29` |
| `entry.source_id` | `fb-mx2h1asm-kngvsn` |
| `entry.type` | `bug_report` |

### 2.4 `fb-mx2h1bus-gzandf` (client `fb-mx2h1bup-jpvyjo`)

| Field | Value |
| --- | --- |
| `proposed_req` | `REQ-TIED_CHECKLIST_GATE_ENFORCEMENT` |
| `affected_feature` | `REQ-TIED_CHECKLIST_GATE_ENFORCEMENT` |
| `review.rationale` | RELIABLE_INCOMPLETE advisory runs block bulk disposition and finding_unresolved. |
| `entry.duplicate_group` | `gate-disposition-reliable-incomplete-advisory-2026-11-29` |
| `entry.source_id` | `fb-mx2h1bup-jpvyjo` |

### 2.5 `fb-mx2h1cg7-jar17l` (client `fb-mx2h1cg4-moaano`)

| Field | Value |
| --- | --- |
| `proposed_req` | `REQ-TIED_ADVERSARIAL_INQUIRY` |
| `review.rationale` | Cross-language Mode B tag placement and hygiene ladder methodology gap. |
| `entry.duplicate_group` | `mode-b-evidence-tag-placement-guide-2026-11-29` |
| `entry.source_id` | `fb-mx2h1cg4-moaano` |

**Shared entry fields (unless noted):** `severity: medium`, `evidence_links: ["tied-project/client-feedback/inbox/clipboard-file-deployment/{store-id}.md"]`, `promotion_status: promotion_pending`, `type` from store row, `title`/`description`/`created_at` from store row, `entry.id` = store id.

---

## 3. Approve

For each `proposal.id` from promote:

```
tied_leap_proposal_approve { proposal_id, project_root, note: "PLAN-FEEDBACK-ACCEPT-CLIPBOARD-MB; store {id}; client {receipt}" }
```

---

## 4. Verification gate (build-plan tail)

| Step | Tool / command |
| --- | --- |
| Queue snapshot | `tied_leap_proposal_queue_snapshot` → `evidence/leap-queue-snapshot.json` |
| Consistency | `tied_validate_consistency` |
| YAML | `lint_yaml` on `tied-project/feedback.yaml` |
| Optional export | `tied_feedback_export` json — grep five store ids |

**Success:** Five proposals `status: approved`; five feedback rows `promotion_status: proposal_created`; consistency `ok`.

---

## 5. Failure handling

| Error | Action |
| --- | --- |
| `ReviewRequired` | Fill operational fields + non-empty `review.evidence_links` |
| Duplicate LEAP | Record in acceptance-register; do not double-approve |
| Promote ok but YAML patch fails | Re-run lint; never commit broken YAML |