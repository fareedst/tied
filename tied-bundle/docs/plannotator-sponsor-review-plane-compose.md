# Plannotator — sponsor review plane compose guide

**Audience:** Sponsors and harness authors evaluating or using **Plannotator** alongside TIED-tracked work after reading [Plannotator × TIED](../../docs/comparisons/plannotator-review-inbox-vs-tied-agent-management.md).

**Traceability:** [REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3](../../tied-project/requirements/REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3.yaml) · [ARCH-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3](../../tied-project/architecture-decisions/ARCH-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3.yaml) · [IMPL-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3](../../tied-project/implementation-decisions/IMPL-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3.yaml)

**Compose-don’t-replace:** This guide adds **sponsor review plane** literacy — local browser review, plan hooks, diff annotation, and **Inbox** threads (**Plannotator-reported**) vs TIED **delivery authority** (REQ/ARCH/IMPL, **`tied_checklist_gate_validate`**, **`tied_verify`**, MCP **`tied-project/`**). It does **not** bundle Plannotator in **`tied-install.sh`**, treat browser **approve** as implement-complete, or conflate Inbox MCP with TIED YAML MCP (**`not_measured`** for product UX).

---

## Proof boundary

| In scope | Out of scope |
| --- | --- |
| When to use review UI vs linked TIED **`PLAN.md`** | Plannotator as TIED methodology core |
| Approve/deny as sponsor **reversible choice** | **`tied_checklist_gate_validate`** substitution |
| Inbox alongside **`tied_sponsor_questions`** | Inbox throughput as **`tied_verify`** |
| Dual MCP namespace discipline | Plannotator writes to **`tied-project/`** |
| Pair-read Traefik seam + sponsor vocab | MCM §2 row v1 (Defer) |
| Required Plannotator install via **`tied-install.sh`** in stdd | Client may install separately |

Seam context: [Traefik harness/platform × TIED](../../docs/comparisons/traefik-harness-platform-vs-tied-agent-management.md) — review plane sits **harness-adjacent**, not Layer 3 governance.

---

## Scope slice

| TIED delivery graph (stdd / client) | Sponsor review plane (Plannotator-reported) |
| --- | --- |
| **`refine-plan`** / **`build-plan`** linked **PLAN.md** in git | Browser annotation on exported or hooked plan text |
| CITDP + checklist tracker | Approve/deny with inline comments |
| **`tied_sponsor_questions`** when scope locks | Inbox threads from multiple agents |
| Gate JSON receipts | “Reviewed in UI” (**attributed** only) |
| MCP **`tied-project/`** YAML | Vendor hooks + optional Inbox MCP |

Label installer reliability and review UX **Plannotator-reported** / **`not_measured`**.

---

## Plan hooks vs refine-plan

| Plannotator pattern (**Plannotator-reported**) | TIED surface | Authority |
| --- | --- | --- |
| Hook on agent exit plan mode | Cursor plan mode; **`refine-plan`** | Different interception; **compose** |
| Approve → agent continues | Sponsor scope acceptance | Not **`pre_implementation`** alone |
| Deny → annotated feedback | PLAN.md + tracker edits | **Align** sponsor agency |
| Plan diff visualization | Git diff on working **PLAN.md** | **Composable** |
| Non-blocking decision message | Async sponsor review | **Composable** |

**Non-implication:** Sponsor **approve in browser** does **not** imply **`tied_checklist_gate_validate`** **`allowed: true`**. Run checklist gates when tracker enrollment requires them.

Pair-read: [Tornhill AI-first × TIED](../../docs/comparisons/adamtornhill-ai-first-workflows-strategic-weapon-vs-tied-agent-management.md) (plan-before-implement literacy).

---

## Inbox and tied_sponsor_questions

| Surface | Role | Notes |
| --- | --- | --- |
| **Plannotator Inbox** | Aggregate questions/files across harnesses (**Plannotator-reported**) | Non-blocking agent sessions |
| **`tied_sponsor_questions`** | Structured sponsor prompts in TIED workflow | Use when decision **binds REQ scope** |
| Inbox MCP | Vendor tool namespace | **Not** TIED YAML MCP |
| Task subagents | Harness delegation in Cursor | Distinct from Inbox product |

