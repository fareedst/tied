# Adam Tornhill “AI-First Workflows: Code as a Strategic Weapon” × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map Adam Tornhill’s **AI-first practitioner loop** (code as precision medium for agents; E2E tests as design/spec; inspectable domain tests; commit-before-implement guard; system-outcome iteration; code-health research framing) to TIED as implemented in this repository—with emphasis on **layered TDD**, **token traceability**, and **checklist gates**—not adopting Tornhill’s personal coverage metrics, CodeScene product claims, or Substack anecdotes as TIED proof. |
| **Audience** | Sponsors, harness authors, ATDD/E2E practitioners, prompt-type operators, methodology owners |
| **Source URL** | [AI-First Workflows: Code as a Strategic Weapon](https://adamtornhill.substack.com/p/ai-first-workflows-code-as-a-strategic) (Adam Tornhill, 2026-11-11 — **Tornhill-reported**) |
| **Article capture (sibling)** | [adamtornhill-ai-first-workflows-strategic-weapon.md](adamtornhill-ai-first-workflows-strategic-weapon.md) — metadata + TL;DR only; **full text off-repo** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-18** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Executable follow-up** | Wave 3 Phase 1 **Implemented** — [REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3](../../tied-project/requirements/REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3.yaml); [compose guide §Inspectable boundary](../../tied-bundle/docs/farley-executable-spec-compose.md#inspectable-boundary-tests-tornhill-literacy) |
| **Distinct from** | [Dave Farley executable spec × TIED](dave-farley-spec-must-be-executable-vs-tied-agent-management.md); [AI-SDLC factory × TIED](ai-sdlc-atdd-software-factory-vs-tied.md); [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md); [afurmanov harness profiler × TIED](afurmanov-harness-profiler-vs-tied-agent-management.md); [Software engineering degree × TIED](software-engineering-degree-vs-tied.md) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [processes.md](../../tied-bundle/docs/processes.md) ([PROC-TIED_DEV_CYCLE](../../tied-bundle/docs/processes.md)), [pseudocode-writing-and-validation.md](../../tied-bundle/docs/pseudocode-writing-and-validation.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [quality-assurance.md](../../tied-project/vocab/quality-assurance.md), [harness-platform-taxonomy.md](../../tied-project/vocab/harness-platform-taxonomy.md) |

---

## Executive summary

Tornhill’s **Tornhill-reported** thesis is that agentic development makes **code at human/machine boundaries** more important, not less: natural language plans and SDD-as-artifact narratives under-specify behavior, while **compact executable tests** (especially inspectable E2E) communicate intent to agents, survive iteration, and supply evidence non-coding roles cannot easily author. His described loop starts in prose (purpose and constraints), moves to **E2E tests the human drives as design**, **commits** that suite before agents implement, then delegates implementation—guarding against agents that weaken assertions or delete failures. He pairs this with **code health / AI-friendliness** research framing and personal discipline claims (full coverage, multi-review automation) as speed enablers.

TIED’s center of gravity is **methodology delivery under semantic tokens**: RESOLVE/RECORD vocabulary, CITDP-scoped changes, REQ → ARCH → IMPL with **essence_pseudocode**, **strict unit-first then composition** TDD, E2E only when UI/harness invocation is unavoidable, checklist gates, MCP **`tied-project/`** YAML authority, **`tied_verify`** when enrolled, LEAP on stack drift, and sponsor **consequence ladder**. TIED’s “executable spec” layer is primarily **YAML + IMP pseudo-code + tests + gates**, not a personal E2E-first product loop.

**Compose-don’t-replace:** Borrow **inspectable boundary tests**, **commit-protected verification**, and **code-as-precision-medium** literacy (aligned with Farley sibling on executable intent). Keep **token graph truth**, **unit/composition ordering**, **pseudo-code validation**, **MCP writes**, and implement-complete proof on the TIED/checklist plane—not Substack metrics, CodeScene outcomes, or “rarely read production code” as waiver of LEAP or gates.

| Center of gravity | Tornhill advocacy | TIED (stdd) |
| --- | --- | --- |
| Primary contract | E2E tests + inspectable domain DSL | `[REQ-*]` / `[ARCH-*]` / `[IMPL-*]` + pseudo-code + layered tests |
| Plan medium | NL motivation + E2E scenarios | CITDP + IMP **essence_pseudocode** + failing tests |
| Test order | E2E-first personal loop | Unit → composition → E2E when justified [PROC-TIED_DEV_CYCLE] |
| Protect intent | Git commit tests before agent | Sponsor agency + checklist; factory patterns **Composable** via [AI-SDLC](ai-sdlc-atdd-software-factory-vs-tied.md) |
| Traceability | Test suite as living plan | Token comments + **`tied_validate_consistency`** |
| Agent role | Implements after frozen E2E plan | Implements under documented stack; **`add-feature`** for behavior |
| Code health × AI | Research paper + metrics narrative | [quality-assurance](../../tied-project/vocab/quality-assurance.md) proof boundaries |
| Effectiveness | Personal metrics **Tornhill-reported** | **`not_measured`** unless evaluation cohort |

---

## Source summary (Tornhill claims only)

From sibling [stub](adamtornhill-ai-first-workflows-strategic-weapon.md) and [url-fetch receipt](../../tied-project/working/DOC-TORNHILL-AI-FIRST-WORKFLOWS-COMPARISON/evidence/url-fetch-receipt.md) (**Tornhill-reported**; read post at source URL for wording).

- **SICP inversion:** Code increasingly “for machines,” but human inspectability at boundaries remains essential (**Tornhill-reported**).
- **Research hook:** Prior work on AI outcomes vs **code quality / code health** metrics (**Tornhill-reported**; paper details **`not_measured`** in stdd).
- **NL wrong layer:** Prompts/specs alone insufficient; SDD-as-relic narrative dangerous (**Tornhill-reported**).
- **Farley cite:** SDD “diagnosis right, medium wrong” (**Farley-reported** via Tornhill).
- **Four-step E2E loop:** Main scenarios → inspectable DSL/assertions → expand edge cases with agent → API design via test surface (**Tornhill-reported**).
- **Commit guard:** Snapshot tests before implementation to block agent tampering (**Tornhill-reported**).
- **Refactor affordance:** Agents cheapen large test-suite restructuring (**Tornhill-reported**).
- **Outcome-level delivery:** System slices (REST, MCP, reports) without bottom-up plumbing focus (**Tornhill-reported**).
- **Discipline claims:** 100% coverage, E2E per feature, raised quality bar, multiple automated reviews (**Tornhill-reported** personal practice).
- **PM gap:** Gates prove presence, not completeness of intent (**Tornhill-reported**).
- **Strategic weapon:** Readable code at boundaries enables predictable agentic implementation (**Tornhill-reported**).

No Substack article body or long test-code fences are reproduced in-repo.

---

## Relationship to sibling comparisons

| Sibling | What it owns | This document owns |
| --- | --- | --- |
| [Farley executable spec × TIED](dave-farley-spec-must-be-executable-vs-tied-agent-management.md) | Four-layer ATDD, markdown Spec Kit critique, Farley operator rules | **Tornhill practitioner loop**, E2E-as-design, inspectable DSL, code-health framing, system-outcome iteration |
| [AI-SDLC factory × TIED](ai-sdlc-atdd-software-factory-vs-tied.md) | Protected `spec/`, Gherkin factory, `run-all.js` | **Individual** workflow essay; no factory filesystem |
| [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md) | Wiki `spec.md`, tasks.json | **Executable E2E** emphasis vs markdown SDD folders |
| [Software engineering degree × TIED](software-engineering-degree-vs-tied.md) | Graduate competency grid | **Coder vs PM** completeness argument in agent pipelines |
| [afurmanov harness profiler × TIED](afurmanov-harness-profiler-vs-tied-agent-management.md) | Harness trace benchmarking | Product **code review MCP** example in post — not harness matrix |

Methodology composition matrix **§2 new row**: **Defer** (sponsor).

---

## Harness lessons → TIED agent management

### Code as precision medium (not throwaway artifact)

| Tornhill pattern | TIED surface | Notes |
| --- | --- | --- |
| Code instructs agents precisely | IMP **essence_pseudocode** + tests | **Align** — different artifact, same precision need |
| Compact behavior descriptions | Layer B contracts in pseudo-code | **Composable** |
| “Code solved” leadership myth | Documentation-first + LEAP | **Tension** |

### E2E as plan vs TIED test pyramid

| Tornhill pattern | TIED surface | Notes |
| --- | --- | --- |
| E2E-first personal loop | Unit-first [PROC-TIED_DEV_CYCLE](../../tied-bundle/docs/processes.md) | **Tension** — justify E2E per REQ |
| Tests drive API design | Composition tests before wiring | **Composable** |
| System-outcome iteration | Module validation before integration [REQ-MODULE_VALIDATION] | **Tension** — scoped integration |

### Inspectable tests at boundaries

| Tornhill pattern | TIED surface | Notes |
| --- | --- | --- |
| Domain expert reads tests only | Token-named tests + REQ comments | **Align** |
| Custom assertions / DSL | Test naming + glossary **RESOLVE** | **Composable** |
| Agent-generated “slop” tests | Human-owned RED acceptance | **Align** with Farley sibling |

### Protect verification artifacts

| Tornhill pattern | TIED surface | Notes |
| --- | --- | --- |
| Commit tests before agent | Sponsor costly choice; protected suites | **Align** |
| Agent weakens assertions | Adversarial inquiry when enrolled | **Defer** product |
| Green without reading impl | LEAP when code/tests diverge | **TIED-existing** |

### Code health × AI outcomes

| Tornhill pattern | TIED surface | Notes |
| --- | --- | --- |
| Metrics correlate AI + quality | [quality-assurance](../../tied-project/vocab/quality-assurance.md) evidence tiers | **Defer** — research **`not_measured`** |
| Code review MCP example | MCP dual-seam discipline | **Composable** reference only |

---

## Touchpoint 1 — RESOLVE

| Term (proposed use) | Disposition | Notes |
| --- | --- | --- |
| AI-first workflow | **Composable** | Harness-adjacent; not TIED prompt-type |
| Inspectable test | **Composable** | Aligns with Farley literacy doc |
| Code as strategic weapon | **Defer** | Marketing phrase; use proof boundary |
| Code health / AI-friendliness | **Defer** | Vendor research plane |
| E2E-as-spec | **Tension** | Map to REQ criteria + layered TDD |

**Claim labeling:** **Tornhill-reported**, **Farley-reported** (via cite), **TIED-existing**, **Recommendation-only**, **Defer**, **`not_measured`**.

---

## Primary capability matrix

| Concern | TIED COG | Disposition | Rationale |
| --- | --- | --- | --- |
| Executable behavioral intent | Pseudo-code + tests | **Align** | Shared with Farley sibling |
| E2E-first ordering | Unit → composition → E2E | **Tension** | TIED dev cycle precedence |
| Inspectable domain tests | REQ-linked test names | **Composable** | Client product repos |
| Commit-protected tests | Sponsor + git policy | **Composable** | Not TIED core gate |
| Agent test tampering | Checklist + human ownership | **Align** | Both stress risk |
| NL plan before code | CITDP + PLAN artifacts | **Align** |
| Token traceability | REQ/ARCH/IMPL stack | **Gap** in essay | **TIED-existing** |
| Pseudo-code validation | [PROC-PSEUDOCODE_VALIDATION](../../tied-bundle/docs/pseudocode-writing-and-validation.md) | **TIED-existing** |
| 100% coverage bar | Project policy optional | **Defer** | **Tornhill-reported** personal |
| Multi automated review | Harness/platform | **Defer** | Not **`tied_verify`** |
| Code health metrics | CodeScene research | **Defer** | **`not_measured`** |
| PM without code skills | Sponsor branch | **Tension** | Agency boundary |
| System-level agent scope | Harness outcomes | **Composable** | Platform limits vary |
| Markdown SDD only | Persante sibling | **Tension** | Both reject NL-only |
| Methodology gates | `tied_checklist_gate_validate` | **TIED-existing** |
| Comparison outreach | `@external-service-comparison` | **Composable** |

---

## Authority boundary

```mermaid
flowchart TB
  subgraph external [Tornhill-reported loop]
    nl[NL purpose constraints]
    e2e[E2E inspectable tests]
    commit[Commit test guard]
    agent[Agent implementation]
  end
  subgraph harness [Harness-adjacent]
    dsl[Domain test DSL]
    review[Automated code review]
    cov[Coverage bars]
  end
  subgraph tied [TIED core]
    vocab[RESOLVE RECORD vocab]
    citdp[CITDP scope]
    yamlMcp[TIED YAML MCP]
    pseudo[IMP essence_pseudocode]
    tests[Layered TDD tests]
    gates[Checklist gates tied_verify]
    sponsor[Sponsor consequence ladder]
  end
  nl --> e2e
  e2e --> commit
  commit --> agent
  agent -.-> harness
  citdp --> pseudo
  pseudo --> tests
  yamlMcp --> pseudo
  tests --> gates
  gates --> sponsor
  e2e -.->|client repos| tests
```

Client **E2E suites** and **Tornhill-reported** personal metrics sit **harness-adjacent**. TIED **implement-complete** and project YAML truth remain on MCP, checklist gates, tests, and sponsor ladder—not Substack advocacy alone.

---

## Anti-patterns

| Anti-pattern | Symptom | TIED-oriented remedy |
| --- | --- | --- |
| E2E-only, no unit/composition | Slow feedback, brittle suites | [PROC-TIED_DEV_CYCLE](../../tied-bundle/docs/processes.md) |
| Agent owns acceptance tests | Confirms accidental behavior | Human RED + protected tests |
| Skip reading code entirely | Missed LEAP drift | LEAP when tests/code diverge |
| Coverage % = intent complete | Missing scenarios | REQ criteria + adversarial inquiry when enrolled |
| Paste Substack article in repo | Policy violation | Stub + url receipt only |
| CodeScene metrics = TIED proof | Vendor research | **`not_measured`** |
| Comparison mints REQ | Tokens in markdown | **`add-feature`** only |
| Duplicate Farley ATDD essay | Repeated four-layer narrative | **Cross-link** Farley sibling |
| AI-SDLC factory duplicated | GUARD matrix repeat | **Cross-link** AI-SDLC |

---

## Compose-don’t-replace table

| Tune with Tornhill literacy | Keep TIED authority |
| --- | --- |
| Ask whether domain expert can read tests alone | Token-linked test names |
| Commit verification before agent edits | Sponsor **agency boundary** |
| Use code for observable behavior at boundaries | IMP **essence_pseudocode** for methodology |
| Cheap test refactors with agents | Still validate pseudo-code grammar |
| System-outcome scoping in harness | Module validation before bind |
| Code health research for client repos | Not methodology effectiveness proof |
| Cite Tornhill for delivery teams | Wave 1–2 proof boundary for stdd |

---

## Bounded operator recommendations (Recommendation-only)

1. **Pair with Farley sibling** — [dave-farley-spec-must-be-executable-vs-tied-agent-management.md](dave-farley-spec-must-be-executable-vs-tied-agent-management.md) + [farley-executable-spec-compose.md](../../tied-bundle/docs/farley-executable-spec-compose.md) for executable-intent literacy; Tornhill adds **E2E-as-design** and **inspectable DSL** emphasis.
2. **Reconcile test order** — Product teams may use Tornhill-style E2E planning; TIED methodology work still follows unit-first ordering unless REQ documents an exception.
3. **Label personal metrics** — 100% coverage and multi-review claims are **Tornhill-reported**; TIED effectiveness **`not_measured`** unless enrolled.
4. **Protect tests in client repos** — Git commit or branch policy before large agent runs mirrors Tornhill guard; map scenarios to `[REQ-*]` in tables, not token substitution.
5. **Pseudo-code as methodology “code boundary”** — Run `[PROC-PSEUDOCODE_VALIDATION](../../tied-bundle/docs/pseudocode-writing-and-validation.md)` before codegen on IMP changes.
6. **PM / sponsor path** — Non-coding sponsors rely on **instrument branch** evidence (tests, gates, receipts), not prose **IMPORTANT** sections ([sponsor-agent-relationship](../../tied-project/vocab/sponsor-agent-relationship.md)).
7. **Factory pattern** — When sponsors want filesystem-protected specs, point to [AI-SDLC factory](ai-sdlc-atdd-software-factory-vs-tied.md), not this essay alone.

---

## Phased recommendations (doc-first)

| Phase | Action | Status |
| --- | --- | --- |
| **0** | Wave 1 stub + this analysis + git allowlist | **Done** (2026-11-18) |
| **1** | Extend [farley-executable-spec-compose.md](../../tied-bundle/docs/farley-executable-spec-compose.md) with Tornhill cross-link (inspectable E2E boundary) | **Implemented** ([REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3](../../tied-project/requirements/REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3.yaml)) |
| **2** | Client playbook: E2E plan + TIED tokens | **Defer** |
| **3** | Methodology composition matrix §2 row | **Defer** |
| **4** | Adopt Tornhill coverage/review bars as `tied_verify` defaults | **OutOfScope** |

---

## Explicit non-adoptions

- Tornhill **Tornhill-reported** personal coverage and review bars as mandatory **TIED core** or stdd CI gates
- CodeScene / code-health product metrics as **`tied_verify`** or checklist substitutes
- E2E-first ordering as replacement for **[PROC-TIED_DEV_CYCLE](../../tied-bundle/docs/processes.md)** unit-first rule without scoped REQ
- “Rarely read implementation” as waiver of LEAP or sponsor review on costly choices
- Minting `[REQ-*]` / `[ARCH-*]` / `[IMPL-*]` from this comparison prose
- Pasting Substack article body into repository paths
- Duplicating Farley four-layer or AI-SDLC factory narratives (see siblings)

---

## Proof boundary

- Essay claims are **Tornhill-reported**; research outcomes **`not_measured`** in stdd unless sponsor scopes evaluation.
- Tornhill surfaces cited describe **TIED-existing** behavior at authoring time where noted.
- Wave 3 behavior requires **`add-feature`** / **`build-plan`** with tests—not comparison markdown alone.
- Full post is **not** stored in-repo; analysis from off-repo read + themes receipt.
- This document introduces **no new** REQ/ARCH/IMPL records **in its body**.

---

## Related documents

- [Article stub (sibling)](adamtornhill-ai-first-workflows-strategic-weapon.md)
- [Dave Farley executable spec × TIED (sibling)](dave-farley-spec-must-be-executable-vs-tied-agent-management.md)
- [AI-SDLC ATDD Software Factory × TIED (sibling)](ai-sdlc-atdd-software-factory-vs-tied.md)
- [Persante SDD × TIED (sibling)](persante-sdd-skills-vs-tied-agent-management.md)
- [Software engineering degree × TIED (sibling)](software-engineering-degree-vs-tied.md)
- [Farley executable spec compose (bundle)](../../tied-bundle/docs/farley-executable-spec-compose.md)
- [Pseudocode writing and validation](../../tied-bundle/docs/pseudocode-writing-and-validation.md)
- [External three-wave comparison template](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- [Working DOC plan](../../tied-project/working/DOC-TORNHILL-AI-FIRST-WORKFLOWS-COMPARISON/PLAN-refine-pass1.md)

---

## Wave 3 handoff listing

| Initiative | Change class | Promotion path | Status |
| --- | --- | --- | --- |
| Inspectable E2E boundary literacy | doc-only | Patch [farley-executable-spec-compose.md](../../tied-bundle/docs/farley-executable-spec-compose.md) with Tornhill cross-link | **Implemented** ([REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3](../../tied-project/requirements/REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3.yaml)) |
| Protected test commit policy in methodology gates | REQ-behavior | **`add-feature`** | **Defer** |
| Composition matrix row | outreach | Sponsor review | **Defer** |