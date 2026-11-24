# Drew Breunig “Prompt Debt” × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map Drew Breunig’s **prompt debt** thesis (prose prompts as non-durable specs; iteration slowdown; illegibility; model lock-in; **measurements** and **prompt search** as mitigations) to TIED as implemented in this repository—with emphasis on **YAML + tests + gates** vs growing **AGENTS.md/skills** prose—not adopting DSPy/GEPA as TIED core or vendor leak anecdotes as proof. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [The Problem is Prompt Debt](https://www.dbreunig.com/2026/06/22/the-problem-is-prompt-debt.html) (Drew Breunig, 2026-06-22 — **Breunig-reported**) |
| **Article capture (sibling)** | [dbreunig-prompt-debt.md](dbreunig-prompt-debt.md) — metadata + TL;DR only; **full text off-repo** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-22** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Record depth** | **`depth_tier: minimal`**, `gate_policy: advisory`, evidence-chain `profile_depth: not_measured` |
| **Executable follow-up** | [REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3](../../tied-project/requirements/REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3.yaml) — compose + playbook + MCM row **22** |
| **Distinct from** | [Farley executable spec × TIED](dave-farley-spec-must-be-executable-vs-tied-agent-management.md) (acceptance/BDD contract); [LangChain harness × TIED](langchain-harness-engineering-vs-tied-agent-management.md) (trace bench); [Google Agent Skills × TIED](google-agent-skills-vs-tied-agent-management.md) (skills as product); [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md) (wiki SDD); [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md) (vendor harness reliability); [LangChain goal × TIED](langchain-goal-engineering-vs-tied-agent-management.md) (review UX / goal scope) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [pseudocode-writing-and-validation.md](../../tied-bundle/docs/pseudocode-writing-and-validation.md), [harness-trace-observation-loop.md](../../tied-bundle/docs/harness-trace-observation-loop.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md) |

---

## Executive summary

Breunig’s **Breunig-reported** argument is that **natural-language prompts** are excellent for **afternoon prototypes** but a poor **specification language** for durable AI systems. **Prompt debt** shows up as (1) regressing iteration as fixes accumulate, (2) teams that cannot read or safely change sprawling prompt templates, and (3) **model lock-in** when instructions are tuned to one frontier snapshot. The essay attributes brittleness to NL imprecision, stochastic models, spurious cross-prompt effects, and **fighting the weights** with repeated rules. Mitigation, in Breunig’s framing, is **behavior defined by measurements** (evals, metrics, typed specs—coding agents should lean on **tests**) and **prompts as search targets** (DSPy, GEPA) rather than hand-polished scrolls.

TIED’s center of gravity is **inspectable delivery intent** for methodology-tracked change: RESOLVE/RECORD vocabulary, CITDP scopes, REQ → ARCH → IMPL with **essence_pseudocode** block contracts, strict TDD and composition order, checklist **pre_implementation** gates, MCP **`tied-project/`** YAML authority, **`tied_verify`** when enrolled, LEAP on divergence, bundled **prompt-type skills**, and sponsor **consequence ladder**. TIED still ships large **AGENTS.md** and skill prose—that is harness-adjacent context—but **implement-complete** and YAML truth are not supposed to rest on prompt wording alone.

**Compose-don’t-replace:** Use prompt-debt literacy to **cap prose growth**, pair skills/AGENTS with **tests and gate receipts**, and treat model swaps as **re-verify** work—not prompt archaeology. Keep **token graph**, **MCP writes**, **checklist gates**, and sponsor costly choices on the TIED platform plane—not Breunig’s vendor prompt examples or DSPy adoption as methodology core.

| Center of gravity | Breunig prompt debt | TIED (stdd) |
| --- | --- | --- |
| Durable contract | Evals, metrics, typed behavior | `[REQ-*]` / `[ARCH-*]` / `[IMPL-*]` + tests |
| Prototype fast lane | Chat/prompt | Plan modes, CITDP, working folders |
| Iteration slowdown | Prompt hotfix regressions | LEAP + tests when code/IMPL diverges |
| Team legibility | Shared metrics vs prose | Tokens, pseudo-code, vocab INDEX |
| Model portability | Re-run eval suite | Test suite + **`tied_validate_consistency`** |
| Prompt craft | Hand tuning → search (DSPy) | Bundled skills; **Defer** optimizer as core |
| Completion signal | Metric pass rates | Gates + **`tied_verify`** |

