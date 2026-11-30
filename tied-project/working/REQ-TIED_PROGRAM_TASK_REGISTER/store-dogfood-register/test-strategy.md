# Test strategy — PLAN-STDD-PROGRAM-REGISTER-DOGFOOD

**Approach:** Manual + file contract checks only (no RED unit tests). Dogfood is process evidence, not product code.

**Base path:** `/Users/fareed/Documents/dev/chatgpt/stdd/tied-project`

---

## 1. Preconditions

| Check | Expected |
| --- | --- |
| Template ships | `tied-bundle/templates/program-task-register.v1.template.md` exists |
| Parent REQ closed | Methodology bootstrap test green (`program-task-register-doc.test.mjs`) |
| No register yet | `tied-project/working/PROGRAM-TASK-REGISTER.md` absent before build |

---

## 2. Inventory evidence (`w0-inventory`)

| Id | Check |
| --- | --- |
| T-INV-1 | `evidence/register-inventory.v1.md` exists |
| T-INV-2 | Table columns: scope, phase, next action, handoff link, PLAN link |
| T-INV-3 | Row count ≥ **15** unless documented exception in §6 |
| T-INV-4 | Nested paths rolled up under parent REQ slug |
| T-INV-5 | P-row seed table present with stable IDs |

---

## 3. Register file (`w1`–`w3`)

| Id | Check |
| --- | --- |
| T-REG-1 | `tied-project/working/PROGRAM-TASK-REGISTER.md` exists |
| T-REG-2 | Required sections: header, §3 priority, §4 snapshot, §7 maintenance, §8 quick links |
| T-REG-3 | §4 row count **15–35** (curated) |
| T-REG-4 | Every §3 row has scope + evidence link |
| T-REG-5 | No full handoff changelog paste (>8 lines duplicated prose) |
| T-REG-6 | Header states does-not-replace per-REQ PLAN authority |
| T-REG-7 | Links to `tied-bundle/docs/program-task-register.md` in §8 |

---

## 4. Integration (`w4-integrate`)

| Id | Check |
| --- | --- |
| T-INT-1 | Parent `REQ-TIED_PROGRAM_TASK_REGISTER/evidence/session-handoff.md` — `store-dogfood-register` checked |
| T-INT-2 | `tied-project/vocab/routing.md` row: program register / what is next → register path |
| T-INT-3 | Root `README.md` lists register (one link) |
| T-INT-4 | §6 documents advisory reconcile gaps if any |

---

## 5. Negative checks

| Id | Check |
| --- | --- |
| T-NEG-1 | No new entries in `semantic-tokens.yaml` for this PLAN |
| T-NEG-2 | No changes to `tied-bundle/templates/program-task-register.v1.template.md` unless LEAP filed |

---

## 6. Close-out (optional)

No machine verification gate required at minimal depth. Sponsor ack: readable in &lt;5 minutes; top 3 actions visible in §3.