Compose: capture exploratory sponsor Q&A in Inbox or chat; promote answers that change scope into **CITDP** / **REQ** detail via MCP after **`tied_config_get_base_path`**.

---

## Dual MCP seam

| MCP plane | Typical tools | Before YAML writes |
| --- | --- | --- |
| **TIED YAML MCP** | `yaml_*`, `tied_validate_consistency` | **`tied_config_get_base_path`** must target intended **`tied-project/`** |
| **Plannotator Inbox MCP** | Vendor inbox server (**Plannotator-reported**) | No project index mutations |

Literacy: [external-investigation-mcp](../../tied-project/vocab/external-investigation-mcp.md) — install order and merge discipline when multiple MCP configs touch **`.cursor/mcp.json`**.

---

## Sharing and working artifacts

| Plannotator pattern | TIED policy | Sponsor action |
| --- | --- | --- |
| Encrypted share links (**Plannotator-reported**) | [working-artifact-placement](working-artifact-placement.md) | **Costly choice** on egress of plans |
| `PLANNOTATOR_SHARE=disabled` | Prefer git-committed working folders | Align with stub policy |
| Obsidian/Notion export | Client note-taking | Not canonical for tokens |

Shares are **not** checklist gate receipts or evidence-envelope substitutes.

---

## Pair-read

1. [Plannotator review & Inbox × TIED](../../docs/comparisons/plannotator-review-inbox-vs-tied-agent-management.md) — primary Wave 2 analysis.
2. [Traefik harness/platform × TIED](../../docs/comparisons/traefik-harness-platform-vs-tied-agent-management.md) — three-layer seam.
3. [Cursor harness engineering × TIED](../../docs/comparisons/cursor-harness-engineering-vs-tied-agent-management.md) — fleet ops vs review UX.
4. [Persante SDD × TIED](../../docs/comparisons/persante-sdd-skills-vs-tied-agent-management.md) — markdown spec skills.
5. [Claude team code review × TIED](../../docs/comparisons/claude-code-team-code-review-vs-tied.md) — PR review convergence.
6. [Harness platform taxonomy](../../tied-project/vocab/harness-platform-taxonomy.md) — sponsor review plane subsection.
7. [Sponsor–agent relationship](../../tied-project/vocab/sponsor-agent-relationship.md) — consequence ladder.

---

## CITDP prompt

When scope touches a client review product, paraphrase in **`change_definition`**:

- Which artifacts are **review-plane** (browser approve, inbox thread) vs **platform proof** (tests, gate JSON, consistency)?
- Did sponsor **approve** bind REQ scope, or only improve readability?
- Is **`tied_config_get_base_path`** confirmed before any **`tied-project/`** write in the same session?
- Are **Plannotator-reported** metrics labeled **`not_measured`**?
- Is implement-complete backed by **`tied_checklist_gate_validate`** — not “LGTM” in UI alone?

**Operator checklist:** [sponsor review plane operator checklist](../../tied-project/working/REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3/sponsor-review-plane-operator-checklist.md).

---

## Anti-patterns

| Anti-pattern | Why it fails | Remedy |
| --- | --- | --- |
| **Browser approve = shipped** | Attributed comfort | Gate receipts + tests |
| **Inbox clears checklist** | Wrong proof class | Tracker steps + gates |
| **Plannotator MCP = TIED MCP** | Wrong write plane | Base path + namespace labels |
| **README in stdd core** | Stub policy violation | Off-repo read + TL;DR |
| **Comparison mints REQ** | Policy violation | **`add-feature`** + MCP |
| **Vendor AGENTS.md replaces loader** | Breaks methodology bootstrap | Compose beside TIED **AGENTS.md** |
| **Share link = evidence envelope** | Provenance gap | Git + gate artifacts |

---

## Related documents

- [Client development index](client-development-index.md)
- [Plannotator stub capture](../../docs/comparisons/plannotator-review-inbox.md)
- [Pre-handoff verification charter](pre-handoff-verification-charter.md)