TIED effectiveness vs Breunig’s cited industry studies or DSPy workflows: **`not_measured`**.

---

## Source summary (Breunig claims only)

From sibling [stub](dbreunig-prompt-debt.md) and [url-fetch receipt](../../tied-project/working/DOC-DBREUNIG-PROMPT-DEBT-COMPARISON/evidence/url-fetch-receipt.md) (**Breunig-reported**; read post at source URL for wording).

- **Prototype trap:** English prompts make fast demos; they are a poor durable spec medium (**Breunig-reported**).
- **Three prompt-debt symptoms:** Slower iteration; team cannot maintain prompts; single-model lock-in (**Breunig-reported**; Datadog GPT-4o traffic **Datadog-reported** via Breunig).
- **Mechanism:** Same intent, different words → different outputs; unrelated prompt sentences shift behavior; repeated instructions fight base model training (**Breunig-reported** clinical voice, NFL team, image-silence examples).
- **Vendor prompt anatomy:** Leaked/system prompts with duplicated sections (Fable copyright, Claude Code tool batches, etc.) illustrate debt (**Breunig-reported**; not stdd-verified).
- **Enterprise model stickiness:** New models break tuned agents; skills tuned for old models degrade (**Breunig-reported** Berkeley/Anthropic cites).
- **Mitigation 1:** Specify with **measurements**—evals, metrics, typed specs; coding-agent best practice shifts bandwidth to **tests** (**Breunig-reported**).
- **Mitigation 2:** **Stop hand-writing** prompts; optimize/search against metrics (DSPy, GEPA named **Breunig-reported**).
- **Outcome claim:** Model swaps become maintenance chores, not fire drills, when behavior is scored (**Breunig-reported**; **`not_measured`** in stdd).

No article body or long vendor prompt excerpts are reproduced in-repo.

---

## Relationship to sibling comparisons

| Sibling | What it owns | This document owns |
| --- | --- | --- |
| [Farley × TIED](dave-farley-spec-must-be-executable-vs-tied-agent-management.md) | **Executable acceptance** for product behavior | **NL system prompt** accretion and **model lock-in**; prompt **search** tools |
| [LangChain harness × TIED](langchain-harness-engineering-vs-tied-agent-management.md) | Trace/middleware bench for agents | Essay-level **prompt as faux spec** diagnosis |
| [Google Agent Skills × TIED](google-agent-skills-vs-tied-agent-management.md) | Skills shipped like product surfaces | Risk when **skills replace** measured contracts |
| [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md) | Wiki `spec.md` + tasks | Markdown/SDD drift without red tests—**cross-link** Farley |
| [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md) | Vendor reliability, Keep Rate themes | Cross-vendor **leaked prompt** pathology narrative |
| [LangChain goal × TIED](langchain-goal-engineering-vs-tied-agent-management.md) | Goal scope + human review UX | **Instruction prose** growth vs sponsor review surfaces |
| [Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md) | Harness/platform egress seam | Not in scope |

Methodology composition matrix **§2 new row**: **Defer** (sponsor).

---

## Harness lessons → TIED agent management

### Prompt debt vs TIED specification stack

| Breunig pattern | TIED surface | Notes |
| --- | --- | --- |
| NL prompt = behavior spec | IMP **essence_pseudocode** + REQ criteria | **Align** — typed design vs chat |
| Hotfix regressions | LEAP + failing tests | **TIED-existing** |
| Illegible mega-prompt | **AGENTS.md** + skills discipline | **Tension** — cap growth |
| Runtime template assembly | Prompt-type skills + Task profiles | **Composable** — segment like Breunig templates |
| Markdown never fails | YAML without tests drifts | **Tension** — **`tied_validate_consistency`** |

### Measurements over prose

