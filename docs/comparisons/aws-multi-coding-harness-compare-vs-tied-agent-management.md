# AWS multi-coding-harness-compare × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map **AWS Labs multi-coding-harness-compare (MCHC)**’s **three-harness arena**, **Strands Evals scoring**, **AgentCore/native isolation**, and **bootstrap/approval operator loop** to TIED as implemented in this repository—with emphasis on **harness comparison without conflating judge scores with checklist implement-complete proof**—not MCHC product adoption or treating Bedrock judge output as TIED YAML truth. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [awslabs/multi-coding-harness-compare](https://github.com/awslabs/multi-coding-harness-compare) (**AWS-reported** for product behavior themes) |
| **Article capture (sibling)** | [aws-multi-coding-harness-compare.md](aws-multi-coding-harness-compare.md) — metadata + TL;DR only; **full README off-repo** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-18** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Executable follow-up** | Wave 3 Phase 1 **Implemented** — [REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3](../../tied-project/requirements/REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3.yaml); compose [aws-mchc-harness-arena-compose.md](../../tied-bundle/docs/aws-mchc-harness-arena-compose.md) |
| **Distinct from** | [LangChain harness × TIED](langchain-harness-engineering-vs-tied-agent-management.md); [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md); [Furmanov harness-profiler × TIED](afurmanov-harness-profiler-vs-tied-agent-management.md); [Traefik harness/platform × TIED](traefik-harness-platform-vs-tied-agent-management.md); [Plannotator × TIED](plannotator-review-inbox-vs-tied-agent-management.md) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [harness-trace-observation-loop.md](../../tied-bundle/docs/harness-trace-observation-loop.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [harness-platform-taxonomy.md](../../tied-project/vocab/harness-platform-taxonomy.md), [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md) |

---

## Executive summary

**AWS-reported** positioning centers a **local comparison arena**: the same development task is dispatched **concurrently** to **Claude Code, Codex, and Kiro**, each harness keeps its **native agent loop**, and the system **evaluates generated implementations** with **Strands Evals 1.2.0** and custom evaluators—surfacing blockers when credentials, models, sandboxes, or checks fail rather than simulating success. Operator flows emphasize **`./bootstrap.sh`** with machine-readable stages for **any AI assistant**, **`deploy.properties`** as the portable configuration plane, optional **AgentCore microVM** isolation versus **native Seatbelt** sandboxes, and **clarification/approval mailboxes** with configurable **`AUTO_APPROVE`**.

TIED’s center of gravity is **durable intent and proof for methodology-driven implementation**: RESOLVE/RECORD vocabulary, CITDP, REQ→ARCH→IMPL with **essence_pseudocode**, checklist **pre_implementation** gates, MCP-first **`tied-project/`** YAML, **`tied_validate_consistency`**, **`tied_verify`** when enrolled, LEAP, and the sponsor **consequence ladder** for **costly choices**. In this repository, **HMEP** / **`AGENTSTREAM_HARNESS_TRACE`**, the [harness trace observation loop](../../tied-bundle/docs/harness-trace-observation-loop.md), and **module validation** TDD compose **harness-adjacent** measurement; checklist gates and YAML truth behave like **platform-adjacent authority** (see [Traefik comparison](traefik-harness-platform-vs-tied-agent-management.md)).

**Compose-don’t-replace:** Use MCHC-style **side-by-side harness trials** and **rubric-weighted scoring** to inform **client harness selection** and **Kaizen observations**; keep **REQ graph authority**, **`tied_checklist_gate_validate`**, **MCP base path**, **token traceability**, and implement-complete proof on the TIED/checklist plane. **Strands judge scores** are not **`tied_verify`**.

| Center of gravity | MCHC (**AWS-reported** / **target-repo-observed**) | TIED (stdd) |
| --- | --- | --- |
| Primary artifact | Per-harness implementation + eval report | REQ/ARCH/IMPL YAML + pseudo-code + tests |
| Comparison unit | Three vendor harnesses on one task | One methodology stack per client repo |
| Quality signal | Strands evaluators + Bedrock judge | **`pseudocode_validate`**, RED/GREEN, **`tied_verify`** |
| Human gate | Approval cards / clarification mailboxes | Sponsor scope, checklist gates, costly-choice ladder |
| Isolation | AgentCore microVM or macOS Seatbelt | Client CI/sandbox; module mocks in TDD |
| Durable record | SQLite + S3 archives + exports | Project YAML, gate receipts, git commits |
| Assistant onboarding | Vendor `AGENTS.md` + bootstrap exit codes | Canonical **AGENTS.md** + vocab PRELOAD |
| Effectiveness | Arena eval outcomes (**AWS-reported**) | **`not_measured`** unless evaluation cohort |

---

## Source summary (AWS / MCHC claims only)

From sibling [stub](aws-multi-coding-harness-compare.md) and [url-fetch receipt](../../tied-project/working/DOC-AWS-MULTI-CODING-HARNESS-COMPARE-COMPARISON/evidence/url-fetch-receipt.md) (**AWS-reported** / **target-repo-observed**; read README off-repo for wording).

- **Concurrent harness dispatch:** Claude Code, Codex, Kiro on the same work; native loops preserved (**AWS-reported**).
- **Evaluation stack:** Strands Evals **1.2.0**; custom evaluators; grouped rubric weights (acceptance/regression/candidate/project themes); judge on **Bedrock** (**AWS-reported** / paraphrase).
- **No fake runs:** Missing runtime/credential/model/check → visible blocker or verification gap (**AWS-reported**).
- **Components:** `arena/` UI+worker vs `harness_image/` AgentCore deploy; file-based contract (`deploy.properties`, runtime JSON, version lock) (**target-repo-observed**).
- **Runtimes:** `agentcore` (isolated microVM, secret transfer themes) vs `native` (Seatbelt, write-scoped dirs) (**AWS-reported**).
- **Bootstrap:** `./bootstrap.sh` idempotent; JSON lines; exit codes for assistants; `AGENTS.md` runbook (**target-repo-observed**).
- **Approvals:** `AUTO_APPROVE` for in-harness permission automation vs sponsor cards (**AWS-reported**).
- **Security:** Untrusted-task warning; loopback UI; IAM docs; AWS cost; not production (**AWS-reported**).
- **Data:** SQLite WAL under `DATA_DIR`; comparison workspaces; S3 when AgentCore enabled (**AWS-reported**).
- **Repo:** Apache-2.0; Python 3.12; broad tests (**target-repo-observed**).

No README tables, evaluator source, IAM JSON, or lockfiles are reproduced in-repo.

---

## Relationship to sibling comparisons

| Sibling | What it owns | This document owns |
| --- | --- | --- |
| [LangChain harness × TIED](langchain-harness-engineering-vs-tied-agent-management.md) | Tune **one** harness on Terminal Bench via LangSmith traces | **Three harnesses** on one task with **Strands** scoring |
| [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md) | Fleet metrics, Keep Rate, online evals | **Local bake-off UI** + Bedrock judge plane |
| [Furmanov × TIED](afurmanov-harness-profiler-vs-tied-agent-management.md) | JSONL **sequence profile** for one factory | **Cross-vendor harness** outcomes, not single-session bars |
| [Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md) | Harness/platform **seam** architecture | Arena as **harness-adjacent** bench; IAM/S3 as **Defer** client infra |
| [Plannotator × TIED](plannotator-review-inbox-vs-tied-agent-management.md) | Sponsor **plan/diff review** UX | **Post-implementation empirical compare** |
| [TIED vs Harness²](tied-vs-harness2.md) | Recursive benchmark harness optimization | Fixed **three-product** arena, not meta-harness search |

Methodology composition matrix **§2 new row**: **Defer** (sponsor).

---

## Harness lessons → TIED agent management

### Multi-harness arena and fair comparison

| MCHC pattern | TIED surface | Notes |
| --- | --- | --- |
| Same task → three harnesses | Prompt-type **Task** with fixed CITDP scope | **Composable** — different products, same REQ envelope |
| Preserve native agent loops | Skills/rules per harness; no middleware equivalence claim | **Align** with [harness-platform-taxonomy](../../tied-project/vocab/harness-platform-taxonomy.md) |
| Isolated checkouts per run | Git worktrees; module validation boundaries | **Composable** |
| Side-by-side exports/history | Working `evidence/` under `tied-bundle/working/` | **Align** placement policy |

### Strands evals vs TIED verification

| MCHC pattern | TIED surface | Notes |
| --- | --- | --- |
| Rubric-weighted judge groups | Test suites mapped to REQ tokens | **Tension** — different proof classes |
| Evaluation on stored snapshots | Post-hoc review without re-invoking harness | **Composable** for **Kaizen** only |
| Bedrock judge model | Sponsor **costly choice**; not TIED core | **Defer** |
| Pytest/command checks in eval | **`tied_verify`**, composition tests | **Align** spirit; **not** equivalent authority |
| “Untrusted candidate content” in judge prompt | Adversarial inquiry / claim labeling | **Composable** literacy |

### Bootstrap, AGENTS.md, and assistant operators

| MCHC pattern | TIED surface | Notes |
| --- | --- | --- |
| `AGENTS.md` + exit-code protocol | Canonical **AGENTS.md** + prompt-type router | **Composable** — both onboard assistants |
| `bootstrap.sh` never prompts (default) | **`tied agentstream`**, checklist slugs | **Tension** — TIED favors explicit sponsor questions |
| Questions table synced to tests | `tied_checklist_activation_collect` themes | **Gap** — MCHC owns deploy Q&A |
| Refuse `--deploy` without human auth | Sponsor **costly choice** on AWS resources | **Align** consequence ladder |
| Never commit `deploy.properties` | Never commit secrets; working artifact rules | **Align** |

### Approval mailboxes and AUTO_APPROVE

| MCHC pattern | TIED surface | Notes |
| --- | --- | --- |
| Harness permission prompts → cards | IDE approval UI; Smart Mode | **Composable** at harness layer |
| `AUTO_APPROVE=true` in sandbox | **Recommendation-only** caution in client docs | **Tension** vs strict sponsor gates |
| Clarification mailbox | **`tied_sponsor_questions`** | **Composable** |
| Resume interrupted run | Working folder + checklist resume | **Composable** pattern |

### Isolation, security, and client infra

| MCHC pattern | TIED surface | Notes |
| --- | --- | --- |
| AgentCore for untrusted tasks | Client sandbox/CI choice | **Defer** |
| Native Seatbelt on macOS | Local dev only; not TIED methodology | **Defer** |
| `REPOSITORY_ROOTS` allowlist | Repo boundary for agents | **Align** intent |
| Prompt injection warning on repos | `[PROC-VOCABULARY_INDEX]` untrusted prose | **Composable** |
| AWS Budgets cost note | Sponsor costly choice | **Defer** |

### Trace, HMEP, and harness observation loop

| MCHC pattern | TIED surface | Notes |
| --- | --- | --- |
| Durable comparison history | HMEP import; harness trace JSONL | **Composable** — **not** automatic LEAP |
| Telemetry module themes | `AGENTSTREAM_HARNESS_TRACE=1` | **TIED-existing** optional |
| Factory-style skill orchestration | Furmanov profiler compose | **See sibling** — orthogonal views |
| Win-rate narratives | **`not_measured`** for TIED effectiveness | **Explicit non-adoption** |

---

## Touchpoint 1 — RESOLVE

| MCHC term | TIED preferred term / surface | Disposition |
| --- | --- | --- |
| **Arena / comparison** | HMEP session; evaluation charter arm | **Composable** |
| **Harness** (Claude/Codex/Kiro) | [harness-platform-taxonomy](../../tied-project/vocab/harness-platform-taxonomy.md) vendor harness | **Align** vocabulary |
| **Strands eval / judge score** | Test GREEN; **`tied_verify`** | **Tension** |
| **Approval card** | Sponsor decision; IDE approvals | **Composable** |
| **bootstrap.sh exit code** | Checklist gate receipt codes | **Gap** — different protocols |
| **deploy.properties** | Client env policy; not `tied-project/` YAML | **Defer** |
| **AgentCore runtime** | Client AWS plane | **Defer** |
| **Implementation rubric** | REQ acceptance criteria + tests | **Composable** |

### Disposition key

| Disposition | Meaning |
| --- | --- |
| **Align** | TIED already encodes similar **proof or boundary** intent (scoped). |
| **Composable** | Optional client bench without equivalence claims. |
| **Tension** | Overlap risks confusing eval scores with methodology proof. |
| **Gap** | MCHC features outside TIED core. |
| **Defer** | Client installs MCHC; REQ via **`add-feature`** in client repo. |

### Claim labeling

- MCHC claims: **AWS-reported** / **target-repo-observed**
- TIED behavior cited: **TIED-existing**
- Suggestions below: **Recommendation-only**
- Unscoped experiments: **`not_measured`**

---

## Primary capability matrix

| Concern | MCHC COG | TIED COG | Disposition | Rationale |
| --- | --- | --- | --- | --- |
| Multi-harness same task | Three native loops in parallel | One primary harness per TIED client session | **Composable** |
| Empirical scoring | Strands + Bedrock judge | TDD + **`tied_verify`** | **Tension** |
| REQ traceability | — | REQ→ARCH→IMPL tokens | **Gap** in MCHC |
| Implement-complete proof | Eval report pass | **`tied_checklist_gate_validate`**, tests | **Tension** |
| Human approval | Mailboxes / AUTO_APPROVE | Sponsor ladder + gates | **Composable** |
| Assistant deploy guide | Vendor `AGENTS.md` + bootstrap | Methodology **AGENTS.md** + skills | **Composable** |
| Isolation | AgentCore / Seatbelt | Module mocks + CI | **Defer** client |
| Configuration | `deploy.properties` | `tied-project/` YAML via MCP | **Gap** |
| Harness trace | Arena history / exports | HMEP, harness trace loop | **Composable** |
| Benchmark overfit risk | Same-repo task repetition | CITDP scope + LEAP | **Align** caution |
| Cost governance | AWS spend (**AWS-reported**) | Sponsor costly choice | **Defer** |
| Security untrusted repos | Prompt-injection README warn | Claim labeling + scope | **Composable** |
| Cross-harness install | Bundled adapters | **`tied-install.sh`** methodology only | **Explicit non-adoption** |
| Effectiveness proof | Arena outcomes | Evaluation charter | **not_measured** |

---

## Authority boundary

```mermaid
flowchart TB
  subgraph mchcPlane [MCHC arena AWS-reported]
    ui[Local web UI 127.0.0.1]
    worker[Worker + native adapters]
    harnesses[Claude Code Codex Kiro loops]
    strands[Strands evals + Bedrock judge]
    mail[Clarification + approval mailboxes]
  end
  subgraph harnessAdj [TIED harness adjacent]
    skills[Skills prompt-type Task]
    hmep[HMEP harness trace optional]
    kaizen[tied_feedback_capture_observation]
    hmTrace[harness-trace-observation-loop]
  end
  subgraph tiedCore [TIED platform adjacent core]
    yamlMcp[TIED YAML MCP tied-project]
    gates[checklist gates tied_verify]
    pseudo[IMPL essence_pseudocode]
    tests[Unit composition E2E TDD]
    sponsor[sponsor consequence ladder]
  end
  operator[Sponsor reviewer agent]
  operator --> ui
  operator --> mail
  ui --> worker --> harnesses
  harnesses --> strands
  operator --> skills
  operator --> hmep
  operator --> kaizen
  strands -.->|scores not YAML truth| skills
  hmep --> hmTrace
  operator --> yamlMcp
  yamlMcp --> gates
  gates --> tests
  pseudo --> tests
  tests --> sponsor
```

**MCHC judge pass** sits on the **harness-adjacent empirical bench plane**. TIED **REQ graph truth**, **MCP writes**, and **checklist gates** remain authoritative for methodology implement-complete in this repository.

---

## Anti-patterns (MCHC lessons → TIED risk)

| Risk | Symptom | TIED-oriented remedy |
| --- | --- | --- |
| Judge score = ship | Highest Strands score merged without tests | Keep **TDD + gates**; label proof class |
| Arena wins REQ | Comparison export replaces YAML | LEAP + MCP when scope locks |
| AUTO_APPROVE waives sponsor | Silent harness permissions | Document **costly choice**; default cautious |
| Bootstrap exit 0 = TIED complete | Vendor bootstrap success skips checklist | **`tied_checklist_gate_validate`** |
| Wrong base path after arena session | MCP writes to wrong `tied-project/` | **`tied_config_get_base_path`** |
| Pasting vendor README into repo | Full MCHC README in `docs/` | Wave 1 stub + TL;DR only |
| HMEP imports judge as verify | Strands JSON treated as **`tied_verify`** | Separate evidence envelopes |
| AWS deploy without charter | `--deploy` without sponsor scope | Consequence ladder |
| Comparison mints REQ | Tokens in markdown | **`add-feature`** only |
| Vendor AGENTS.md replaces TIED loader | MCHC bootstrap stanza over methodology | **Compose**; keep TIED **AGENTS.md** |
| Harness leaderboard as effectiveness | Win counts → TIED proof | **`not_measured`** |

---

## Compose-don’t-replace table

| Tune with MCHC-inspired practice | Keep TIED authority |
| --- | --- |
| Run optional **three-harness bake-off** on a **client fixture** before picking Cursor vs Claude Code | CITDP + **`build-plan`** still owns implementation |
| File Strands summaries as **Kaizen** observations | **`tied_feedback_promote`** does not auto LEAP |
| Use approval-card discipline when benchmarking untrusted repos | Checklist **pre_implementation** unchanged |
| Cross-link HMEP fingerprints with arena run metadata | **`tied_verify`** derives from project tests |
| Document MCHC in client README as **Defer** infra | Root methodology **AGENTS.md** + MCP path |

---

## Bounded operator recommendations (Recommendation-only)

1. **Label proof class** — Distinguish **AWS-reported** arena eval passes from **TIED-existing** gate receipts and test GREEN.
2. **Scope comparisons to client fixtures** — When using MCHC, tie tasks to explicit **REQ** or non-TIED plan scope; do not let ad-hoc bench tasks drift into **`tied-project/`** without **`add-feature`**.
3. **Do not waive gates** — Strands acceptance groups do not replace **`tied_checklist_gate_validate`** or **`tied_validate_consistency`**.
4. **Treat `--deploy` as costly** — AgentCore IAM/S3/runtime creation matches sponsor **costly choice**; mirror MCHC’s “human authorization” discipline in TIED sessions.
5. **Read siblings** — [LangChain × TIED](langchain-harness-engineering-vs-tied-agent-management.md) for single-harness trace tuning; [Furmanov × TIED](afurmanov-harness-profiler-vs-tied-agent-management.md) for factory structure; [Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md) for seam vocabulary.
6. **Capture method** — Repo read-only; store [receipt](../../tied-project/working/DOC-AWS-MULTI-CODING-HARNESS-COMPARE-COMPARISON/evidence/url-fetch-receipt.md) themes only.

---

## Phased recommendations (doc-first)

| Phase | Action | Status |
| --- | --- | --- |
| **0** | Wave 1 stub + this analysis + git allowlist + DOC working folder | **Done** (2026-11-18) |
| **1** | [aws-mchc-harness-arena-compose.md](../../tied-bundle/docs/aws-mchc-harness-arena-compose.md) + taxonomy/HMEP slices | **Implemented** ([REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3](../../tied-project/requirements/REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3.yaml)) |
| **2** | [methodology-composition-matrix.md](methodology-composition-matrix.md) row: three-harness Strands bench vs TIED verify | **Defer** |
| **3** | Client REQ: HMEP ingest of MCHC export JSON | **OutOfScope** unless **`add-feature`** in client |
| **4** | Pilot: one **PROMPT-WF-METER-01**-class fixture run through MCHC native sandbox | **Defer** |

### Wave 3 handoff (no YAML from this skill)

| Initiative | Change class | Promotion path |
| --- | --- | --- |
| Harness arena literacy in vocab | doc-only | `non-tied-plan` / vocab RECORD |
| MCHC install in client monorepo | client infra | **`add-feature`** in **client** repo |
| Bundle MCHC into **`tied-install.sh`** | — | **Explicit non-adoption** (below) |

---

## Explicit non-adoptions

- MCHC judge scores or harness win rates as **TIED effectiveness** proof
- Strands eval pass as substitute for **`tied_verify`** or checklist implement-complete
- Replacing **REQ/ARCH/IMPL** traceability with arena export JSON only
- Mandatory MCHC or AgentCore deploy in methodology **`tied-install.sh`**
- Minting `[REQ-*]` / `[ARCH-*]` / `[IMPL-*]` from this comparison prose
- Pasting MCHC README, evaluator source, or IAM JSON into repository paths
- Treating **`AUTO_APPROVE=true`** as default TIED sponsor policy
- Conflating Bedrock spend with TIED verification-gated status
- Vendor bootstrap exit **0** as **`tied_checklist_gate_validate`** evidence

---

## Proof boundary

- MCHC claims are **AWS-reported**; arena outcomes and judge reliability **`not_measured`** in stdd.
- TIED surfaces cited describe **TIED-existing** behavior at authoring time; composability does not ship MCHC in stdd.
- Wave 3 behavior changes require normal TIED workflows (**add-feature**, **build-plan**, LEAP, tests)—not comparison markdown alone.
- Full README and source are **not** stored in-repo; analysis from off-repo read (receipt in working folder). No MCHC runtime experiments (**`static_only`**).
- **`tied_validate_consistency`** skipped for this pass — **no project YAML changed**.

---

## Related documents

- [Article capture (sibling)](aws-multi-coding-harness-compare.md)
- [External three-wave comparison template](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- [Working plan](../../tied-project/working/DOC-AWS-MULTI-CODING-HARNESS-COMPARE-COMPARISON/PLAN-refine-pass1.md)
- [URL fetch receipt (themes only)](../../tied-project/working/DOC-AWS-MULTI-CODING-HARNESS-COMPARE-COMPARISON/evidence/url-fetch-receipt.md)
- [LangChain harness × TIED (sibling)](langchain-harness-engineering-vs-tied-agent-management.md)
- [Cursor harness × TIED (sibling)](cursor-harness-engineering-vs-tied-agent-management.md)
- [Furmanov harness-profiler × TIED (sibling)](afurmanov-harness-profiler-vs-tied-agent-management.md)
- [Traefik harness/platform × TIED (sibling)](traefik-harness-platform-vs-tied-agent-management.md)
- [Plannotator review × TIED (sibling)](plannotator-review-inbox-vs-tied-agent-management.md)
- [Harness trace observation loop](../../tied-bundle/docs/harness-trace-observation-loop.md)
- [Agent req implementation checklist](../../tied-bundle/docs/agent-req-implementation-checklist.md)