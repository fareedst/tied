# “Hide This” content-addressed trust graph × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map the **Hide This** essay’s **content-addressed unit graph**, **provable vs attributed** partition, provenance/attestation/scoring grammar to TIED as implemented in this repository—with emphasis on **making gaps queryable** in software **delivery traceability**, not adopting a universal supply-chain protocol as TIED core. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [Hide This (Google Doc)](https://docs.google.com/document/d/1t7n6JRSwjFtuxPG2HtPM5uVTYyGLqP5Sme3jblZtTjY/edit) (**Hide-This-reported**; author **not observed**) |
| **Article capture (sibling)** | [hide-this-content-addressed-trust-graph.md](hide-this-content-addressed-trust-graph.md) — metadata + TL;DR only; **full text off-repo** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-18** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Executable follow-up** | Wave 3 Phase 1 **`REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3`** — [provable-attributed-proof-boundary-compose.md](../../tied-bundle/docs/provable-attributed-proof-boundary-compose.md) |
| **Distinct from** | [Open Governance × TIED](open-governance-cannot-sense-vs-tied-agent-management.md); [Morluto REA × TIED](morluto-rea-reverse-engineering-vs-tied-agent-management.md); [HackerNoon observability contract CI × TIED](hackernoon-observability-contract-ci-vs-tied-agent-management.md); [Netflix ontology × TIED](netflix-ontology-driven-observability-vs-tied-agent-management.md); [Anthropic formal verification × TIED](anthropic-llm-formal-verification-vs-tied-agent-management.md); [Traefik harness/platform × TIED](traefik-harness-platform-vs-tied-agent-management.md) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [quality-assurance vocabulary](../../tied-project/vocab/quality-assurance.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [working-artifact-placement.md](../../tied-bundle/docs/working-artifact-placement.md), [tied-methodology-evaluation-framework.md](../tied-methodology-evaluation-framework.md) |

---

## Executive summary

The **Hide This** essay (**Hide-This-reported**) argues that software and supply-chain systems fail when **absence of examination passes as examination** — silent lockfile drift, unreviewed transitive dependencies, binaries without matching source, unaudited axioms. Its response is a **content-addressed graph** that binds byte-level identity to **attributed** judgments, with a rigid rule: **provable metadata** (hashes, integrity, signature validity) must never be confused with **attributed** claims (reviews, scores, identity reputation). Scores are **coverage** summaries from **swappable walker** programs, not safety verdicts.

TIED’s center of gravity is **methodology traceability for agent-driven software change** in implementation repos: `[REQ-*]` → `[ARCH-*]` → `[IMPL-*]` with **essence_pseudocode**, checklist gates, MCP writes to **`tied-project/`** YAML, **`tied_validate_consistency`**, optional **`tied_verify`**, LEAP, sponsor **consequence ladder**, and explicit **`not_measured`** labeling. TIED makes **declared intent and test-backed claims** inspectable within **delivery scope**; it is **not** a federated Sigstore/Nix attestation substrate for every transitive artifact.

**Compose-don’t-replace:** Treat the essay’s **unknown axiom** and **“never reviewed”** nodes as literacy for what TIED **does not** cryptographically prove (vendor models, unaudited deps, outreach-only comparisons). Use TIED’s **provable vs attributed** analog — schema validation vs verify-derived status vs sponsor judgment — to keep **gates** authoritative. Do **not** replace **`tied_checklist_gate_validate`** with graph scores or reviewer counts.

| Center of gravity | Hide This essay | TIED (stdd) |
| --- | --- | --- |
| Primary subject | Universal supply-chain trust graph grammar | REQ/ARCH/IMPL + tests + gates for **shipped behavior** |
| Provable layer | Content hashes, Merkle closure, sig validity | Git commits, lint_yaml, index graph consistency |
| Attributed layer | Reviews, identities, walker scores | Sponsor approval, token semantics, checklist adherence |
| Silent gap | Unreviewed dep indistinguishable from reviewed | Missing PRELOAD, skipped gates, outreach without evidence |
| Score | Coverage walker over graph | Token coverage / verify — **not** product safety |
| Adoption | Nix/Guix seed; federated issuers | Client repos + `tied-install`; methodology in `tied-bundle/` |
| AI angle | Audit labor bottleneck; diversity | Harness tools; adversarial inquiry when enrolled — **Defer** graph |

---

## Source summary (Hide This claims only)

From sibling [stub](hide-this-content-addressed-trust-graph.md) (themes **Hide-This-reported**; read essay at source URL for wording).

- **Trust ceiling:** Systems cannot force trust; they can surface **missing** guarantees as first-class facts.
- **Partition:** Provable (hash, integrity, structure in hash, sig validity, transparency log order) vs attributed (judgments, identity binding, fitness claims).
- **Silence:** xz, Heartbleed, left-pad, science reproducibility cited as **invisible gap** failures — **Hide-This-reported**.
- **Units:** Declared grain parameter; hermetic closure; leaky units with ambient deps forbidden.
- **Provenance:** Entity/activity alternation; reference mandatory, reproduction optional; roots typed **unknown** when honest.
- **Attestation:** Hash-global join for reviews; scoped contracts; non-monotonic “clean as of”; reviews-of-reviews.
- **Identity:** OIDC/Sigstore/DID patterns; verifiable origin only; weight by chosen trust roots, not headcount.
- **Scoring:** Exposure-weighted coverage; decomposable; carry walker id; forkable to avoid lens monopoly.
- **Risks:** Default walker gravity; visibility without gating; correlated AI auditors.
- **Adoption path:** Functional distro graphs first; AI company as **bootstrapper** not owner — **Hide-This-reported**.

---

## Relationship to sibling comparisons

| Sibling | What it owns | This document owns |
| --- | --- | --- |
| [Open Governance × TIED](open-governance-cannot-sense-vs-tied-agent-management.md) | Organizational **sensing** and odourless board harm | **Artifact graph** provable/attributed split and supply-chain **gap visibility** |
| [Morluto REA × TIED](morluto-rea-reverse-engineering-vs-tied-agent-management.md) | REA investigation MCP for brownfield code | **Greenfield protocol essay** for forward provenance — not REA engagement |
| [HackerNoon observability × TIED](hackernoon-observability-contract-ci-vs-tied-agent-management.md) | Service telemetry contracts in CI | **Build/input provenance** and attestation pooling — not K8s manifests |
| [Netflix ontology × TIED](netflix-ontology-driven-observability-vs-tied-agent-management.md) | Ops RDF identity flywheel | Federated **attribution** over shared hash **grammar** — different domain |
| [Anthropic FV × TIED](anthropic-llm-formal-verification-vs-tied-agent-management.md) | Theorem-style proofs | Social attestation + identity — **complementary tension**, not replacement |
| [Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md) | Harness vs platform seam | Whether **substrate owner** recentralizes trust — essay warns AI vendor chokepoint |

---

## Harness lessons → TIED agent management

### Provable vs attributed discipline

| Hide This pattern | TIED surface | Notes |
| --- | --- | --- |
| Never dress review as hash fact | REQ/ARCH/IMPL labels vs test logs | **Align** — separate claim classes |
| `tied_validate_consistency` as “proven” | YAML schema + token graph | **Tension** — structure ≠ behavior |
| IMPL pseudo-code as contract | Attributed intent; tests approach proof | **Align** TDD loop |
| Review pools on content id | One IMPL block ↔ one REQ set | **Composable** metaphor |

### Silent gaps (unreviewed looks reviewed)

| Hide This pattern | TIED surface | Notes |
| --- | --- | --- |
| No review attached | Skipped gate, sparse tracker | **Composable** with Open Governance mercaptan |
| Unknown origin axiom | Brownfield without EASAR/REA | **Gap** — client engagement choice |
| Unaudited transitive dep | `package.json` / lockfile not TIED core | **Defer** client SBOM |
| Agent ships unexamined dep graph | Sponsor scope, costly choice | **Align** ladder |

### Provenance vs reproducibility

| Hide This pattern | TIED surface | Notes |
| --- | --- | --- |
| Chain without re-run | Git history + working evidence | **Composable** |
| Hermetic build unit | CI in client; not universal in METH | **Defer** |
| LEAP when code ≠ IMPL | Stack repair as provenance of **intent** | **Align** |

### Attestation, identity, scoring

| Hide This pattern | TIED surface | Notes |
| --- | --- | --- |
| Scoped audit claim | Adversarial inquiry when enrolled | **Composable** |
| Single model auditor | Harness model choice only | **Gap** for graph protocol |
| Walker score 4.2 without W | Checklist “green” without receipts | **Tension** anti-pattern |
| Forkable scorer | Client override of gates — **forbidden** for core | **Tension** — gates not forkable |

---

## Touchpoint 1 — RESOLVE

| Essay term | TIED preferred term / surface | Disposition |
| --- | --- | --- |
| **Unit** | Module boundary, binding inventory unit | **Composable** |
| **Provable metadata** | lint_yaml, graph consistency, test output | **Tension** (scoped) |
| **Attributed metadata** | REQ semantics, sponsor sign-off, observations | **Align** |
| **Axiom / unknown origin** | Brownfield baseline, `not_measured` | **Composable** |
| **Attestation** | Gate receipt, evidence envelope | **Composable** |
| **Walker score** | verify-derived status when enrolled | **Tension** |
| **Trust root** | `TIED_BASE_PATH`, sponsor charter | **Align** |
| **Hermetic unit** | Module validation mandate | **Partial align** |
| **Federated issuer** | Methodology bundle vs project YAML | **Composable** |

### Disposition key

| Disposition | Meaning |
| --- | --- |
| **Align** | TIED already encodes the intent for **software delivery** scope. |
| **Composable** | Combine literacy or doc patterns without equivalence. |
| **Tension** | Partial overlap; proof boundary required. |
| **Gap** | Essay emphasis outside TIED core. |
| **Defer** | Client supply-chain infra, Sigstore/Nix fleet, vendor graph product. |

### Claim labeling

- Essay claims: **Hide-This-reported**
- TIED behavior cited: **TIED-existing**
- Suggestions below: **Recommendation-only**
- Unscoped experiments: **`not_measured`**

---

## Primary capability matrix

| Concern | Hide This COG | TIED COG | Disposition | Rationale |
| --- | --- | --- | --- | --- |
| Content-addressed identity | Global hash namespace | Git + file paths in repo | **Composable** | Scoped to VCS |
| Hermetic dependency closure | Unit hash incorporates deps | Client builds; module boundaries | **Defer** / **Partial** |
| Provenance chain to deploy | Full graph to runtime | Working folders + git | **Gap** |
| Review pooling | One review per hash | One IMPL/test set per REQ | **Composable** |
| Unknown origin visible | Typed axiom node | Brownfield / outreach honesty | **Align** literacy |
| Provable vs attributed rule | Cardinal safety property | Proof boundary docs + gates | **Align** |
| Scoring = coverage | Walker programs | Token/checklist metrics | **Tension** |
| Identity-bound attestation | OIDC/Sigstore | Sponsor/reviewer branch | **Composable** |
| AI audit diversity | Multiple independent auditors | Adversarial inquiry optional | **Defer** |
| Default lens monopoly | Soft power of scorer | Checklist defaults | **Tension** |
| Nix/Guix seed graph | Functional distro | Not TIED install core | **Defer** |
| Agent as graph producer | Fast dep graphs | Harness executes tools | **Composable** |
| Federated attribution | Plural issuers | bundle vs project YAML | **Composable** |
| Effectiveness proof | Protocol narrative | Evaluation charter | **not_measured** |

---

## Authority boundary

```mermaid
flowchart TB
  subgraph supplyPlane [Supply-chain graph Hide-This-reported]
    nix[Nix Guix derivations]
    sig[Sigstore in-toto SLSA]
    sbom[Transitive SBOM scores]
    vendor[Vendor model artifacts]
  end
  subgraph harnessAdj [TIED harness adjacent]
    skills[Skills comparisons PRELOAD]
    browser[Read-only external fetch]
    agentTools[Agent shell MCP tools]
    htol[HTOL Kaizen observations]
  end
  subgraph tiedCore [TIED platform adjacent core]
    yamlMcp[TIED YAML MCP tied-project]
    gates[checklist gates tied_verify]
    pseudo[IMPL essence_pseudocode]
    tests[Unit composition E2E TDD]
    sponsor[sponsor consequence ladder]
  end
  operator[Sponsor reviewer agent]
  operator --> skills
  operator --> browser
  operator --> agentTools
  operator --> yamlMcp
  yamlMcp --> gates
  gates --> tests
  pseudo --> tests
  tests --> sponsor
  nix -.->|not gate truth| gates
  sig -.->|not REQ graph| yamlMcp
  sbom -.->|unreviewed dep| gates
  vendor -.->|opaque blob| tests
  htol -.->|advisory only| gates
```

Universal **supply-chain proof layers** sit **outside** TIED’s authoritative core. TIED clients may **compose** “unknown origin” and “no review attached” literacy while keeping **REQ graph truth**, **MCP base path discipline**, and **gates** on the checklist plane.

---

## Anti-patterns (Hide This lessons → TIED risk)

| Risk | Symptom | TIED-oriented remedy |
| --- | --- | --- |
| Attributed rendered as proven | “YAML validates so behavior is correct” | Tests + **`tied_verify`** when enrolled; proof boundary labels |
| Silent unreviewed transitive | Green agent session, unaudited deps | Sponsor scope; **costly choice** on dependency changes |
| Headline score hides worst link | Single checklist % | Gate receipts per step; decompose blockers |
| Walker monopoly | Only default checklist interpreted | Sponsor charter; **not** fork gates |
| Pasting vendor article into repository paths | Full Google Doc in `docs/comparisons/` | Wave 1 stub + TL;DR only ([stub policy](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)) |
| Graph score = implement-complete | External coverage metric | **`tied_checklist_gate_validate`** |
| AI as sole attester | Chat approval without commands | Executable evidence matrix |
| Comparison mints REQ | Tokens in markdown | **`add-feature`** only |
| Substrate owner chokepoint | Vendor-owned trust grammar | **`tied-bundle/`** read-only refresh; project YAML in client |

---

## Compose-don’t-replace table

| Tune with Hide This-inspired practice | Keep TIED authority |
| --- | --- |
| Name **unknown** brownfield axioms in CITDP | Scope to delivery; REA/EASAR via engagement |
| “No review attached” on outreach DOCs | Honest tracker **blocked** pre_implementation |
| Provable vs attributed in sponsor briefings | **`tied_validate_consistency`** ≠ product proof |
| Client Nix/SBOM attestation (if enrolled) | Does not replace IMPL + tests |
| Diversity of human/model review (client) | Adversarial inquiry **advisory** when enrolled |
| Read-only comparison skill receipts | No vendor body in repo |
| Exposure-weighted risk language | Sponsor **consequence ladder** for costly deps |

---

## Bounded operator recommendations (Recommendation-only)

1. **Partition claims in every handoff** — Separate **TIED-existing** graph/consistency results from **sponsor-attributed** judgments and **Hide-This-reported** supply-chain ideas.
2. **Type the axiom** — For brownfield work, record what was **asserted-root** (pinned toolchain, sponsor baseline) vs **`not_measured`** vs unknown vendor blobs.
3. **Do not import Walker scores** — External coverage metrics must not substitute checklist gates or verify-derived status.
4. **Pair essays** — Read [Open Governance × TIED](open-governance-cannot-sense-vs-tied-agent-management.md) for **organizational** invisibility; this doc for **artifact graph** invisibility.
5. **Supply-chain tools stay client-scoped** — Sigstore/Nix/SBOM integration belongs in **client CI** or scoped REQ — not Wave 1–2 comparison minting.
6. **Capture method** — Google Doc: read-only fetch or sponsor tab; store [evidence receipt](../../tied-project/working/DOC-HIDE-THIS-CONTENT-ADDRESSED-TRUST-COMPARISON/evidence/url-fetch-receipt.md) themes only.

---

## Phased recommendations (doc-first)

| Phase | Action | Status |
| --- | --- | --- |
| **0** | Wave 1 stub + this analysis + git allowlist + DOC working folder | **Done** (2026-11-18) |
| **1** | [provable-attributed-proof-boundary-compose.md](../../tied-bundle/docs/provable-attributed-proof-boundary-compose.md) + checklist + OGS pair-read | **Implemented** ([REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3](../../tied-project/requirements/REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3.yaml)) |
| **2** | [methodology-composition-matrix.md](methodology-composition-matrix.md) row: supply-chain graph vs TIED trace plane | **Defer** |
| **3** | Client REQ for SBOM/attestation hooks in verify pipeline | **OutOfScope** unless **`add-feature`** |
| **4** | Vocab RECORD (`provable_metadata`, `attributed_metadata` as delivery metaphor) | **Defer** |

### Wave 3 handoff (no YAML from this skill)

| Initiative | Change class | Promotion path |
| --- | --- | --- |
| Provable vs attributed operator checklist | doc-only | `non-tied-plan` / bundle doc compose |
| SBOM gate before merge (client) | REQ-behavior | **`add-feature`** → **`build-plan`** in **client** repo |
| Universal trust graph adoption | — | **Explicit non-adoption** (below) |

---

## Explicit non-adoptions

- **Hide This** essay as authoritative TIED methodology source
- Universal content-addressed trust graph as replacement for **REQ/ARCH/IMPL** token graph
- Sigstore/in-toto/SLSA fleet as mandatory TIED install prerequisite
- Reviewer-count or graph **walker score** as **`tied_verify`** substitute
- AI vendor as **substrate owner** for TIED methodology (`tied-bundle/` remains refreshable methodology)
- Minting `[REQ-*]` / `[ARCH-*]` / `[IMPL-*]` from this comparison prose
- Treating git commit hashes as full **hermetic unit closure** for all agent-produced artifacts
- Storing the Google Doc body in repository paths

---

## Proof boundary

- Essay claims are **Hide-This-reported**; author identity and publication date **not observed** in stub capture.
- TIED surfaces cited describe **TIED-existing** behavior at authoring time; composability does not deploy a trust-graph product in stdd.
- Wave 3 behavior changes require normal TIED workflows (**add-feature**, **build-plan**, LEAP, tests)—not comparison markdown alone.
- Full essay is **not** stored in-repo; analysis authored from off-repo read (receipt in working folder). No supply-chain or attestation runtime experiments (**`static_only`**).
- Wave 3 Phase 1 doc-compose: **`REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3`** — run **`tied_validate_consistency`** after further project YAML edits.

---

## Related documents

- [Article capture (sibling)](hide-this-content-addressed-trust-graph.md)
- [External three-wave comparison template](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- [Working plan](../../tied-project/working/DOC-HIDE-THIS-CONTENT-ADDRESSED-TRUST-COMPARISON/PLAN-refine-pass1.md)
- [URL fetch receipt (themes only)](../../tied-project/working/DOC-HIDE-THIS-CONTENT-ADDRESSED-TRUST-COMPARISON/evidence/url-fetch-receipt.md)
- [Open Governance × TIED (sibling)](open-governance-cannot-sense-vs-tied-agent-management.md)
- [Morluto REA × TIED (sibling)](morluto-rea-reverse-engineering-vs-tied-agent-management.md)
- [HackerNoon observability × TIED (sibling)](hackernoon-observability-contract-ci-vs-tied-agent-management.md)
- [Traefik harness/platform × TIED (sibling)](traefik-harness-platform-vs-tied-agent-management.md)
- [Agent req implementation checklist](../../tied-bundle/docs/agent-req-implementation-checklist.md)