| Breunig pattern | TIED surface | Notes |
| --- | --- | --- |
| Evals/metrics as hard edges | Unit/composition tests, gates | **Align** [PROC-TIED_DEV_CYCLE](../../tied-bundle/docs/processes.md) |
| Tests let the model “cook” | RED-first TDD | **Composable** with Farley |
| Typed specifications | PRE/POST on IMP blocks | **TIED-existing** [PROC-IMPL_PSEUDOCODE_TOKENS](../../tied-bundle/docs/implementation-decisions.md) |
| Green chat ≠ correct behavior | **`tied_checklist_gate_validate`**, **`tied_verify`** | **Align** |
| Harness observations only | Kaizen loop; no auto-LEAP | **TIED-existing** [harness-trace-observation-loop.md](../../tied-bundle/docs/harness-trace-observation-loop.md) |

### Model portability

| Breunig pattern | TIED surface | Notes |
| --- | --- | --- |
| Prompt tuned to GPT-4o-class | Client model choice **Defer** | Sponsor costly choice |
| Re-evaluate new model in hours | Re-run tests + consistency | **Composable** |
| Skills degrade on new model | Refresh methodology via **`tied-install --refresh`** | **Composable** — different artifact |
| Vendor deprecation fire drill | Pin model vs upgrade policy **Defer** | Not TIED core |

### Prompt search (DSPy / GEPA)

| Breunig pattern | TIED surface | Notes |
| --- | --- | --- |
| Human hours on phrasing | Skill authoring + vocab RECORD | **Tension** |
| LLM explores prompt space | Agent rewrites skill drafts | **Gap** — no DSPy in core |
| Optimizer holds prompts accountable | **`pseudocode_validate`**, tests | **Composable** different plane |
| Product optimizers as core | **Defer** | Client harness only |

### Coding-agent cultural shift

| Breunig pattern | TIED surface | Notes |
| --- | --- | --- |
| More bandwidth on tests | Tests > Code priority in AGENTS.md | **Align** |
| Assembly → compiler analogy | IMPL pseudo-code before code | **Composable** literacy |
| One-off prompt craft optimal | Question / minimal workflows | **Align** scope split |

---

## Touchpoint 1 — RESOLVE

| Breunig / essay term | TIED preferred term / surface | Disposition |
| --- | --- | --- |
| **Prompt debt** | Prose harness drift without verify loop | **Composable** (vocab literacy) |
| **Fight the weights** | Repeated skill rules without tests | **Tension** |
| **Model agnostic** | Test suite portable across models (client) | **Defer** client runtime |
| **Measurements** | Tests, gates, eval receipts | **Align** |
| **Typed specification** | IMP block PRE/POST; REQ criteria | **Composable** |
| **Prompt search / DSPy** | Client prompt optimization | **Defer** |
| **System prompt** | AGENTS.md, rules, skills | **Tension** — dual authority |
| **Eval suite** | **`tied_verify`** + test GREEN | **Composable** |
| **Prototype prompt** | Plan/non-tied workflows | **Align** scope boundary |

### Disposition key

| Disposition | Meaning |
| --- | --- |
| **Align** | TIED already encodes similar epistemic order. |
| **Composable** | Combine literacy without equivalence. |
| **Tension** | Partial overlap; state proof boundary. |
| **Gap** | Breunig emphasis outside TIED authoritative core. |
| **Defer** | Product/client adoption without REQ. |

---

## Primary capability matrix

| Concern | Breunig COG | TIED COG | Disposition | Rationale |
| --- | --- | --- | --- | --- |
| Durable behavior spec | Metrics/evals | REQ/ARCH/IMPL + pseudo-code | **Composable** | Both reject prose-only |
| Fast prototype | NL prompt | CITDP / non-tied-plan | **Align** lane split |
| Iteration velocity | Prompt shrinks over time | TDD + LEAP | **Tension** | TIED needs discipline |
| Team readability | Shared measurements | Token graph + vocab | **Align** |
| Regression from prompt edit | Cross-section interference | Test failure on change | **Composable** |
| Model lock-in | Prompt hotfixes | Client model policy | **Defer** + test re-run |
| Hand-tuned instructions | Mega system prompts | AGENTS + skills | **Tension** |
| Automated prompt optimization | DSPy/GEPA | None in core | **Defer** |
| Coding agent proof | Test bandwidth | **PROC-TIED_DEV_CYCLE** | **Align** |
| Product AI features | Frozen prompt debt | Methodology REQ track | **Gap** for product repos |
| Vendor leak examples | Illustrative pathology | Harness compose only | **not_measured** |
| Formal/typed edges | Typed spec mention | PRE/POST pseudo-code | **Composable** |
| Implement complete | Metric green | Gate receipts | **Align** boundary |
| Outreach policy | Blog essay | Stub + analysis | **TIED-existing** |

