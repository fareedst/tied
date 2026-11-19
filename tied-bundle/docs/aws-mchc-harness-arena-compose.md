# AWS MCHC — external harness arena compose guide

**Audience:** Sponsors and harness authors evaluating **AWS Labs multi-coding-harness-compare (MCHC)** alongside TIED-tracked work after reading [MCHC × TIED](../../docs/comparisons/aws-multi-coding-harness-compare-vs-tied-agent-management.md).

**Traceability:** [REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3](../../tied-project/requirements/REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3.yaml) · [ARCH-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3](../../tied-project/architecture-decisions/ARCH-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3.yaml) · [IMPL-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3](../../tied-project/implementation-decisions/IMPL-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3.yaml)

**Compose-don’t-replace:** This guide adds **external harness arena** literacy — three-harness parallel runs, **Strands Evals** scoring, approval mailboxes, and optional **AgentCore** isolation (**AWS-reported**) vs TIED **delivery authority** (REQ/ARCH/IMPL, **`tied_checklist_gate_validate`**, **`tied_verify`**, MCP **`tied-project/`**). It does **not** bundle MCHC in **`tied-install.sh`**, treat Strands judge passes as implement-complete, or merge arena exports into HMEP as TIED proof (**`not_measured`** for arena outcomes).

---

## Proof boundary

| In scope | Out of scope |
| --- | --- |
| When to run client-side harness bake-offs | MCHC as TIED methodology core |
| Strands scores as **Kaizen** / sponsor observation | **`tied_verify`** substitution |
| **`AUTO_APPROVE`** as sponsor **costly choice** | Default TIED sponsor policy = auto-approve |
| HMEP + harness trace **compose** with arena metadata | HMEP ingest of MCHC JSON without scoped REQ |
| Pair-read LangChain/Cursor/Furmanov harness siblings | MCM §2 row v1 (Defer) |
| Required MCHC install via **`tied-install.sh`** in stdd | Client may install separately |

Seam context: [Traefik harness/platform × TIED](../../docs/comparisons/traefik-harness-platform-vs-tied-agent-management.md) — the arena sits **harness-adjacent** (empirical bench), not Layer 3 governance.

---

## Scope slice

| TIED delivery graph (stdd / client) | External harness arena (**AWS-reported**) |
| --- | --- |
| One primary harness per TIED session | Claude Code + Codex + Kiro **concurrently** on same task |
| CITDP + checklist tracker | Comparison composer + worker UI |
| **`tied_verify`** on project tests | **Strands Evals** + Bedrock judge |
| Gate JSON receipts | Arena export / SQLite history (**attributed** only) |
| MCP **`tied-project/`** YAML | `deploy.properties` + AWS coordinates |

Label arena win rates, judge reliability, and AWS spend **AWS-reported** / **`not_measured`**.

---

## Three-harness arena vs TIED delivery

| MCHC pattern (**AWS-reported**) | TIED surface | Authority |
| --- | --- | --- |
| Same task → three vendor harnesses | Fixed CITDP scope; prompt-type **Task** with one harness per run | Different optimization unit — **compose** |
| Preserve native agent loops | Skills/rules per vendor; no middleware equivalence | **Align** [harness-platform-taxonomy](../../tied-project/vocab/harness-platform-taxonomy.md) |
| Isolated checkouts per comparison | Git worktrees; module validation | **Composable** |
| `bootstrap.sh` exit **0** for operator setup | Checklist **pre_implementation** when enrolled | **Tension** — different protocols |
| `REPOSITORY_ROOTS` allowlist | Repo boundary for agents in client policy | **Align** intent |

**Non-implication:** Arena **comparison complete** does **not** imply **`tied_checklist_gate_validate`** **`allowed: true`**. Run checklist gates when tracker enrollment requires them.

Pair-read: [LangChain harness × TIED](../../docs/comparisons/langchain-harness-engineering-vs-tied-agent-management.md) (single-harness trace tuning).

---

## Strands evals vs tied_verify

| Arena signal | TIED signal | Notes |
| --- | --- | --- |
| Strands acceptance group pass | Unit/composition tests GREEN | **Tension** — different proof classes |
| Bedrock judge rubric score | **`pseudocode_validate`** + REQ criteria | Judge is **harness-adjacent** |
| Evaluation on stored snapshots | Post-hoc review without re-driving harness | **Composable** for Kaizen only |
| Pytest/command checks in eval pipeline | **`tied_verify`** when enrolled | **Align** spirit; not equivalent |
| Leaderboard / win rate narrative | Evaluation charter + cohort arms | **`not_measured`** in stdd |

Compose: file arena summaries via **`tied_feedback_capture_observation`**; only **confirmed** gaps route through checklist-owned **`add-feature`**.

---

## Approval mailboxes and AUTO_APPROVE

