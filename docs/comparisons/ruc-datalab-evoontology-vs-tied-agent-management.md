# EvoOntology × TIED agent management

| Field | Value |
| --- | --- |
| **Purpose** | Map EvoOntology's **self-evolving, workload-grounded ontology layer with gated versioning** to TIED in this repository — emphasis on **agent-management and evidence gating**, not product adoption or certification. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [ruc-datalab/EvoOntology](https://github.com/ruc-datalab/EvoOntology) (RUC DataLab, MIT; `master` @ `607879b7`, 2026-11-25); paper [arXiv 2609.15779](https://arxiv.org/abs/2609.15779) |
| **Article capture (sibling)** | [ruc-datalab-evoontology.md](ruc-datalab-evoontology.md) — read-only; **reference only** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-26** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Executable follow-up** | None scoped. Wave 3 candidates in §11 are **Defer** until a sponsor scopes them. |
| **Distinct from** | [open-ontologies-repository-vs-tied-agent-management.md](open-ontologies-repository-vs-tied-agent-management.md) owns the **RDF/OWL engine** (triple store, reasoner, Lean certificates, plan/apply lifecycle). This document owns the **data-agent semantic layer that evolves from execution trajectories** under a Parent/Candidate evaluation gate. [veronika-heimsbakk-ai-generated-ontologies-vs-tied-agent-management.md](veronika-heimsbakk-ai-generated-ontologies-vs-tied-agent-management.md) owns **meaning ownership** for LLM-generated ontologies. Neither is re-analyzed here. |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist](../../tied-bundle/docs/agent-req-implementation-checklist.md), [harness-trace-observation-loop](../../tied-bundle/docs/harness-trace-observation-loop.md), [sponsor-agent-relationship](../../tied-project/vocab/sponsor-agent-relationship.md), [methodology-composition-matrix](methodology-composition-matrix.md) |

---

## 1. Executive summary

**Vendor center of gravity:** a data-agent **semantic layer** — Terms, Mappings, Constraints, and Evidence — that is built from a workload, queried on demand through MCP tools, and revised from recorded trajectories. Each revision is a **Candidate** that is published only if a paired evaluation against its **Parent** shows a reproducible gain. The mechanism is named "gated versioning" in the upstream README (**EvoOntology-reported**).

**TIED center of gravity:** governance of **requirements, architecture, and implementation records** (REQ/ARCH/IMPL YAML), checklist gates, evidence envelopes, and sponsor-controlled LEAP proposals. Agents may observe and propose; TIED state changes through gates and MCP writes.

**Overlap:** both systems insist that an agent-generated change becomes durable only after an external check. EvoOntology's check is a benchmark-style Parent/Candidate evaluation. TIED's check is checklist gates, `tied_verify`, and sponsor approval.

**Compose-don't-replace:** EvoOntology's ideas (targeted, attributable updates; retrieve-only-what-is-needed; explicit Incomplete state) can tune **harness-adjacent** TIED surfaces. TIED gate authority, MCP-only YAML writes, and sponsor decisions remain on the TIED plane. EvoOntology's self-evolving state is **not** a TIED artifact and should not be written into REQ/ARCH/IMPL truth directly.

**Disposition summary:** **Composable** for retrieve-on-demand and gated publish; **Tension** for autonomous evolution of semantic state; **Gap** for a runtime semantic-retrieval layer in TIED; **Defer** for plugin install, benchmark adapters, and the paper's reported performance.

---

## 2. Source summary (EvoOntology claims only)

- **EvoOntology-reported:** "first self-evolving ontology layer for data agents", bridging the agent–data gap over tables, files, and databases.
- **EvoOntology-reported:** Ontology Layer exposed via MCP tools; compatible with Claude Code and Codex plugins.
- **EvoOntology-reported (README table; paper Tables 2, 8 and Figure 3 readings):**

