# TLA+ Tools × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map the **TLA+ toolchain** (SANY parser, TLC and Apalache model checkers, TLAPS proof system, PlusCal translator) to TIED in this repository — with emphasis on **proof boundaries**, **checker-backed claims versus tests**, and **spec-to-code traceability** — not adopting TLA+ as a TIED gate. |
| **Audience** | Sponsors, harness authors, formal-methods practitioners, methodology owners |
| **Source URL** | [Lamport — TLA+ Tools](https://lamport.azurewebsites.net/tla/tools.html) (page last modified 2022-03-18; **Lamport-reported** for all maturity and performance claims) |
| **Article capture (sibling)** | [lamport-tla-tools.md](lamport-tla-tools.md) — read-only; **reference only** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-26** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Executable follow-up** | None scoped. Wave 3 candidates in § Phased recommendations are **Defer** until a sponsor scopes them through **add-feature** / **build-plan**. Working folder: `tied-project/working/DOC-LAMPORT-TLA-TOOLS-COMPARISON/` |
| **Distinct from** | [Anthropic LLM formal verification × TIED](anthropic-llm-formal-verification-vs-tied-agent-management.md) (LLM-driven proof engineering at scale); [Dave Farley executable spec × TIED](dave-farley-spec-must-be-executable-vs-tied-agent-management.md) (spec-as-test practice); [Juxt Allium × TIED](juxt-allium-specification-language-vs-tied-agent-management.md) (agent-facing spec language). This document owns the **TLA+ tool chain** only. |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [quality-assurance.md](../../tied-project/vocab/quality-assurance.md), [fidelity-research.md](../../tied-project/vocab/fidelity-research.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md) |

---

## 1. Executive summary

The TLA+ page is a **tool index**. It names a parser, two model checkers (explicit-state TLC, symbolic Apalache), a proof checker (TLAPS), a PlusCal translator, and a pretty-printer, and it points users to the Toolbox. Its center of gravity is **mechanical checking of a formal specification** (safety, liveness, inductive invariants, and proofs) before or alongside implementation.

TIED's center of gravity is **intent traceability and empirical proof during software change in TIED clients**: REQ → ARCH → IMPL tokens, essence pseudocode with block-level token comments, checklist gates, strict TDD, MCP-first project YAML writes, **`tied_verify`**, and the sponsor consequence ladder.

**Compose-don't-replace:** TLA+ checkers could in principle sit on the **verification evidence** side of a TIED change (a checker-backed claim with a recorded boundary). They must not replace **gate authority** (`tied_checklist_gate_validate`, `tied_verify`), **MCP project YAML writes**, or **sponsor costly choices**. This document recommends no adoption.

| Dimension | TLA+ tools | TIED |
| --- | --- | --- |
| Unit of proof | Behavioural model of a system (spec) | Requirement / architecture / implementation token and its evidence |
| Authority | Checker result on the spec | Gate and verify results on project YAML and code |
| Traceability | Not in scope of the tools | Core purpose |
| Proof boundary | Model-level, finite or bounded (TLC, Apalache) or mechanised (TLAPS) | Evidence and receipts; `not_measured` where unproven |

## 2. Source summary (Lamport claims only)

- The toolchain is SANY (parse and some semantic checks), TLC (explicit-state checking and simulation), Apalache (symbolic, bounded checking with Z3), TLAPS (mechanical proof checking), PlusCal translation, and TLATeX typesetting. — *page content, paraphrased.*
- Most users run the tools through the TLA+ Toolbox. — *page content.*
- **Lamport-reported:** TLC is suitable for most engineer-written executable specs and scales roughly linearly for safety checking on machines with 32 or more cores. — *not measured by TIED.*
- **Lamport-reported:** Apalache is "still experimental" and is efficient for specs with many integer constraints.
- **Lamport-reported:** TLAPS is under development; the page says the tools and language differ from the book *Specifying Systems*, with changes listed in a separate PDF (not fetched).
- Licence: not stated on the page.
- Support: bug reports go to the tlaplus GitHub issues; the page describes the maintainers as "a small number of people."
- The page was last modified 2022-03-18, so its status claims may be stale.

## 3. Relationship to sibling comparisons

This document owns the **TLA+ tool chain** as a formal-specification and model-checking family. It does not restate the Anthropic appendix (LLM-driven proof engineering), the Farley executable-spec practice, or the Allium spec language. Cross-references only; no scope duplication.

## 4. Harness lessons → TIED agent management

| External pattern (TLA+ tools) | TIED surface | Notes |
| --- | --- | --- |
| Specification separated from implementation, then checked | REQ / ARCH / IMPL tokens with essence pseudocode | TIED keeps intent in YAML and pseudocode, not in a separate formal model. A TLA+ model would be a parallel artifact with its own drift risk. |
| Model checker result as a claim with a stated bound | Proof boundary and `not_measured` labels | TLC and Apalache results hold only for the modelled bounds. TIED already requires explicit proof boundaries; this matches that discipline. |
| Proof checker (TLAPS) for mechanised proofs | `tied_verify`, `pseudocode_validate`, adversarial inquiry | TLAPS checks proofs about a model. TIED checks token consistency and gate state. These are different claims and should be reported separately. |
| Parser front end (SANY) rejects malformed specs early | `tied_validate_consistency`, YAML canonical format, `tied_yaml_format` | Same "reject early" idea at the YAML layer. |
| PlusCal translated to TLA+ before checking | Essence pseudocode → IMPL grammar | Both are a readable algorithm layer compiled to a checkable one. TIED's grammar is validated by TIED tools, not by TLA+. |

## 5. Touchpoint 1 — RESOLVE

| Term | Disposition | Note |
| --- | --- | --- |
| TLA+ / TLC / Apalache / TLAPS / SANY / PlusCal | Vocabulary only | External tool names. Not TIED terms. No RECORD. |
| Model checking (safety, liveness, inductive invariant) | Vocabulary only | Use the TIED term "proof boundary" for scope claims. |
| Lamport-reported | Claim label | Applies to every maturity or performance statement from the page. |

**Disposition key:** Align / Composable / Tension / Gap / Defer (see the template).
**Claim labels used here:** `Lamport-reported`, `TIED-existing`, `Recommendation-only`, `Defer`, `not_measured`.

## 6. Primary capability matrix

| Concern | TIED COG | Disposition | Rationale |
| --- | --- | --- | --- |
| Executable spec checked by a model checker | Checklist and test strategy | Composable | A TLA+ model could be a discretionary evidence artifact. It is not a TIED gate. |
| Safety / liveness of a concurrent design | Async methodology, ASYNC_BOUNDARY | Tension | TIED's async vocabulary covers boundaries. A model checker would add behavioural evidence for that boundary. Proof boundary must be explicit. |
| Inductive invariants over bounded data | Quality assurance (evidence matrix) | Composable | Bounded results fit the evidence-matrix format as a checker-backed claim with a stated bound. |
| Mechanised proofs (TLAPS) | Quality assurance, formal-verification framing | Defer | Heavy and specialist. Not required for TIED clients. |
| Parsing and syntax checks | `tied_validate_consistency`, `tied_yaml_format` | Align | TIED already runs equivalent validation on its own artifacts. |
| PlusCal-to-TLA+ translation | Essence pseudocode → IMPL grammar | Gap | TIED has no translator to a model checker. Not planned. |
| Toolbox IDE workflow | Harness and MCP tooling | Defer | Client or vendor tooling choice. Not a TIED surface. |
| Typeset spec output | Documentation principles | Defer | Presentation only. No TIED need identified. |
| Project YAML authority | MCP-first writes, `tied_config_get_base_path` | Tension | A spec in TLA+ must not write TIED YAML. Keep MCP as the only write path. |
| Gate authority | `tied_checklist_gate_validate`, `tied_verify` | Tension | A passing checker must never be reported as a TIED gate pass. |

## 7. Authority boundary

```mermaid
flowchart LR
  ext[TLA+ checkers: TLC, Apalache, TLAPS] --> harness[Harness-adjacent evidence note]
  harness --> tied[TIED core: gates, MCP YAML writes, verify, sponsor ladder]
  tied -->|only| authority[Gate and verify results decide]
```

A TLA+ result may inform evidence. It does not change gate state, does not write project YAML, and does not decide sponsor choices.

## 8. Anti-patterns

| Lesson (external) | TIED risk | Remedy |
| --- | --- | --- |
| A checker passes on a bounded model | Reporting the model result as proof of the implementation | State the bound and the model–code gap in the evidence row. |
| Specs as a second source of truth | Drift from REQ / IMPL tokens | Keep one source of intent (YAML plus essence pseudocode). Any TLA+ model is a derived artifact. |
| Pasting the tool page or spec into repo paths | Vendor prose enters the repository | Keep the stub policy. Link and paraphrase only. |
| Treating the page's maturity claims as current | Stale status (page dated 2022) | Label as Lamport-reported and re-verify before any decision. |

## 9. Compose-don't-replace table

| TIED surface | Keep authority | May compose |
| --- | --- | --- |
| Gate outcomes | `tied_checklist_gate_validate` | A checker result as supporting evidence only |
| Verification | `tied_verify` | Model-checking notes in an evidence envelope |
| Project YAML | MCP writes via `tied_config_get_base_path` | None. TLA+ has no write path into TIED |
| Sponsor costly choices | Consequence ladder | None |

## 10. Bounded operator recommendations (Recommendation-only)

1. Do not add TLA+ tooling as a TIED gate or dependency.
2. If a client project needs model checking for a concurrency-critical design, record it as a client-side evidence artifact with its bound stated, and cite it from the evidence envelope.
3. Re-fetch the TLA+ tools page before relying on any tool-status claim, since the page was last modified in 2022.

## 11. Phased recommendations (doc-first)

| Phase | Item | Disposition |
| --- | --- | --- |
| 0 | This document and the Wave 1 stub | Done on creation |
| 1 | Evidence note template for "checker-backed claim with bound" | Defer until a sponsor requests it |
| 2 | Pilot of a TLA+ model on one client async boundary | Defer. Client-owned. Requires `add-feature` if it changes enforced behaviour |

## 12. Explicit non-adoptions

- No TLA+ tool as a TIED dependency or gate.
- No TLA+ model as a source of REQ / ARCH / IMPL truth.
- No TLAPS proof obligations in TIED methodology.
- No PlusCal translator in the TIED toolchain.
- No effectiveness or correctness claim derived from the page.

## 13. Proof boundary

- This document is reference-only. It mints no REQ, ARCH, or IMPL token.
- Every maturity and performance statement is **Lamport-reported** and was not measured by TIED. Effectiveness is `not_measured`.
- The Anthropic appendix and Farley practice are cited as siblings only; no claim about them is made here.
- **Source gap:** the STE page (asd-ste100.org/about_STE.html) returned HTTP 403 and was not analysed. Nothing in this document describes STE.

## 14. Related documents

- [lamport-tla-tools.md](lamport-tla-tools.md) — Wave 1 capture
- [anthropic-llm-formal-verification-vs-tied-agent-management.md](anthropic-llm-formal-verification-vs-tied-agent-management.md) — proof-engineering sibling
- [dave-farley-spec-must-be-executable-vs-tied-agent-management.md](dave-farley-spec-must-be-executable-vs-tied-agent-management.md) — executable spec sibling
- [juxt-allium-specification-language-vs-tied-agent-management.md](juxt-allium-specification-language-vs-tied-agent-management.md) — spec language sibling
- [methodology-composition-matrix.md](methodology-composition-matrix.md)
- [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- Working folder: `tied-project/working/DOC-LAMPORT-TLA-TOOLS-COMPARISON/`
