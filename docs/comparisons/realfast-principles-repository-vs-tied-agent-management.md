# realfast principles × TIED agent management

| Field | Value |
| --- | --- |
| **Purpose** | Map realfast's **principle-mapping and drift-audit** mechanism (`principles` CLI) to TIED in this repository — emphasis on where prose guidance is spread across harness files and how each system proves that its guidance still agrees. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [github.com/realfastAI/principles](https://github.com/realfastAI/principles) (realfast, repository state at 2026-11-24 push; CHANGELOG top release 0.1.3) |
| **Article capture (sibling)** | [realfast-principles-repository.md](realfast-principles-repository.md) — read-only; **reference only** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-26** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Executable follow-up** | None scoped. Wave 3 candidates in §11 are doc-only or defer; any behavior change would route to `add-feature` / `build-plan` (no working REQ opened here). |
| **Distinct from** | [dbreunig-prompt-debt-vs-tied-agent-management.md](dbreunig-prompt-debt-vs-tied-agent-management.md) owns the prompt-debt *concept*. This document owns the *cross-file mapping, drift detection between harness files, and CLI-recorded audit state* for prose instructions. [langchain-harness-engineering-vs-tied-agent-management.md](langchain-harness-engineering-vs-tied-agent-management.md) owns harness-tuning traces. |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [ai-principles.md](../../tied-bundle/docs/ai-principles.md), [sponsor-agent-relationship.md](../../tied-bundle/docs/sponsor-agent-relationship.md), [processes.md](../../tied-bundle/docs/processes.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [evidence-chain-profile.md](../../tied-bundle/docs/evidence-chain-profile.md), [feedback-to-tied.md](../../tied-project/vocab/feedback-to-tied.md) |

---

## 1. Executive summary

**Vendor center of gravity:** keep one operating principle consistent across every harness surface (CLAUDE.md / AGENTS.md, skills, subagents, hooks, scripts). The CLI maps which files carry a principle, detects when a mapped file changes, and records an agent-written audit whose citations it verifies. The CLI never edits harness files and calls no model (**realfast-reported**).

**TIED center of gravity:** traceability of *formal* artifacts. REQ → ARCH → IMPL → pseudocode → tests, validated by `tied_validate_consistency`, gates, evidence envelopes, and the sponsor ladder. Harness guidance is supplied through prompt-type bodies, skills, and `AGENTS.md`, and is kept aligned by the checklist and documentation rules rather than by a per-file map.

**Compose, don't replace.** realfast's mapping idea can sit *beside* TIED's harness-adjacent surfaces as a drift lens over prose guidance. It must not become a second source of truth for requirements, gate outcomes, or token graph state. Its "audit passed" result is not a TIED gate result.

| Concern | realfast | TIED (this repo) | Disposition |
| --- | --- | --- | --- |
| Find where a principle is stated in harness prose | `list-candidate-files`, `add-member` | Manual review; skill and prompt-type inventory | **Gap** |
| Detect drift between harness files | Change detection since last audit, per mapped member | Not located as a prose-level detector in this pass; formal drift via `tied_validate_consistency` | **Gap** (prose); **Align** (formal YAML) |
| Judge whether mapped places still agree | Agent judgement, CLI-checked citations | Agent judgement under checklist; gates for formal artifacts | **Composable** |
| Record audit state | Committed JSON under `.principles/` | Working folders, evidence envelopes, YAML | **Tension** |
| Gate authority | None (no gate) | `tied_checklist_gate_validate`, `tied_verify` | **Defer** to TIED |

## 2. Source summary (realfast claims only)

- Ruby CLI and Claude Code plugin; Codex partly supported; Pi planned (**realfast-reported**).
- Hooks report changed mapped members at session start and after each commit (**realfast-reported**).
- Maps and audits are JSON files intended to be committed beside code (**realfast-reported**).
- README states the approach has been used on realfast's own projects "for the past couple of months" (**realfast-reported**; not verified).
- Efficiency statements in the README are qualitative. Changelog entries cite timing figures for a 5,235-commit project (startup about 3.4 s down to under 0.9 s) (**realfast-reported**; **not_measured** in stdd).
- Repository states about 30 stars at capture (**target-repo-observed**; popularity is not evidence of effectiveness).

Effectiveness of the mapping for TIED-style projects: **not_measured**.

## 3. Relationship to sibling comparisons

- **Prompt debt** ([dbreunig-prompt-debt-vs-tied-agent-management.md](dbreunig-prompt-debt-vs-tied-agent-management.md)) names skill and prompt drift as debt. This analysis is the mechanism question that comparison leaves open: how a harness detects the drift.
- **LangChain harness** ([langchain-harness-engineering-vs-tied-agent-management.md](langchain-harness-engineering-vs-tied-agent-management.md)) owns trace-driven harness tuning. realfast contributes no trace data.
- **Repopact** ([repopact-core-repository-governance-vs-tied-agent-management.md](repopact-core-repository-governance-vs-tied-agent-management.md)) owns repository governance rules. Overlap is in "rules live in several files"; this document does not re-analyse governance scope.

## 4. Harness lessons → TIED agent management

### 4a. Map the principle, not the file

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| One principle, many carriers (CLAUDE.md, subagent, hook, README) | [ai-principles.md](../../tied-bundle/docs/ai-principles.md) Core Principles; `AGENTS.md` mirror rule | TIED states that guidance is mirrored into `ai-principles.md` and related docs. No per-carrier registry was found in this pass. |
| Role per carrier (states the rule / enforces it / loads it) | Prompt-type bodies and skill frontmatter | Roles are implicit in TIED. |

### 4b. Detect change since last review

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Session-start and post-commit report of changed carriers | `tied_validate_consistency`, `tied_verify`, checklist gates | TIED covers formal YAML and tests. Prose carriers are not covered by a diff-since-audit report in this pass. |
| Acknowledgement of a change with "keeps its meaning" judgement | Checklist and evidence envelope language | Closest TIED analogue; not a per-file register. |

### 4c. Agent judges, CLI checks citations

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Agent writes audit; CLI verifies cited passages exist | Evidence envelope validation; `tied_claims_evidence_review_run` | Different subject (claims vs prose passages). Citation-existence check is a possible composable idea. |
| Findings must be fixed or deferred with a named dependency | `feedback-to-tied.md` and Kaizen operational feedback | TIED already uses deferral and feedback records. |

### 4d. Records as committed JSON beside code

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| `.principles/` maps, audits, history committed | `tied-project/` YAML, working folders | TIED records are the authority for formal tokens. A second JSON store for prose would be a new authority; **Defer**. |

## 5. Touchpoint 1 — RESOLVE

| Term | Meaning here | Disposition |
| --- | --- | --- |
| **Principle (realfast)** | A named operating rule mapped across carriers | Not a TIED token. Do not mint `[REQ-*]` from it. |
| **Member (realfast)** | One place (file section) that carries a principle | Maps to no TIED token. |
| **Finding (realfast)** | Audit result about a disagreement between members | Compare to TIED feedback, not gate failure. |
| **Audit (realfast)** | Agent judgement recorded by CLI | Not a checklist gate or `tied_verify` result. |

Claim labels used: **realfast-reported**, **target-repo-observed**, **TIED-existing**, **Recommendation-only**, **Defer**, **not_measured**.

## 6. Primary capability matrix

| # | Concern | TIED COG | Disposition | Rationale |
| --- | --- | --- | --- | --- |
| 1 | Find duplicated guidance across harness files | Manual review; prompt-type inventory | **Gap** | No automated cross-file survey in TIED for prose. |
| 2 | Detect prose drift between files | Formal YAML consistency only | **Gap** | TIED `tied_validate_consistency` covers REQ/ARCH/IMPL and detail files, not CLAUDE.md-style prose. |
| 3 | Agent judgement of agreement | Checklist-driven judgement | **Composable** | Both rely on agent judgement; realfast adds recorded state. |
| 4 | Recorded audit state | Working folders + evidence envelopes | **Tension** | Two stores would compete for truth. |
| 5 | Citation existence check | Evidence-chain profile | **Composable** | Idea only; no TIED equivalent for prose passages found. |
| 6 | Finding disposition (fix or defer) | Feedback records, deferral in checklists | **Composable** | Already present in TIED in other forms. |
| 7 | Session-start drift reporting hook | TIED hooks / gates at sponsor-chosen points | **Defer** | Client/harness infrastructure choice. |
| 8 | Gate authority | `tied_checklist_gate_validate` | **Align** (TIED keeps it) | realfast has no gate; no conflict if kept out of gate paths. |
| 9 | Trim duplicated or always-loaded guidance | Prompt-debt / context-efficiency notes | **Composable** | Compare with the prompt-debt sibling. |
| 10 | Multi-harness portability (Claude Code, Codex) | Client harness adapters | **Defer** | Vendor support is partial; no TIED action now. |
| 11 | Ruby gem dependency | Project stack | **Defer** | Adopting a Ruby CLI is a sponsor-owned infrastructure choice. |
| 12 | Writes to harness files | Authority rules in `AGENTS.md` | **Align** | Neither system is allowed to bypass TIED authority; realfast never edits harness files. |

## 7. Authority boundary

```mermaid
flowchart LR
  subgraph ext [External drift lens - reference only]
    rf[principles CLI maps and audits]
    rfAgent[Agent judges prose agreement]
  end
  subgraph harness [Harness-adjacent]
    prose[AGENTS.md, skills, prompt bodies]
  end
  subgraph core [TIED core - authority]
    yaml[REQ ARCH IMPL YAML]
    gates[checklist gates and tied_verify]
    mcp[MCP project YAML writes]
  end
  rf --> rfAgent --> prose
  prose -. proposes .-> core
  core -->|authoritative| gates
  rf -. must not write .-> yaml
```

External drift findings may propose changes to harness prose. Formal requirement or gate changes stay on the TIED core path.

## 8. Anti-patterns

| Vendor lesson | TIED risk | Remedy |
| --- | --- | --- |
| "Audit passed" as a proof signal | Treating a prose audit as gate evidence | Label as **realfast-reported**; never cite as `tied_checklist_gate_validate` outcome. |
| Two JSON stores for guidance state | Competing sources of truth | Keep prose-drift notes in working folders, not a second registry. |
| Agent-written mapping of principles to REQs | Automatic token mint from comparison prose | Forbidden here; route any REQ to `add-feature`. |
| Pasting vendor README or source into repository paths | Forbidden in Waves 1–3 | Use the stub capture and paraphrase only. |
| Installing a hook that auto-edits harness files | Unreviewed authority change | Keep any future hook read-only and sponsor-approved. |

## 9. Compose-don't-replace table

| TIED surface | Realfast mechanism | Use |
| --- | --- | --- |
| `AGENTS.md` mirror discipline | Map of carriers per principle | Compose as a checklist idea only |
| Feedback to TIED (Kaizen) | Findings with dispositions | Compose the disposition vocabulary |
| Evidence envelope | Citation check of audit passages | Compose the idea, not the envelope |
| `tied_validate_consistency` | Change detection since last audit | **Do not** replace; formal YAML stays here |
| Checklist gates | Audit result | **Do not** replace; gates keep authority |

## 10. Bounded operator recommendations (Recommendation-only)

1. **Recommendation-only:** when TIED next revises prompt-debt guidance, cite this analysis as one mechanism example for detecting prose drift across carriers; do not adopt the CLI.
2. **Recommendation-only:** if an operator wants prose drift detection, prototype it as a read-only checklist step that lists files mirroring one `AGENTS.md` rule, with no state store.
3. **Recommendation-only:** keep the `Distinct from` boundary with the prompt-debt sibling so the two documents do not repeat each other.
4. **Recommendation-only:** re-check the vendor repository at the next comparison refresh; the CHANGELOG indicates active release work.

## 11. Phased recommendations (doc-first)

| Phase | Scope | Default |
| --- | --- | --- |
| **0** | This analysis and the Wave 1 stub | Done in this pass (doc-only) |
| **1** | Optional checklist note on mirrored-rule drift | **Defer** until a sponsor requests it |
| **2** | Read-only drift survey prototype outside TIED core | **Defer**; would need `add-feature` if it touches behavior |
| **3** | Any state store, gate integration, or harness writer | **Defer**; not recommended |

No Wave 3 REQ is opened from this document.

## 12. Explicit non-adoptions

- **No** adoption of the `principles` gem or Claude Code plugin into the stdd toolchain.
- **No** new `.principles/` store and no automatic writes to `AGENTS.md`, skills, or hooks.
- **No** use of the vendor audit result as a `tied_checklist_gate_validate` or `tied_verify` substitute.
- **No** REQ, ARCH, or IMPL token mint from this comparison.
- **No** vendor README, source, or changelog body copied into repository paths.

## 13. Proof boundary

- Vendor claims are **realfast-reported**. Efficiency and adoption figures are **not_measured** in stdd.
- The repository and plugin were read through the read-only GitHub API. No target tests, hooks, or CLI commands were run (out of scope per procedure).
- TIED-side statements are **TIED-existing** only where a file in this repository was checked. Statements marked **Gap** mean "not located in this pass", not "absent by proof".
- Effectiveness of either system for drift prevention: **not_measured**.

## 14. Related documents

- [realfast-principles-repository.md](realfast-principles-repository.md) — Wave 1 stub
- [dbreunig-prompt-debt-vs-tied-agent-management.md](dbreunig-prompt-debt-vs-tied-agent-management.md) — prompt-debt sibling
- [langchain-harness-engineering-vs-tied-agent-management.md](langchain-harness-engineering-vs-tied-agent-management.md) — harness trace sibling
- [repopact-core-repository-governance-vs-tied-agent-management.md](repopact-core-repository-governance-vs-tied-agent-management.md) — governance sibling
- [methodology-composition-matrix.md](methodology-composition-matrix.md) — matrix (no row added in this pass)
- [ai-principles.md](../../tied-bundle/docs/ai-principles.md), [AGENTS.md](../../AGENTS.md)
- Working folder: `tied-project/working/DOC-REALFAST-PRINCIPLES-COMPARISON/`
