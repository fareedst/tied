# Bend (proof-blocking language) × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map **Bend**’s **law files**, **proof checker as type checker**, **pre-commit proof gate**, **parallel native runtime**, and **AGENTS.md operator hook** to TIED as implemented in this repository—with emphasis on **what TIED proves empirically** (tests, gates, YAML consistency) vs **what Bend claims to prove mathematically**—not adopting Bend as methodology core or treating Bend marketing as TIED effectiveness proof. |
| **Audience** | Sponsors, harness authors, formal-methods-curious operators, prompt-type operators, methodology owners |
| **Source URL** | [bend-lang.com](https://bend-lang.com/) (**Bend-reported** for product claims) |
| **Article capture (sibling)** | [bend-lang-proof-laws-language.md](bend-lang-proof-laws-language.md) — metadata + TL;DR only; **full site off-repo** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-18** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Executable follow-up** | Wave 3 Phase 1 **Implemented** — [REQ-TIED_BEND_PROOF_LAWS_WAVE3](../../tied-project/requirements/REQ-TIED_BEND_PROOF_LAWS_WAVE3.yaml); compose [tests vs checker-backed claims](../../tied-bundle/docs/tests-vs-checker-backed-claims.md#law-files-and-productized-proof-gates-bend-literacy) |
| **Distinct from** | [Anthropic FV × TIED](anthropic-llm-formal-verification-vs-tied-agent-management.md); [Farley executable spec × TIED](dave-farley-spec-must-be-executable-vs-tied-agent-management.md); [Tornhill AI-first × TIED](adamtornhill-ai-first-workflows-strategic-weapon-vs-tied-agent-management.md); [Hide This × TIED](hide-this-content-addressed-trust-graph-vs-tied-agent-management.md); [AI-SDLC factory × TIED](ai-sdlc-atdd-software-factory-vs-tied.md); [Open Ontologies × TIED](open-ontologies-repository-vs-tied-agent-management.md) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [pseudocode-writing-and-validation.md](../../tied-bundle/docs/pseudocode-writing-and-validation.md), [implementation-decisions.md](../../tied-bundle/docs/implementation-decisions.md) (PRE/POST/EFFECTS), [quality-assurance.md](../../tied-project/vocab/quality-assurance.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md) |

---

## Executive summary

**Bend-reported** positioning treats natural language and markdown SDD as insufficient for post-AGI software: humans specify **laws** (`LAWS.bend`), agents implement code and **proofs** (`PROOF.bend`), and a **fast** dependent-type checker blocks merges that break declared laws—contrasted in demos with agents that ship behavior-violating changes when laws are absent. The same narrative bundles **native performance**, **implicit parallelism** (CPU/GPU without manual threading), and an **`AGENTS.md` recipe** (`bend guide`, laws, `bend PROOF.bend` before commit, parallelize).

TIED’s center of gravity is **methodology traceability for agent-driven change** in implementation repos: RESOLVE/RECORD vocabulary, CITDP, `[REQ-*]` → `[ARCH-*]` → `[IMPL-*]` with **essence_pseudocode** (PRE/POST/EFFECTS), checklist gates, MCP-first **`tied-project/`** YAML, **`pseudocode_validate`**, optional **`tied_verify`**, **`tied_validate_consistency`**, LEAP, sponsor **consequence ladder**, and empirical TDD—not a shipped theorem prover for product code.

**Compose-don’t-replace:** Borrow **short law discipline**, **checker-before-commit literacy**, and **honesty about proof class** (theorem vs test) as harness-adjacent guidance. Keep **semantic token authority**, **checklist gate receipts**, **MCP base path**, and implement-complete proof on the TIED/checklist plane. Do not treat `bend PROOF.bend` pass as **`tied_checklist_gate_validate`** or **`tied_verify`** substitute.

| Center of gravity | Bend (**Bend-reported**) | TIED (stdd) |
| --- | --- | --- |
| Primary contract | `LAWS.bend` + dependent types | REQ/ARCH/IMPL + pseudo-code + tests |
| Agent block mechanism | Proof checker rejects violating build | RED tests, sponsor scope, checklist gates |
| Pre-commit gate | `bend PROOF.bend` | lint, tests, YAML validation, verify when enrolled |
| Spec medium | Law files in Bend syntax | YAML detail + IMP **essence_pseudocode** |
| Parallelism | Language/runtime (BendRT) | Ordinary client code; not TIED core |
| AGENTS.md hook | Vendor stanza for Bend toolchain | Canonical **AGENTS.md** methodology loader |
| Proof speed | Sub-second checker (**Bend-reported**) | Pseudo-code + consistency checks in edit loop |
| Effectiveness | Demo + charts on site | **`not_measured`** unless evaluation cohort |

---

## Source summary (Bend claims only)

From sibling [stub](bend-lang-proof-laws-language.md) and [url-fetch receipt](../../tied-project/working/DOC-BEND-LANG-PROOF-LAWS-COMPARISON/evidence/url-fetch-receipt.md) (**Bend-reported**; read site for wording).

- **Intent precision:** Laws beat NL for telling AIs what must hold (**Bend-reported**).
- **Trust without reading code:** Proofs verify implementation against laws (**Bend-reported**).
- **Performance:** Native speed near C on one core; multi-core/GPU speedups via implicit parallel split/join (**Bend-reported** charts).
- **Checker latency:** Proof/type check ~second vs minutes in Lean/Rocq lineages (**Bend-reported**).
- **LAWS.bend:** Example game law — no winning move sequence; breaking laws blocks merge narrative (**Bend-reported**).
- **PROOF.bend:** Agent-authored proofs; pre-commit command (**Bend-reported**).
- **AGENTS.md:** Four-bullet operator recipe on landing page (**target-repo-observed**).
- **Papers:** BendTT, BendRT cited (**Bend-reported**).
- **Maturity:** Young; Linux/macOS backend; issue reporting encouraged (**Bend-reported**).

No landing-page body, benchmark images, or law/proof source dumps are reproduced in-repo.

---

## Relationship to sibling comparisons

| Sibling | What it owns | This document owns |
| --- | --- | --- |
| [Anthropic FV × TIED](anthropic-llm-formal-verification-vs-tied-agent-management.md) | Rocq/Verus research proofs on binaries/interpreters | **Productized** law files + fast checker + AGENTS.md hook |
| [Farley × TIED](dave-farley-spec-must-be-executable-vs-tied-agent-management.md) | Executable **tests** as living spec | **Theorem checker** as merge blocker |
| [Tornhill × TIED](adamtornhill-ai-first-workflows-strategic-weapon-vs-tied-agent-management.md) | E2E-first practitioner loop | **Mathematical laws** vs inspectable tests |
| [Hide This × TIED](hide-this-content-addressed-trust-graph-vs-tied-agent-management.md) | Federated supply-chain graph | **In-repo** law/proof artifacts on generated application code |
| [AI-SDLC × TIED](ai-sdlc-atdd-software-factory-vs-tied.md) | Factory-protected spec/test trees | Bend as **implementation language**, not Gherkin factory |
| [Open Ontologies × TIED](open-ontologies-repository-vs-tied-agent-management.md) | OWL/SHACL shapes | Dependent-type **laws**, not graph validation |

Methodology composition matrix **§2 new row**: **Defer** (sponsor).

---

## Harness lessons → TIED agent management

### Laws as durable agent constraints

| Bend pattern | TIED surface | Notes |
| --- | --- | --- |
| `LAWS.bend` invariants | IMPL PRE/POST/EFFECTS + REQ criteria | **Composable** — different syntax, same intent class |
| “Make no mistakes” type-checked | Token comments in **essence_pseudocode** | **Align** literacy |
| Law demo (no victory) | Acceptance tests on behavior | **Tension** — empirical vs theorem |
| NL + markdown SDD critique | Documentation-first TIED flow | **Align** with Farley/Tornhill siblings |

### Proof checker vs test pyramid

| Bend pattern | TIED surface | Notes |
| --- | --- | --- |
| Checker blocks violating impl | Failing unit/composition tests | **Tension** — proof ⊆ spec? |
| `bend PROOF.bend` pre-commit | Client CI; not TIED core | **Defer** client hook |
| Sub-second check loop | `pseudocode_validate` in checklist | **Composable** operator timing |
| Lean/Rocq minutes → Bend seconds | Anthropic hours per proof — **Anthropic-reported** | **Gap** for heavy FV |

### AGENTS.md as shared harness contract

| Bend pattern | TIED surface | Notes |
| --- | --- | --- |
| Vendor stanza in AGENTS.md | Repo **AGENTS.md** + `.cursorrules` loader | **Composable** — scoped toolchain |
| `bend guide` onboarding | PRELOAD glossaries, client-development-index | **Align** |
| Parallelize by default | Not TIED methodology product | **Defer** Bend runtime |

### Parallel native runtime

| Bend pattern | TIED surface | Notes |
| --- | --- | --- |
| Implicit GPU/CPU parallelism | Client implementation choice | **Gap** for stdd methodology |
| Fast compile narrative | Harness iteration speed | **Composable** metaphor only |

---

## Touchpoint 1 — RESOLVE

| Bend term | TIED preferred term / surface | Disposition |
| --- | --- | --- |
| **Law** (`LAWS.bend`) | REQ acceptance + IMPL PRE/POST | **Composable** |
| **Proof** (`PROOF.bend`) | Tests + `pseudocode_validate` receipts | **Tension** |
| **Blocked merge** | Gate failure / RED tests | **Align** outcome metaphor |
| **bend guide** | Session bootstrap, skill read | **Composable** |
| **Parallelize** | Client perf; module boundaries | **Defer** |
| **Type checker = proof checker** | — | **Gap** in TIED core |
| **Vibe-coded apps** | — | **Defer** marketing |

### Disposition key

| Disposition | Meaning |
| --- | --- |
| **Align** | TIED already encodes similar **delivery** intent. |
| **Composable** | Combine literacy or optional client toolchain without equivalence. |
| **Tension** | Different proof class; label proof boundary. |
| **Gap** | Bend runtime/language outside TIED methodology. |
| **Defer** | Client adopt Bend; REQ via **`add-feature`**. |

### Claim labeling

- Bend claims: **Bend-reported**
- TIED behavior cited: **TIED-existing**
- Suggestions below: **Recommendation-only**
- Unscoped experiments: **`not_measured`**

---

## Primary capability matrix

| Concern | Bend COG | TIED COG | Disposition | Rationale |
| --- | --- | --- | --- | --- |
| Declarative invariants | `LAWS.bend` | REQ + IMPL contracts | **Composable** |
| Merge blocker | Proof checker fail | Tests + gates | **Tension** |
| Agent mistake retry | Block until proof | RED→GREEN TDD loop | **Align** outcome |
| Pre-commit automation | `bend PROOF.bend` | Client hooks; checklist | **Defer** / **Composable** |
| Spec in repo | Law + proof files | YAML + pseudo-code sidecars | **Composable** |
| Empirical oracle | — (theorem-first) | Unit/composition/E2E | **Tension** |
| Traceability graph | — | REQ→ARCH→IMPL tokens | **Gap** in Bend |
| Fast feedback | **Bend-reported** ~1s check | Lint + pseudo-code validate | **Composable** |
| Parallel execution | BendRT CPU/GPU | — | **Defer** client |
| AGENTS.md integration | Vendor recipe | TIED **AGENTS.md** canon | **Composable** |
| Supply-chain attestation | — | Hide This sibling | **Gap** |
| Formal verification scale | Product language | Anthropic research appendix | **Tension** |
| Implement-complete authority | Bend checker pass | **`tied_checklist_gate_validate`** | **Explicit non-adoption** |
| Effectiveness proof | Landing demos | Evaluation charter | **not_measured** |

---

## Authority boundary

```mermaid
flowchart TB
  subgraph bendPlane [Bend toolchain Bend-reported]
    laws[LAWS.bend]
    proof[PROOF.bend]
    checker[Dependent-type proof checker]
    runtime[BendRT native parallel]
  end
  subgraph harnessAdj [TIED harness adjacent]
    agentsMd[Client AGENTS.md stanzas]
    skills[Skills comparisons PRELOAD]
    bendGuide[bend guide optional client]
  end
  subgraph tiedCore [TIED platform adjacent core]
    yamlMcp[TIED YAML MCP tied-project]
    gates[checklist gates tied_verify]
    pseudo[IMPL essence_pseudocode]
    tests[Unit composition E2E TDD]
    sponsor[sponsor consequence ladder]
  end
  operator[Sponsor reviewer agent]
  operator --> agentsMd
  operator --> skills
  operator --> bendGuide
  bendGuide -.-> laws
  laws --> checker
  proof --> checker
  checker -.->|not gate truth| gates
  runtime -.->|client product| tests
  operator --> yamlMcp
  yamlMcp --> gates
  gates --> tests
  pseudo --> tests
  tests --> sponsor
```

**Bend proof success** sits on the **client product plane** (optional toolchain). TIED **REQ graph truth**, **MCP writes**, and **checklist gates** remain authoritative for methodology implement-complete in this repository.

---

## Anti-patterns (Bend lessons → TIED risk)

| Risk | Symptom | TIED-oriented remedy |
| --- | --- | --- |
| Theorem pass = ship | `bend PROOF.bend` green, no REQ/tests | Keep **TDD + gates**; label proof class |
| Laws without tokens | Bend files only, no REQ trace | LEAP + token comments when adopting Bend client-side |
| Marketing benchmark as proof | M4 charts in sponsor brief | **`not_measured`**; evaluation charter |
| Replace tests with laws | Drop E2E for toy laws | [PROC-TIED_DEV_CYCLE](../../tied-bundle/docs/processes.md) ordering |
| Pasting vendor article into repository paths | Full bend-lang.com in `docs/comparisons/` | Wave 1 stub + TL;DR only |
| Bend checker waives checklist | “Proof checked so gate optional” | **`tied_checklist_gate_validate`** |
| AGENTS.md fork replaces TIED loader | Vendor stanza overwrites methodology | **Compose** stanzas; keep TIED **AGENTS.md** |
| Comparison mints REQ | Tokens in markdown | **`add-feature`** only |
| Parallel Bend replaces module validation | GPU speed without boundaries | [REQ-MODULE_VALIDATION] when integrating |

---

## Compose-don’t-replace table

| Tune with Bend-inspired practice | Keep TIED authority |
| --- | --- |
| Name “never break” rules as laws in sponsor brief | IMPL **essence_pseudocode** PRE/POST still canonical |
| Optional `bend PROOF.bend` in **client** pre-commit | **`tied_verify`** + checklist when enrolled |
| `AGENTS.md` stanza scoped to Bend subprojects | Root methodology **AGENTS.md** + MCP base path |
| Fast checker discipline after each agent edit | **`pseudocode_validate`** on IMP changes |
| Parallelize hot paths in Bend backends | Token traceability unchanged |
| Pair read with Anthropic FV sibling | Heavy FV **Defer**; Bend **product** literacy |
| Honest “unread code” posture | Sponsor **costly choice** on merge without human review |

---

## Bounded operator recommendations (Recommendation-only)

1. **Label proof class** — Distinguish **Bend-reported** theorem checks from **TIED-existing** test and gate evidence in handoffs.
2. **Map laws to tokens** — When a client adopts `LAWS.bend`, mirror invariants to **REQ criteria** and IMPL PRE/POST; do not let law files drift from YAML.
3. **Do not waive gates** — Bend merge blockers do not replace **`tied_checklist_gate_validate`** or MCP consistency validation.
4. **Pre-commit pairing** — If enrolling `bend PROOF.bend`, still run project test suite and TIED verify when gated—**Recommendation-only** client CI pattern.
5. **Read siblings** — [Anthropic FV](anthropic-llm-formal-verification-vs-tied-agent-management.md) for proof-engineering scale; [Farley](dave-farley-spec-must-be-executable-vs-tied-agent-management.md) for executable empirical specs.
6. **Capture method** — Site read-only; store [receipt](../../tied-project/working/DOC-BEND-LANG-PROOF-LAWS-COMPARISON/evidence/url-fetch-receipt.md) themes only.

---

## Phased recommendations (doc-first)

| Phase | Action | Status |
| --- | --- | --- |
| **0** | Wave 1 stub + this analysis + git allowlist + DOC working folder | **Done** (2026-11-18) |
| **1** | Compose doc: Bend law/proof literacy on [tests vs checker-backed claims](../../tied-bundle/docs/tests-vs-checker-backed-claims.md) | **Implemented** ([REQ-TIED_BEND_PROOF_LAWS_WAVE3](../../tied-project/requirements/REQ-TIED_BEND_PROOF_LAWS_WAVE3.yaml)) |
| **2** | [methodology-composition-matrix.md](methodology-composition-matrix.md) row: law/proof languages vs TIED trace plane | **Defer** |
| **3** | Client REQ for Bend toolchain + law→token sync hook | **OutOfScope** unless **`add-feature`** in client |
| **4** | Optional `non-tied-plan` pilot: micro-service in Bend with exported laws mapped to REQ | **Defer** |

### Wave 3 handoff (no YAML from this skill)

| Initiative | Change class | Promotion path |
| --- | --- | --- |
| Proof-class literacy in sponsor-agent vocab | doc-only | `non-tied-plan` / vocab RECORD |
| Bend pre-commit in client monorepo | REQ-behavior | **`add-feature`** → **`build-plan`** in **client** repo |
| Bend as TIED implementation language for stdd | — | **Explicit non-adoption** (below) |

---

## Explicit non-adoptions

- Bend marketing or demo outcomes as **TIED effectiveness** proof
- Replacing **REQ/ARCH/IMPL** token graph with `LAWS.bend` alone
- `bend PROOF.bend` success as substitute for **`tied_verify`** or checklist implement-complete
- Mandatory Bend install in **`tied-install.sh`** or methodology bundle
- Dropping empirical tests because laws exist on a subset of behavior
- Minting `[REQ-*]` / `[ARCH-*]` / `[IMPL-*]` from this comparison prose
- Pasting bend-lang.com or `GUIDE.md` bodies into repository paths
- Treating **Bend-reported** GPU/CPU benchmarks as stdd harness evaluation results

---

## Proof boundary

- Bend claims are **Bend-reported**; benchmark numbers and “impossible to merge bug” framing **`not_measured`** in stdd.
- TIED surfaces cited describe **TIED-existing** behavior at authoring time; composability does not install Bend in stdd.
- Wave 3 behavior changes require normal TIED workflows (**add-feature**, **build-plan**, LEAP, tests)—not comparison markdown alone.
- Full site copy is **not** stored in-repo; analysis from off-repo read (receipt in working folder). No Bend runtime experiments (**`static_only`**).
- **`tied_validate_consistency`** skipped for this pass — **no project YAML changed**.

---

## Related documents

- [Article capture (sibling)](bend-lang-proof-laws-language.md)
- [External three-wave comparison template](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- [Working plan](../../tied-project/working/DOC-BEND-LANG-PROOF-LAWS-COMPARISON/PLAN-refine-pass1.md)
- [URL fetch receipt (themes only)](../../tied-project/working/DOC-BEND-LANG-PROOF-LAWS-COMPARISON/evidence/url-fetch-receipt.md)
- [Anthropic FV × TIED (sibling)](anthropic-llm-formal-verification-vs-tied-agent-management.md)
- [Farley executable spec × TIED (sibling)](dave-farley-spec-must-be-executable-vs-tied-agent-management.md)
- [Tornhill AI-first × TIED (sibling)](adamtornhill-ai-first-workflows-strategic-weapon-vs-tied-agent-management.md)
- [Hide This × TIED (sibling)](hide-this-content-addressed-trust-graph-vs-tied-agent-management.md)
- [AI-SDLC factory × TIED (sibling)](ai-sdlc-atdd-software-factory-vs-tied.md)
- [Agent req implementation checklist](../../tied-bundle/docs/agent-req-implementation-checklist.md)