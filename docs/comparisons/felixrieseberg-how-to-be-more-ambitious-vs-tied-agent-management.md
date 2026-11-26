# How to be more ambitious × TIED agent management

| Field | Value |
| --- | --- |
| **Purpose** | Map Felix Rieseberg's **four ambition types (Speed, Altitude, Depth, Range)** and their prompting techniques to TIED in this repository — emphasis on where ambition is bounded by gate, verify, and sponsor authority. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/) (Felix Rieseberg, published 2026-10-13, read 2026-11-26) |
| **Article capture (sibling)** | [felixrieseberg-how-to-be-more-ambitious.md](felixrieseberg-how-to-be-more-ambitious.md) — read-only; **reference only** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-26** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Executable follow-up** | None proposed. Any Wave 3 item would be doc-only; enforced behavior routes to `add-feature` (see Phased recommendations). |
| **Distinct from** | [humanmaxxing-vs-tied-agent-management.md](humanmaxxing-vs-tied-agent-management.md) (human-centred framework, not personal ambition practice); [langchain-goal-engineering-vs-tied-agent-management.md](langchain-goal-engineering-vs-tied-agent-management.md) (agent goal scoping, not personal goal-setting); [doubleai-maxwell-vs-tied-agent-management.md](doubleai-maxwell-vs-tied-agent-management.md) (runtime code generation, not prompting technique). |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist](../../tied-bundle/docs/agent-req-implementation-checklist.md), [sponsor-agent-relationship](../../tied-project/vocab/sponsor-agent-relationship.md) |

---

## 1. Executive summary

Rieseberg centers his claim on **human ambition as the bottleneck**: the model can do more than people ask for, so the user should aim higher along four axes (Speed, Altitude, Depth, Range) and redesign work around bigger outcomes. TIED centers on **checklist-governed, evidence-gated agent work** in which the sponsor holds costly choices. The two are **compose-don't-replace**: the article's techniques (outside judges, role-based critics, outcome-first workflows) are useful prompting and review patterns that feed TIED's evidence path, while TIED's gates remain the authority for whether work is accepted. This document makes no effectiveness claim for the article's advice.

## 2. Source summary (Rieseberg claims only)

- Model capabilities are uneven; users should be more ambitious in how they apply AI (**Rieseberg-reported**).
- Four ambition types: Speed (set aside as well-trodden), Altitude, Depth, Range (**Rieseberg-reported**).
- Altitude: define the outcome beyond the task and redesign the workflow; a QBR example runs a proposed review process alongside the existing one (**Rieseberg-reported**).
- Depth: request top-professional methods, not just professional vocabulary; techniques include unreasonable goals, assumption checks against raw data, new-knowledge generation, and an outside judge rather than self-evaluation (**Rieseberg-reported**).
- Range: multi-agent "crews" of roles such as analyst, editor, and red-team critic, with the model asked to perform the role's work (**Rieseberg-reported**).
- Background citations to goal-setting research and historical examples (**Rieseberg-reported**; not verified here).
- Example figures (website load time 10s to 5s, a 200ms stretch goal, a one-quarter pilot suggestion) are **Rieseberg-reported** and `not_measured` for TIED.

## 3. Relationship to sibling comparisons

This document owns the **personal ambition and prompting-technique** lens. It does not re-analyse agent framework design ([humanmaxxing](humanmaxxing-vs-tied-agent-management.md)), agent goal scoping ([LangChain goal engineering](langchain-goal-engineering-vs-tied-agent-management.md)), or runtime code generation with proofs ([doubleAI Maxwell](doubleai-maxwell-vs-tied-agent-management.md)). Cross-link those where a reader needs the adjacent lens.

## 4. Harness lessons → TIED agent management

### 4.1 Outside judge versus self-evaluation

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Use an outside judge rather than model self-evaluation | `tied_verify`, checklist gates, independent assessment | TIED already separates the agent's claim from gate outcomes. An outside check is a natural fit for the gate path. |
| Challenge assumptions against raw data | Evidence envelopes (`request_evidence_envelope_*`) | Recording the raw data source next to the claim makes the challenge auditable. |

### 4.2 Ambitious goals versus sponsor authority

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Set unreasonable goals (e.g. 200ms stretch) | Sponsor consequence ladder ([sponsor-agent-relationship](../../tied-project/vocab/sponsor-agent-relationship.md)) | Goal-setting belongs to the sponsor. An agent may propose a stretch target, but costly or irreversible commitments stay with the sponsor. |
| Redesign the workflow toward a bigger outcome (Altitude) | Feature planning (`feature_plan`, `feature_refine`) | Reframing scope is a planning act. It should go through refine and build-plan rather than silent expansion. |

### 4.3 Role-based crews

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Analyst, editor, red-team critic roles, performing the role's work | Adversarial inquiry (`tied_adversarial_inquiry_run`), review gates | A red-team pass is already a TIED-style pattern. Each role's output should land as evidence, not as an unrecorded opinion. |
| Ask for what a top professional would do | Vocabulary RESOLVE and PRELOAD | Methods must be named and scoped in vocab; a professional's vocabulary alone is not a method. |