| Benchmark | ReAct without Ontology Layer | Initial Ontology Layer | EvoOntology | Gain over ReAct |
| --- | ---: | ---: | ---: | ---: |
| DDR-Bench (10-K), Trajectory-Wise | 69.5 | 81.8 | 89.5 | +20.0 |
| InsightBench, Insight | 53.2 | 54.0 | 54.2 | +1.0 |
| BIRD, Execution Accuracy | 63.6 | 68.7 | 72.4 | +8.8 |

  These numbers are the vendor's four-backbone analysis subset. **Not re-run and not TIED evidence.** TIED effectiveness for this pattern is `not_measured`.

- **target-repo-observed:** Ontology layer state lives under a `.evoontology/` workspace with `versions/`, `trajectories/`, and `evolution/run_N/` records; lifecycle rules are documented in `docs/architecture.md`.
- **target-repo-observed:** The `build-ontology` skill instructs the builder not to invent alternative semantic object structures and requires dataset access and evaluation boundaries to be respected.
- **target-repo-observed:** The Claude Code plugin registers a SessionStart hook that runs a bundled launcher script. Install-time review is required before any operator adopts the plugin.

---

## 3. Relationship to sibling comparisons

| Sibling | What it owns | What this document does not repeat |
| --- | --- | --- |
| [Open Ontologies](open-ontologies-repository-vs-tied-agent-management.md) | Engine: RDF/OWL store, reasoner, plan/apply lifecycle, Lean certificates | Triple-store and certificate analysis. EvoOntology has no RDF engine in scope here. |
| [Heimsbakk](veronika-heimsbakk-ai-generated-ontologies-vs-tied-agent-management.md) | Meaning ownership for LLM-generated ontologies | Ownership of semantic meaning. EvoOntology's evaluation is task-performance based, not essay-level meaning review. |
| [Netflix ontology-driven observability](netflix-ontology-driven-observability-vs-tied-agent-management.md) | Ontology as observability vocabulary | Observability use. |
| [NVIDIA Auto-Ontology](nvidia-auto-ontology-vs-tied-agent-management.md) | Automated ontology construction (non-tied plan track) | Construction pipeline detail. This document covers the **evolution** loop and its gate. |

---

## 4. Harness lessons → TIED agent management

### 4.1 Gated versioning and Parent/Candidate evaluation

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Publish a Candidate only when paired evaluation beats its Parent | Checklist gates, `tied_verify`, `tied_checklist_gate_validate` | **Composable.** TIED gates check implement-complete evidence, not task-score deltas. Do not claim a TIED equivalent of the vendor's benchmark gain. |
| Incomplete state retains Parent and does not publish | `pre_implementation` / blocked gate states in tracker YAML | **Align in spirit.** A blocked gate must not be reported as success. |

### 4.2 Targeted, attributable updates

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Diagnose, attribute to a layer (Content / Tool / Schema), then patch locally | [harness-trace-observation-loop](../../tied-bundle/docs/harness-trace-observation-loop.md) and feedback capture | **Composable.** Observations route to LEAP proposals; they do not auto-mint tokens. |
| Frozen round budget and frozen evaluation boundary | Working-folder evidence and test-strategy records | **Gap** in explicit budget freezing for doc-only work. Recorded as a Wave 3 candidate only. |

### 4.3 Retrieve-on-demand access

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Compact manifest, detailed records fetched on demand | `yaml_index_filter`, `yaml_detail_read`, `yaml_detail_read_many` (tied-yaml MCP) | **Align in pattern.** TIED already keeps index and detail separate. |

---

## 5. Touchpoint 1 — RESOLVE

### 5.1 Vocabulary table

| EvoOntology term | TIED canonical term | Layer | Disposition |
| --- | --- | --- | --- |
| Ontology Layer (versioned `ontology_vN`) | No direct equivalent; closest is REQ/ARCH/IMPL YAML truth plus detail files | Content | **Gap** — TIED does not version a semantic data layer |
| Content / Schema / Tool layers | Vocabulary layer, `tied-project/vocab/*`, MCP tool surface | Methodology | **Tension** — different scope |
| Trajectory | Harness trace / feedback observation | Evidence | **Composable** |
| Candidate / Parent / Accept / Reject / Incomplete | Gate states, LEAP proposal approve/reject, checkpoint | Process | **Composable** as vocabulary only |
| EvaluationGate (GT or LLM Judge) | Verify gates and independent assessment | Quality | **Tension** — TIED does not use LLM-judge as proof |