| MCHC pattern (**AWS-reported**) | TIED surface | Sponsor action |
| --- | --- | --- |
| Harness permission prompts → approval cards | IDE Smart Mode / tool approvals | Record **reversible choice** |
| **`AUTO_APPROVE=true`** in sandbox | **Recommendation-only** client doc caution | **Costly choice** — not TIED default |
| Clarification mailbox | **`tied_sponsor_questions`** when scope binds | **Composable** |
| Resume interrupted comparison run | Working folder + checklist resume | **Composable** pattern |

**Non-implication:** In-sandbox auto-approve does **not** waive **`tied_checklist_gate_validate`**.

---

## HMEP and harness trace compose

| Surface | Role | Notes |
| --- | --- | --- |
| MCHC comparison export / history | Optional client evidence | **Not** canonical for tokens |
| **HMEP** `harness-eval` import | Token metrics + configuration fingerprint | [harness-model-eval](../../tied-project/vocab/harness-model-eval.md) proof boundary |
| **`AGENTSTREAM_HARNESS_TRACE=1`** | Turn JSONL in stdd | **TIED-existing** optional |
| [Harness trace observation loop](harness-trace-observation-loop.md) | Kaizen observations | Observations **do not** auto LEAP |

Compose: when a client pilot ingests arena metadata into HMEP, keep **manifest-only** rows explicit and **do not** merge Strands grades into **`/record-wf-trial`** prose grading (HMEP M1 boundary).

Pair-read: [Furmanov factory profile × TIED](../../docs/comparisons/afurmanov-harness-profiler-vs-tied-agent-management.md) (single-session structure).

---

## Isolation and client infra (Defer)

| MCHC runtime (**AWS-reported**) | TIED placement |
| --- | --- |
| **agentcore** Bedrock microVM | Client AWS plane — sponsor **costly choice** |
| **native** macOS Seatbelt | Local dev bench only |
| S3 transfer + IAM (`docs/iam/`) | **Defer** — not methodology core |
| Prompt-injection warning on untrusted repos | Claim labeling + scoped tasks |

**Explicit non-adoption:** Mandatory AgentCore deploy in **`tied-install.sh`**.

---

## Pair-read

1. [MCHC × TIED](../../docs/comparisons/aws-multi-coding-harness-compare-vs-tied-agent-management.md) — primary Wave 2 analysis.
2. [Traefik harness/platform × TIED](../../docs/comparisons/traefik-harness-platform-vs-tied-agent-management.md) — three-layer seam.
3. [LangChain harness × TIED](../../docs/comparisons/langchain-harness-engineering-vs-tied-agent-management.md) — trace-driven single harness.
4. [Cursor harness × TIED](../../docs/comparisons/cursor-harness-engineering-vs-tied-agent-management.md) — fleet evals vs local bake-off.
5. [Furmanov harness-profiler × TIED](../../docs/comparisons/afurmanov-harness-profiler-vs-tied-agent-management.md) — factory JSONL profile.
6. [Harness platform taxonomy](../../tied-project/vocab/harness-platform-taxonomy.md) — external harness arena subsection.
7. [Harness model eval (HMEP)](../../tied-project/vocab/harness-model-eval.md) — token metrics vs trial grades.
8. [Sponsor–agent relationship](../../tied-project/vocab/sponsor-agent-relationship.md) — consequence ladder.

---

## CITDP prompt

When scope touches MCHC or another external arena, paraphrase in **`change_definition`**:

- Which artifacts are **arena bench** (Strands report, comparison SQLite) vs **platform proof** (tests, gate JSON, consistency)?
- Did a **harness win** bind REQ scope, or only inform harness selection?
- Is **`AUTO_APPROVE`** or AgentCore **`--deploy`** a documented **costly choice**?
- Are **AWS-reported** metrics labeled **`not_measured`**?
- Is implement-complete backed by **`tied_checklist_gate_validate`** — not Strands acceptance alone?

**Operator checklist:** [harness arena operator checklist](../../tied-project/working/REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3/harness-arena-operator-checklist.md).

---

## Anti-patterns

| Anti-pattern | Why it fails | Remedy |
| --- | --- | --- |
| **Strands pass = shipped** | Wrong proof class | Gate receipts + **`tied_verify`** |
| **Arena export replaces YAML** | Traceability gap | MCP + LEAP when scope locks |
| **Bootstrap exit 0 = TIED complete** | Different gate protocol | Checklist slugs |
| **HMEP = judge score** | Category error | HMEP token metrics only |
| **README in stdd core** | Stub policy violation | Off-repo read + TL;DR |
| **Comparison mints REQ** | Policy violation | **`add-feature`** + MCP |
| **AUTO_APPROVE as TIED default** | Sponsor agency loss | Consequence ladder |
| **Win rate = effectiveness** | **`not_measured`** overclaim | Evaluation charter |

---

## Related documents

- [Client development index](client-development-index.md)
- [MCHC stub capture](../../docs/comparisons/aws-multi-coding-harness-compare.md)
- [Pre-handoff verification charter](pre-handoff-verification-charter.md)