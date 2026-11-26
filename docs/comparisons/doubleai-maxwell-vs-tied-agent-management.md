# doubleAI Maxwell × TIED agent management

| Field | Value |
| --- | --- |
| **Purpose** | Map doubleAI's **code execution model** (runtime superoptimisation with per-change proofs) to TIED in this repository — emphasis on the proof boundary versus TIED's gate and verify authority. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [heymaxwell.ai/manifesto](https://heymaxwell.ai/manifesto) (doubleAI, read 2026-11-26) |
| **Article capture (sibling)** | [doubleai-maxwell.md](doubleai-maxwell.md) — read-only; **reference only** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-26** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Executable follow-up** | None proposed. Any Wave 3 item would be doc-only; enforced behavior routes to `add-feature` (see Phased recommendations). |
| **Distinct from** | [lamport-tla-tools-vs-tied-agent-management.md](lamport-tla-tools-vs-tied-agent-management.md) (specification-time model checking, not runtime code rewriting); [anthropic-llm-formal-verification-vs-tied-agent-management.md](anthropic-llm-formal-verification-vs-tied-agent-management.md) (LLM-assisted proof of an artifact, not runtime optimisation); [langchain-goal-engineering-vs-tied-agent-management.md](langchain-goal-engineering-vs-tied-agent-management.md) (goal scope, not code generation). |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist](../../tied-bundle/docs/agent-req-implementation-checklist.md), [sponsor-agent-relationship](../../tied-project/vocab/sponsor-agent-relationship.md) |

---

## 1. Executive summary

doubleAI centers its claim on **unattended code generation at runtime**: a model that profiles a live Python or PyTorch program and emits faster machine code, justified by a machine-checked equivalence proof per change. **No human reviews the output**, so the proof is the only correctness gate.

TIED centers on **human-gated, checklist-governed agent work**: REQ/ARCH/IMPL records, `tied_verify`, and checklist gates, with sponsors holding costly choices. The two are **compose-don't-replace**: a verified optimiser is a candidate *producer* of code, and TIED's gates remain the authority for whether that code is accepted into a TIED-tracked project. TIED does not adopt doubleAI's runtime rewriting, and this document makes no effectiveness claim for it.

## 2. Source summary (doubleAI claims only)

- Code execution model (CEM): a model inside a running program that reshapes code and emits binaries with no human in the loop (**doubleAI-reported**).
- Correctness principle: "must never err," met by per-change proofs of semantic equivalence with conditional fallback guards (**doubleAI-reported**).
- Maxwell: superoptimisation of Python and PyTorch workloads, CPU SIMD and GPU kernels, source unchanged (**doubleAI-reported**).
- Claimed formalisation of Python including I/O and side effects (**doubleAI-reported**; not verified here).
- Self-reported results: customer video-generation speedup, transcription and graph-analytics demos, headline "38×" and "4.25×" figures (**doubleAI-reported**; `not_measured` for TIED).
- Status: controlled availability and early access, with no access guarantee (**doubleAI-reported**).

## 3. Relationship to sibling comparisons

This document owns the **runtime-generated-code and proof-per-change** lens. It does not re-analyse specification-time model checking ([TLA+ tools](lamport-tla-tools-vs-tied-agent-management.md)), LLM-assisted formal proofs of mathematical artifacts ([Anthropic formal verification](anthropic-llm-formal-verification-vs-tied-agent-management.md)), or goal scoping ([LangChain goal engineering](langchain-goal-engineering-vs-tied-agent-management.md)). Cross-link those for proof-technique context.

## 4. Harness lessons → TIED agent management

### 4.1 Proof versus test as the acceptance signal

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Per-change machine-checked equivalence | `tied_verify`, `pseudocode_validate`, checklist gates | TIED gates check claims against recorded evidence. A proof of equivalence would be strong evidence for one scope, but it does not replace gate outcomes. |
| Conditional proofs with fallback guards | Evidence envelopes (`request_evidence_envelope_*`) | A fallback path is a useful pattern for recording what was assumed when proof preconditions fail. |

### 4.2 Unattended execution versus sponsor authority

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| No human review of generated binaries | Sponsor consequence ladder ([sponsor-agent-relationship](../../tied-project/vocab/sponsor-agent-relationship.md)) | Costly or irreversible choices stay with the sponsor. Unattended runtime rewriting is outside TIED's default posture. |

### 4.3 Specialisation to observed data

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Re-optimise as hardware and data change | Harness trace observation loop ([harness-trace-observation-loop](../../tied-bundle/docs/harness-trace-observation-loop.md)) | TIED captures observations for later human-reviewed improvement. It does not change code automatically at runtime. |

## 5. Touchpoint 1 — RESOLVE