## 5. Touchpoint 1 — RESOLVE

| Term | Disposition | Note |
| --- | --- | --- |
| Speed / Altitude / Depth / Range | **Defer** | Author's framing; not adopted as TIED vocabulary. |
| Outside judge | **Composable** | Maps to gate and verify evidence; acceptance stays a TIED gate outcome. |
| Role crew | **Composable** | Useful review pattern; roles must produce recorded evidence. |
| Unreasonable goal | **Defer** | Sponsor-owned choice; not a default agent behavior. |

Claim labels used here: **Rieseberg-reported**, **TIED-existing**, **Recommendation-only**, **Defer**, **`not_measured`**.

## 6. Primary capability matrix

| Concern | TIED COG | Disposition | Rationale |
| --- | --- | --- | --- |
| Outside judge for claims | Checklist gates, `tied_verify` | **Align** | TIED already requires gate evidence rather than self-assessment. |
| Stretch goals | Sponsor ladder | **Tension** | Ambition is welcome, but target-setting for costly work is a sponsor decision. |
| Outcome-first workflow redesign | `feature_plan`, `feature_refine` | **Composable** | Refine passes can carry the bigger outcome as scope. |
| Role-based critic crews | Adversarial inquiry, review | **Composable** | Pattern fits existing review; each role's output needs an evidence record. |
| Self-reported effectiveness | `not_measured` | **Gap** | No TIED experiment measures these techniques. |
| Historical and goal-setting citations | None | **Defer** | Background only; not TIED evidence. |
| Personal ambition as a method | None | **Defer** | Human motivation is outside TIED's methodology scope. |

## 7. Authority boundary

```mermaid
flowchart LR
  ext[Ambition technique: outcome, judge, crew]
  harness[Harness-adjacent prompting and review]
  core[TIED core: REQ, IMPL, tied_verify, checklist gates]
  sponsor[Sponsor decision on goals and costly choices]
  ext --> harness --> core
  core --> sponsor
```

Outputs of ambition-driven prompting enter TIED only through the same planning, review, verify, and gate path as other agent output.

## 8. Anti-patterns

| Vendor lesson | TIED risk | Remedy |
| --- | --- | --- |
| "Aim higher than the task" | Scope creep past the sponsor's plan | Route bigger outcomes through refine and sponsor approval. |
| Outside judge treated as a gate pass | A critic's opinion replaces `tied_verify` | Record the critic's output as evidence; the gate outcome still decides. |
| Model role-play used as expertise | Unverified claims presented as professional review | Require the role's concrete work product, with the evidence attached. |
| Stretch figures cited as results | `not_measured` presented as proven | Label figures **Rieseberg-reported**; state `not_measured` for TIED. |
| Pasting the article into repository paths | Source copy in repo | Keep the stub policy: link, metadata, and paraphrase only. |

## 9. Compose-don't-replace table

| Keep TIED authority | Tune with the external idea |
| --- | --- |
| Checklist gates, `tied_verify` | Outside-judge step before gate submission |
| Sponsor consequence ladder and goal ownership | Stretch-goal proposals as options for the sponsor |
| Project YAML writes via MCP | Role-based critic pass as an evidence source |

## 10. Bounded operator recommendations (Recommendation-only)

1. When asking an agent for a deeper result, name the outside check that would show it is right, and record that check as evidence.
2. Treat stretch targets as proposals for the sponsor, not as commitments the agent makes on its own.
3. Keep all author figures labelled **Rieseberg-reported** in any TIED document that mentions them.

## 11. Phased recommendations (doc-first)

| Phase | Scope | Default |
| --- | --- | --- |
| Phase 0 | This document and the Wave 1 stub | Done (doc only) |
| Phase 1 | Optional note in an existing bundle doc on outside-judge prompting | **Defer** until a sponsor asks |
| Phase 2+ | Any behavior or YAML change | **Defer**; route to `add-feature` if sponsor scopes it |

## 12. Explicit non-adoptions

- No adoption of the Speed / Altitude / Depth / Range terms as TIED vocabulary.
- No endorsement of the author's goal-setting claims, anecdotes, or example figures as evidence.
- No automatic stretch-goal setting by agents on TIED-tracked work.
- No use of author examples as TIED effectiveness evidence.

## 13. Proof boundary

This analysis is **reference only**. It mints no REQ, ARCH, or IMPL tokens, and it does not claim that TIED gates were run or waived. All article claims are **Rieseberg-reported** and were read from one page; cited research and historical sources were not fetched. TIED effectiveness is **`not_measured`**.

## 14. Related documents

- [felixrieseberg-how-to-be-more-ambitious.md](felixrieseberg-how-to-be-more-ambitious.md) — Wave 1 stub
- [PLAN-refine-pass1.md](../../tied-project/working/DOC-FELIX-RIESEBERG-AMBITIOUS-COMPARISON/PLAN-refine-pass1.md) — working plan
- [Methodology composition matrix](methodology-composition-matrix.md)
- [Harness trace observation loop](../../tied-bundle/docs/harness-trace-observation-loop.md)
- [Documentation principles](../../tied-bundle/docs/documentation-principles.md)

**Last updated:** 2026-11-26