### 5.2 Claim labeling

- Vendor performance numbers: **EvoOntology-reported**.
- Repository structure and code paths: **target-repo-observed**.
- TIED effectiveness of any adopted idea: **`not_measured`**.

---

## 6. Primary capability matrix

| # | Concern | TIED COG | Disposition | Rationale |
| --- | --- | --- | --- | --- |
| 1 | Workload-grounded semantic layer | Vocabulary + detail YAML | **Gap** | TIED has no runtime data-semantic layer. Scope is outside TIED core. |
| 2 | Retrieve only needed semantics per step | tied-yaml MCP index/detail split | **Composable** | Same retrieval discipline; different artifact type. |
| 3 | Gated publish of a changed artifact | Checklist gates and verify | **Composable** | Gate authority stays with TIED; no task-score gate. |
| 4 | Autonomous self-evolution of state | LEAP proposals with sponsor approval | **Tension** | Autonomy conflicts with TIED's no-auto-mint rule. Keep EvoOntology-style evolution out of YAML truth. |
| 5 | Trajectory recording at tool-call granularity, no chain-of-thought | Harness trace observation | **Composable** | Matches TIED's observation-without-reasoning posture. |
| 6 | Parent/Candidate benchmark evaluation | Verify, scoped analysis, test strategy | **Defer** | Requires a benchmark harness TIED does not ship. |
| 7 | LLM Judge as evaluator | Independent assess and claims-evidence review | **Tension** | TIED keeps judge output out of proof claims unless independently assessed. |
| 8 | Evolution state in a versioned store | Git + working folders + evidence envelopes | **Composable** | Use git history rather than a parallel store. |
| 9 | Plugin marketplace install + SessionStart hook | Client install and approval | **Defer** | Install-time supply-chain review required first. |
| 10 | Benchmark adapters (BIRD, DDR-10K, InsightBench) | Not in TIED scope | **Defer** | Vendor-specific. |
| 11 | Frozen split and validation reserve | Quality assurance and test adequacy | **Composable** | Same principle as TIED test-adequacy checks. |
| 12 | Human-readable explorer for layers | Visualization skills | **Defer** | Product feature. |

---

## 7. Authority boundary

```mermaid
flowchart LR
  subgraph ext [External evolution loop]
    traj[Trajectories]
    cand[Candidate patch]
    evalg[Parent vs Candidate evaluation]
  end
  subgraph harness [Harness-adjacent]
    obs[Observation capture]
    proposal[LEAP proposal draft]
  end
  subgraph tied [TIED core authority]
    gates[Checklist gates and verify]
    mcp[MCP YAML writes]
    sponsor[Sponsor approval]
  end
  traj --> cand --> evalg
  evalg -.->|Reference only| obs
  obs --> proposal --> sponsor
  sponsor --> gates --> mcp
```

**Rule:** no edge from the external evolution loop directly into `mcp` or project YAML. Evolution output enters TIED only as a proposal reviewed by a sponsor.

---

## 8. Anti-patterns

| Vendor lesson | TIED risk | Remedy |
| --- | --- | --- |
| Self-evolving state updated after each run | Autonomous mutation of REQ/ARCH/IMPL truth | Route through LEAP proposals and sponsor approval. |
| Benchmark gain reported as a single headline number | Vendor metric read as TIED effectiveness | Label **EvoOntology-reported**; record TIED effect as `not_measured`. |
| Retrieve-on-demand treated as a substitute for source-of-truth review | Stale detail files presented as current | Pair retrieval with validation gates. |
| Plugin SessionStart hook installed without review | Hidden execution at session start | Review hook and launcher before install; treat as **Defer** for TIED clients. |
| Pasting upstream README or docs into repository paths | Copyright and staleness | Keep Wave 1 stub and Wave 2 paraphrase only. See the template anti-pattern "Pasting vendor article into repository paths". |

---

## 9. Compose-don't-replace table