| Term | Disposition | Note |
| --- | --- | --- |
| Code execution model | **Defer** | Vendor category term; not adopted as TIED vocabulary. |
| Superoptimisation | **Defer** | Performance technique; out of TIED's methodology scope. |
| Proof per change | **Composable** | Useful evidence type; acceptance remains a TIED gate outcome. |

Claim labels used here: **doubleAI-reported**, **TIED-existing**, **Recommendation-only**, **Defer**, **`not_measured`**.

## 6. Primary capability matrix

| Concern | TIED COG | Disposition | Rationale |
| --- | --- | --- | --- |
| Runtime code rewriting | Human-gated IMPL changes | **Defer** | Outside TIED's default posture; would need a separate sponsor decision. |
| Correctness proof per change | Checklist gates and `tied_verify` | **Tension** | Proof is stronger for one scope; gate authority stays with TIED. |
| Benchmark claims | `not_measured` | **Gap** | No TIED benchmark of optimised code exists. |
| Unattended execution | Sponsor ladder | **Tension** | Requires explicit sponsor approval for costly changes. |
| Observing hardware/data drift | Trace observation loop | **Composable** | Observation only; no automatic code change. |
| Coding-agent complement | Harness adapters | **Composable** | Positioned as complementary to coding agents; no adoption claim. |
| Python semantic formalisation | None | **Gap** | Not in TIED scope. |
| Vendor-reported speedups | Not TIED evidence | **Defer** | Vendor metrics are not TIED effectiveness proof. |
| Early-access product | Vendor product | **Defer** | Client infrastructure or product choice; sponsor-owned. |

## 7. Authority boundary

```mermaid
flowchart LR
  ext[External optimiser output]
  harness[Harness-adjacent review and observation]
  core[TIED core: REQ, IMPL, tied_verify, checklist gates]
  sponsor[Sponsor decision]
  ext --> harness --> core
  core --> sponsor
```

Generated code from any external optimiser enters TIED only through the same review, verify, and gate path as other agent output.

## 8. Anti-patterns

| Vendor lesson | TIED risk | Remedy |
| --- | --- | --- |
| "No human in the loop" | Gate bypass by unattended change | Keep sponsor and gate authority; reject unattended acceptance. |
| Proof as sufficient acceptance | Treating a proof as a gate pass | Record proof as evidence; the gate outcome still decides. |
| Vendor speedup figures cited as results | `not_measured` presented as proven | Label all figures **doubleAI-reported**; state `not_measured` for TIED. |
| Pasting the manifesto into repository paths | Source copy in repo | Keep the stub policy: link, metadata, and paraphrase only. |

## 9. Compose-don't-replace table

| Keep TIED authority | Tune with the external idea |
| --- | --- |
| Checklist gates, `tied_verify` | Evidence-envelope structure for recording assumptions |
| Sponsor consequence ladder | Observation of performance drift as input to human review |
| Project YAML writes via MCP | None proposed |

## 10. Bounded operator recommendations (Recommendation-only)

1. Treat any proof-producing external tool as an evidence source for a checklist item, not as a gate replacement.
2. Keep all vendor performance figures labelled **doubleAI-reported** in any TIED document that mentions them.
3. Do not enable unattended runtime code rewriting in a TIED-tracked project without a sponsor decision.

## 11. Phased recommendations (doc-first)

| Phase | Scope | Default |
| --- | --- | --- |
| Phase 0 | This document and the Wave 1 stub | Done (doc only) |
| Phase 1 | Optional note in an existing bundle doc on proof-as-evidence | **Defer** until a sponsor asks |
| Phase 2+ | Any behavior or YAML change | **Defer**; route to `add-feature` if sponsor scopes it |

## 12. Explicit non-adoptions

- No adoption of runtime code generation or unattended binary emission.
- No adoption of the "Code Execution Model" term as TIED vocabulary.
- No endorsement of Maxwell's performance, correctness, or formalisation claims.
- No use of vendor benchmarks as TIED effectiveness evidence.

## 13. Proof boundary

This analysis is **reference only**. It mints no REQ, ARCH, or IMPL tokens, and it does not claim that TIED gates were run or waived. All vendor claims are **doubleAI-reported** and were read from one page, not from the linked research posts or repositories, which were not fetched. TIED effectiveness is **`not_measured`**.

## 14. Related documents

- [doubleai-maxwell.md](doubleai-maxwell.md) — Wave 1 stub
- [PLAN-refine-pass1.md](../../tied-project/working/DOC-DOUBLEAI-MAXWELL-COMPARISON/PLAN-refine-pass1.md) — working plan
- [Methodology composition matrix](methodology-composition-matrix.md)
- [Harness trace observation loop](../../tied-bundle/docs/harness-trace-observation-loop.md)
- [Documentation principles](../../tied-bundle/docs/documentation-principles.md)

**Last updated:** 2026-11-26