---

## Authority boundary

```mermaid
flowchart TB
  subgraph breunigPlane [Breunig prompt-debt plane Breunig-reported]
    proto[NL prototype prompt]
    debt[Accruing system instructions]
    metrics[Evals metrics typed spec]
    search[Prompt search DSPy GEPA]
    modelSwap[Model swap via re-score]
  end
  subgraph harnessAdj [TIED harness adjacent]
    agentsmd[AGENTS.md rules skills]
    promptTypes[Bundled prompt-type skills]
    clientEval[Client eval harness Defer]
  end
  subgraph tiedCore [TIED platform adjacent core]
    yamlMcp[REQ ARCH IMPL YAML MCP]
    pseudo[essence_pseudocode PRE POST]
    gates[tied_checklist_gate_validate tied_verify]
    tests[RED TDD composition tests]
    sponsor[sponsor consequence ladder]
  end
  operator[Sponsor operator agent]
  operator --> proto
  proto --> debt
  debt --> metrics
  metrics --> modelSwap
  search -.->|Defer product| debt
  operator --> yamlMcp
  yamlMcp --> pseudo
  pseudo --> tests
  tests --> gates
  gates --> sponsor
  agentsmd -.->|context not truth| operator
  promptTypes -.->|procedure not proof| operator
  clientEval -.->|optional| metrics
```

**Client eval optimizers** and **vendor system prompts** sit harness-adjacent. TIED **implement-complete** and project YAML truth remain on MCP, checklist gates, tests, and sponsor ladder—not blog pathology stories alone.

---

## Anti-patterns (Breunig lessons → TIED risk)

| Anti-pattern | Symptom | TIED-oriented remedy |
| --- | --- | --- |
| AGENTS.md = specification | Prompt debt in-repo | Pair with REQ/tests; periodic trim |
| Skill rule repeats without tests | “Fight the weights” in skills | One test per enforced behavior |
| Green agent chat = done | Silent drift | Gates + **`tied_validate_consistency`** |
| Growing `.cursorrules` hotfixes | Iteration slowdown | Scoped REQ + LEAP |
| Model swap without re-verify | Lock-in deferred | Re-run tests; sponsor choice |
| DSPy outcomes = TIED proof | **Breunig-reported** tools | **`not_measured`** |
| Paste vendor article/prompts | Policy violation | Stub + url receipt only |
| Comparison mints REQ | Tokens in markdown | **`add-feature`** only |
| Observations auto-change YAML | Harness overreach | [harness-trace-observation-loop.md](../../tied-bundle/docs/harness-trace-observation-loop.md) |
| Duplicate Farley executable-spec matrix | Sibling overlap | Cross-link [Farley × TIED](dave-farley-spec-must-be-executable-vs-tied-agent-management.md) |

---

## Compose-don’t-replace table

| Tune with Breunig literacy | Keep TIED authority |
| --- | --- |
| Ask “what fails when the prompt is wrong?” | Tests + gate receipts |
| Cap prose growth in bootstrap docs | Token graph + IMPL pseudo-code |
| Re-score on model change (client) | **`tied_verify`** when enrolled |
| Treat one-off prompts as prototype lane | CITDP / methodology track for durable work |
| Name prompt-debt in harness reviews | Kaizen observations; no auto-LEAP |
| Read Breunig for product AI teams | Wave 1–2 proof boundary for methodology |
| Adopt DSPy in client repos | **Defer** — not TIED MCP core |

---

## Bounded operator recommendations (Recommendation-only)