| TIED surface | External idea | Decision |
| --- | --- | --- |
| Harness trace observation loop | Trajectory recording at tool-call granularity | **Compose** (observation only) |
| tied-yaml MCP retrieval | Compact manifest plus on-demand detail | **Compose** (pattern only) |
| Checklist gates and verify | Parent/Candidate publish gate | **Keep TIED authority**; do not replace with benchmark scores |
| LEAP proposal queue | Autonomous candidate patches | **Keep TIED authority**; proposals only |
| Vocabulary layer | Content / Schema / Tool layers | **Defer** — different scope; no vocab RECORD |

---

## 10. Bounded operator recommendations (Recommendation-only)

1. **Recommendation-only:** Read the upstream `docs/architecture.md` before any operator discussion of the evolution gate. Do not paste it into TIED.
2. **Recommendation-only:** If a TIED client wants this plugin, review the SessionStart hook and launcher first, and pin a commit SHA rather than tracking `master`.
3. **Recommendation-only:** When citing EvoOntology performance in sponsor material, always attach the label **EvoOntology-reported** and the four-backbone caveat.
4. **Recommendation-only:** Keep autonomous evolution out of REQ/ARCH/IMPL YAML. Use LEAP proposals for any semantic change TIED should consider.
5. **Recommendation-only:** Do not add a benchmark adapter to TIED for this comparison alone.

---

## 11. Phased recommendations (doc-first)

| Phase | Item | Class | Default |
| --- | --- | --- | --- |
| 0 | This document and the Wave 1 stub | Doc-only | **Done** on build-plan (uncommitted until close-out) |
| 1 | Cross-link from the methodology composition matrix | Doc-only, costly | **Defer** — sponsor decision |
| 2 | Vocabulary note on gated publish vs benchmark gate | Doc-only | **Defer** — no vocab RECORD |
| 3 | Harness trace pattern for Parent/Candidate evidence | Skill or doc compose | **Defer** — Wave 3 candidate |
| 4 | Frozen-budget record for doc-only outreach | REQ-behavior | **Defer** — requires `add-feature` if pursued |

No phase in this table mints a REQ token.

---

## 12. Explicit non-adoptions

- No adoption of EvoOntology as a TIED dependency, plugin, or MCP server.
- No import of EvoOntology's benchmark adapters, evaluation harness, or trajectory format.
- No claim that TIED gates are equivalent to the vendor's Parent/Candidate evaluation.
- No use of LLM Judge output as TIED proof.
- No mirroring of the upstream README, USAGE guide, or plugin skill text into repository paths.

---

## 13. Proof boundary

- **Read-only.** No target tests, benchmarks, or plugin code were executed. Evidence used read-only GitHub API calls and the files listed in `evidence/url-fetch-receipt.md`.
- **Vendor metrics** are **EvoOntology-reported** and are not TIED effectiveness.
- **TIED effectiveness** for any idea here is `not_measured`.
- **Gate state:** no `tied_checklist_gate_validate` success is claimed. Any checklist result belongs to the working folder tracker.
- **No REQ/ARCH/IMPL mint** from this analysis.

---

## 14. Related documents

- [ruc-datalab-evoontology.md](ruc-datalab-evoontology.md) — Wave 1 capture (stub)
- [open-ontologies-repository-vs-tied-agent-management.md](open-ontologies-repository-vs-tied-agent-management.md) — sibling ontology engine analysis
- [veronika-heimsbakk-ai-generated-ontologies-vs-tied-agent-management.md](veronika-heimsbakk-ai-generated-ontologies-vs-tied-agent-management.md) — meaning ownership
- [harness-trace-observation-loop](../../tied-bundle/docs/harness-trace-observation-loop.md)
- [agent-req-implementation-checklist](../../tied-bundle/docs/agent-req-implementation-checklist.md)
- [external-service-three-wave-comparison-template](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- [methodology-composition-matrix](methodology-composition-matrix.md)
- Working folder: [DOC-EVOONTOLOGY-TIED-COMPARISON](../../tied-project/working/DOC-EVOONTOLOGY-TIED-COMPARISON/PLAN-refine-pass1.md)