1. **Dual contract** — For TIED-tracked work, treat **skills/AGENTS** as *procedure* and **REQ + tests** as *specification*; when they diverge, LEAP the stack—not the prompt alone.
2. **RED before prompt expansion** — If behavior must stick, add or extend a **failing test** (or gate receipt) before adding a fourth duplicate rule in a skill.
3. **Model upgrade checklist (client)** — On client model changes, re-run project tests and **`tied_validate_consistency`**; document outcomes in working evidence—not prompt diffs alone.
4. **Label essay cites** — Leaked prompts, Datadog traffic, and academic cites are **Breunig-reported**; effectiveness **`not_measured`** in stdd.
5. **Cross-link executable spec** — Product acceptance emphasis: [Farley × TIED](dave-farley-spec-must-be-executable-vs-tied-agent-management.md); prompt accretion emphasis: this doc.
6. **Pseudo-code validation** — Run `[PROC-PSEUDOCODE_VALIDATION](../../tied-bundle/docs/pseudocode-writing-and-validation.md)` before codegen to keep IMP blocks from becoming unexecutable prose.
7. **Skill size audit** — Periodically review bundled skills for repeated ALL-CAPS rules; fold durable rules into tests or YAML criteria where methodology work demands proof.

---

## Phased recommendations (doc-first)

| Phase | Action | Status |
| --- | --- | --- |
| **0** | Wave 1 stub + this analysis + git allowlist + working DOC | **Done** (2026-11-22) |
| **1** | Bundle doc: prompt-debt literacy × AGENTS/skills vs tests | **Implemented** — [breunig-prompt-debt-compose.md](../../tied-bundle/docs/breunig-prompt-debt-compose.md) |
| **2** | Client playbook: eval harness beside TIED gates | **Implemented** — [prompt-debt-client-eval-playbook.md](../../tied-bundle/docs/prompt-debt-client-eval-playbook.md) |
| **3** | Methodology composition matrix §2 row | **Implemented** — row **22**; [REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3](../../tied-project/requirements/REQ-TIED_BREUNIG_PROMPT_DEBT_WAVE3.yaml) |
| **4** | DSPy/GEPA integration as TIED MCP | **OutOfScope** |

---

## Explicit non-adoptions

- DSPy, GEPA, or generic prompt optimizers as **TIED core** or stdd CI gate
- Vendor **leaked system prompt** excerpts as in-repo evidence
- Breunig-cited **Datadog**/academic stats as **TIED methodology effectiveness** proof
- Replacing `[REQ-*]` / `[ARCH-*]` / `[IMPL-*]` with optimized prompt files
- Minting `[REQ-*]` / `[ARCH-*]` / `[IMPL-*]` from this comparison prose
- **`tied_checklist_gate_validate`** outcomes inferred from eval pass rates alone
- Pasting article HTML or long quoted prompts into repository paths
- Automatic LEAP from harness “prompt feels brittle” observations without confirmed finding

---

## Proof boundary

- Essay claims are **Breunig-reported**; third-party stats **Datadog-reported** or study-cited via Breunig; not independently verified in stdd.
- TIED surfaces cited describe **TIED-existing** behavior at authoring time.
- Wave 3 behavior requires **`add-feature`** / **`build-plan`** with tests—not comparison markdown alone.
- Full post is **not** stored in-repo; analysis from off-repo read + themes receipt.
- DSPy/GEPA and model-swap hour estimates **`not_measured`** unless sponsor scopes evaluation.
- This document introduces **no new** REQ/ARCH/IMPL records **in its body**.

---

## Related documents

- [Article stub (sibling)](dbreunig-prompt-debt.md)
- [Farley executable spec × TIED (sibling)](dave-farley-spec-must-be-executable-vs-tied-agent-management.md)
- [LangChain harness × TIED (sibling)](langchain-harness-engineering-vs-tied-agent-management.md)
- [Google Agent Skills × TIED (sibling)](google-agent-skills-vs-tied-agent-management.md)
- [Persante SDD × TIED (sibling)](persante-sdd-skills-vs-tied-agent-management.md)
- [Cursor harness × TIED (sibling)](cursor-harness-engineering-vs-tied-agent-management.md)
- [LangChain goal engineering × TIED (sibling)](langchain-goal-engineering-vs-tied-agent-management.md)
- [Harness trace observation loop](../../tied-bundle/docs/harness-trace-observation-loop.md)
- [External three-wave comparison template](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- [Working DOC plan](../../tied-project/working/DOC-DBREUNIG-PROMPT-DEBT-COMPARISON/PLAN-refine-pass1.md)