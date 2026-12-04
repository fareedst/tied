# Code understanding presentation catalog (stdd reference client)

**Primary responsibility:** Inventory how this repository **presents** understanding of **implementation code** and the **`tied-project/`** corpus—generated **formats**, typical **content**, **style** rules, mapping to **TIED records**, and **consumer** channels.

**Audience:** Sponsors, agents, assessors, and methodology maintainers on the **stdd** TIED store; patterns apply to other post-`tied-install` clients unless labeled store-only.

**Status:** Reference catalog (`@non-tied-build`, 2026-12-04). **Does not mint** REQ/ARCH/IMPL tokens. Existing tokens cited as **[REQ-…]** reference only.

**Proof boundary:** This document describes **available surfaces** and **claim classes**; it is not a `tied_verify` outcome and does not certify that any comprehension artifact is complete or correct for your engagement.

**Implementation queue:** Prioritized dogfood and generator work lives in [IMPLEMENTATION-BACKLOG.md](./IMPLEMENTATION-BACKLOG.md) ([REQ-TIED_VISUALIZATION_REPORT_BACKLOG](../../requirements/REQ-TIED_VISUALIZATION_REPORT_BACKLOG.yaml) reference only).

---

## 1. Executive summary

TIED separates **authority** from **presentation**:

| Role | What decides obligation truth | Typical presentation |
| --- | --- | --- |
| **Authority** | Project indexes, tests, checklist gates, **`tied_verify`** when enrolled | Index `status`, gate receipts, envelope blocking paths |
| **Compose / orient** | Source graph, corpus graph, EDPC SCM, sponsor Markdown | Receipts, maps, Mermaid hubs, CAM renders |

**Center of gravity:** Implementation understanding for **scoped change** flows **REQ → ARCH → IMPL pseudo-code → tests** ([AGENTS.md](../../../AGENTS.md)). Graphs and EDPC answer “what is connected?” and “what do we believe?”—they do **not** replace gates.

**Where artifacts live:** [working-artifact-placement.md](../../../tied-bundle/docs/working-artifact-placement.md) — committed `tied-project/working/` vs regenerable `tied-bundle/working/` vs local `tied-bundle/reports/` (store exemplar).

---

## 2. Understanding layers

| Layer | Mechanism | Format (typical) | What it presents | What it does **not** prove |
| --- | --- | --- | --- | --- |
| **Code structure** | `tied_source_graph_*` MCP | `source-graph-receipt.v1`, `source-graph-index.v1` JSON | TS/JS symbols, import/call edges, directory clusters, trace | Runtime behavior, dynamic dispatch, non-TS languages |
| **TIED corpus structure** | `tied_corpus_graph_*` MCP | `corpus-graph-receipt.v1`, `corpus-graph-index.v1` JSON | REQ/ARCH/IMPL nodes, detail paths, reference edges | REQ satisfaction, test pass, semantic correctness of refs |
| **Methodology inheritance** | Merged MCP read (`yaml_index_read`, `yaml_detail_read`, `tied://` resources) | YAML + Markdown detail | Methodology ∪ project token graph (**read-only** `tied-bundle/` in clients) | Client-specific obligation unless in `tied-project/` |
| **Logic sketch** | IMPL `essence_pseudocode` + `pseudocode_validate` / `pseudocode_analyze` | Sidecar `.md`; `pseudocode-analysis-report.v1` JSON | Parsed blocks, contracts, Layer C gate diagnostics | Full behavioral coverage before tests |
| **Brownfield choreography** | EDPC / EASAR MCP + SCM shell | YAML + JSON under `working/.../evidence/edpc/` | Claims ledger, publish manifest, inventory receipts | Implement-complete on REQ tracks |
| **Binding / module map** | `binding_inventory_validate`, scoped analysis | JSON receipts / reports | Composition edges between units | UI/runtime integration without composition tests |
| **Tests + verify** | Test suites, **`tied_verify`**, **`tied_validate_consistency`** | stdout, manifest paths, index updates | Obligation status when verification-gated | Architecture aesthetics, advisory graph layout |

**Static proof boundaries (cite in engagements):**

- Source graph: `PROOF_BOUNDARY` in [mcp-server/src/source-graph/types.ts](../../../mcp-server/src/source-graph/types.ts).
- Corpus graph: `PROOF_BOUNDARY` in [mcp-server/src/corpus-graph/types.ts](../../../mcp-server/src/corpus-graph/types.ts).

**EDPC claim classes** vs **`tied_verify`:** [edpc-comprehension.md](../../vocab/edpc-comprehension.md) § REQ/IMPL status — index `status` is **Declared** only unless paired with verify receipts.

### Four-plane model

```mermaid
flowchart TB
  subgraph codePlane [Code plane]
    src[TS_JS source]
    sg[source_graph receipts]
    src --> sg
  end
  subgraph corpusPlane [Corpus plane]
    tp[tied_project YAML]
    cg[corpus_graph receipts]
    tp --> cg
  end
  subgraph methodologyPlane [Methodology plane read only]
    bundle[tied_bundle indexes]
    merge[MCP merged read view]
    bundle --> merge
  end
  subgraph logicPlane [Logic plane]
    impl[IMPL pseudocode]
    psa[pseudocode_analyze]
    impl --> psa
  end
  subgraph authorityPlane [Authority plane]
    idx[project indexes]
    verify[tied_verify gates]
    idx --> verify
  end
  sg -.->|advisory| edpc[EDPC SCM]
  cg -.->|advisory| edpc
  merge -.->|PRELOAD| agents[Agent context]
  edpc --> human[Markdown maps hubs]
  psa --> gates[Layer C pre_RED]
  verify --> ci[CI envelopes]
```

---

## 3. `tied-project/` record map

| Record family | Paths | Comprehension role | Claim class (EDPC lens) |
| --- | --- | --- | --- |
| **Indexes** | `requirements.yaml`, `architecture-decisions.yaml`, `implementation-decisions.yaml`, `semantic-tokens.yaml` | Token graph, cross-refs, `status` fields | **Declared** intent |
| **Detail files** | `tied-project/requirements/`, `architecture-decisions/`, `implementation-decisions/` | Full REQ/ARCH/IMPL bodies | **Declared** |
| **IMPL sidecars** | `implementation-decisions/IMPL-*-pseudocode.md` | Executable logic sketch for TDD | **Declared** (logic); tests → **Observed** |
| **Working (committed)** | `tied-project/working/{TOKEN}/` | PLAN, tracker, envelope, EDPC, handoffs | **Derived** process narrative + machine paths |
| **CITDP (canonical)** | `tied-project/citdp/CITDP-*.yaml` | Persisted change analysis after close-out | **Derived**; prefer over duplicate working drafts |
| **Vocab** | `tied-project/vocab/*.md` | PRELOAD semantics; domain definitions | **Declared** vocabulary |
| **Non-TIED plans** | `tied-project/non-tied-plans/{slug}/` | Doc-only tracks (this catalog) | **Declared** plan scope |
| **Feedback / program** | `feedback.yaml`, optional `working/PROGRAM-TASK-REGISTER.md` | Operator backlog | Not structure truth |
| **Client read-only methodology** | `tied-bundle/` (indexes + inherited details) | Merged methodology view | **Declared** methodology; refresh via `tied-install --refresh` |

**Meta-hub navigation (store dogfood):** [edpc-meta-hub-engagement.md](../../../tied-bundle/docs/edpc-meta-hub-engagement.md) — publish a **corpus map** under `working/.../evidence/reports/`.

| Exemplar | Path |
| --- | --- |
| Corpus map | [tied-project-corpus-map.md](../../working/DOC-STDD-TIED-PROJECT-BROWNFIELD/evidence/reports/tied-project-corpus-map.md) |
| Code ↔ token map (sample rows) | [code-to-token-map.md](../../working/DOC-STDD-TIED-PROJECT-BROWNFIELD/evidence/reports/code-to-token-map.md) |

**Style for maps:** Markdown tables; baseline git SHA + tier in header; **proof boundary** row states non-exhaustive coverage.

---

## 4. Generated artifacts (format · content · style)

Schema bodies are **not** reproduced here (index ids + paths only). Refresh regenerable indexes before citing receipts in gates.

### 4.1 Machine JSON / YAML (comprehension family)

| Schema / id | Typical location | Content sketch | Style / linkage |
| --- | --- | --- | --- |
| `source-graph-index.v1` | `tied-bundle/reports/source-graph/` (regenerable; store) | `symbols`, `edges`, `files`, `content_hash` | Matrix row `code_graph`; EDPC workflow **C** |
| `source-graph-receipt.v1` | MCP return; optional working copy | `ok`, `proof_boundary`, `map`, `trace`, `diagnostics` | Link in SCM shell |
| `corpus-graph-index.v1` | `tied-bundle/reports/corpus-graph/` | `nodes` (req/arch/impl), `edges` (detail_file, references) | Matrix row `corpus_graph` |
| `corpus-graph-receipt.v1` | MCP return | `map`, `trace`, `proof_boundary` | Token trace for YAML modules |
| `inventory.v1` (EASAR) | `working/.../evidence/easar/` | Module inventory + receipt refs | Workflow **B** baseline |
| `reflexion-report.v1` | EASAR export | Synthesis export-only | No YAML authority |
| `code-graph-matrix-receipt.v1` | EASAR builder | Links freshness + matrix | `tied_easar_code_graph_matrix_receipt_build` |
| `scm-snapshot-shell.v1.yaml` | `working/.../evidence/edpc/` | Index + pointers to receipts | EDPC SCM v1 shell |
| `claims-ledger.v1.yaml` | same | `statement` / `text`, `claim_class`, `evidence_ids` | Not adversarial finding-ledger |
| `edpc-publish-manifest.v1.json` | same | Freeze + `gaps[]` | Workflow **F** |
| `pseudocode-analysis-report.v1` | `tied-bundle/working/{REQ}/pseudocode-analysis/` (local) | Diagnostics, `gate_mode_applied` | Layer C pre-RED |
| `closure-join-*.json` | local working | Four-way join report | Optional `pseudocode_analyze` flag |
| `request-evidence-envelope.v1.json` | `tied-project/working/{REQ}/evidence/` | Path index, blocking proof slugs | Close-out / gates |
| `verification-evidence-manifest.v1.json` | working evidence | Collected verify artifacts | After `quality_evidence_collect*` |
| Adversarial inquiry quartet | `tied-bundle/working/{REQ}/adversarial-inquiry/` | obligation-report, finding-ledger, gate-result, provenance | Review-gated; not auto-LEAP |

### 4.2 MCP read / trace (live presentation to agents)

| Surface | Output shape | Content | Style note |
| --- | --- | --- | --- |
| `yaml_index_read`, `yaml_index_filter` | YAML records | Index rows | IMPL pseudo-code **not** in index row—use `yaml_detail_read` |
| `yaml_detail_read` / `_many` | Detail YAML + sidecar paths | Full token bodies | MCP-first per AGENTS.md |
| `get_decisions_for_requirement` | Traceability lists | REQ ↔ ARCH ↔ IMPL | Orientation before edit |
| `tied_validate_consistency` | Diagnostic report | Index/detail/token consistency | Post-edit gate |
| `tied_scoped_analysis_run` | Analysis receipt | Bounded repo analysis | Impact discovery helper |
| `tied_project_size_snapshot` | Snapshot JSON | Scale facets | Brownfield scoping |
| `evidence_chain_profile_generate` | Profile JSON | Structural rows; optional parse-only pseudo-code | `not_measured` unless wired |
| `quality_evidence_*` | Manifest + command results | CI command stdout paths | Envelope-blocking when declared |
| `brownfield_intent_evidence_validate` | Validation receipt | Matrix + engagement facets | Before EDPC run |

### 4.3 Meta-hub operator outputs

| Tool | Output | Maps to records |
| --- | --- | --- |
| `tied_citdp_reconcile_run` | Reconcile ledger (dry-run or apply) | Dedupes `working/` CITDP drafts → `tied-project/citdp/` |
| `tied_corpus_map_build` | Markdown corpus map | Template in [edpc-meta-hub-engagement.md](../../../tied-bundle/docs/edpc-meta-hub-engagement.md) §4 |

**Reference:** [REQ-TIED_META_HUB_REPRESENTATION](../../requirements/REQ-TIED_META_HUB_REPRESENTATION.yaml).

### 4.4 Appendix: comprehension MCP tools

Registered tools (2026-12-04 grep of `mcp-server/src/tools/index.ts` and `meta-hub-representation-mcp.ts`). Opt-in tools in `project-0-stdd-tied-yaml-optin` are marked.

| Tool | Output shape (summary) | Proof boundary (short) |
| --- | --- | --- |
| `tied_source_graph_refresh` | `source-graph-receipt.v1` + index path | Static TS/JS; see source-graph `PROOF_BOUNDARY` |
| `tied_source_graph_map` | Receipt with `map` clusters | Directory/symbol counts only |
| `tied_source_graph_trace` | Receipt with `trace` callers/callees | Static call graph slice |
| `tied_source_graph_freshness` | Receipt vs index hash | Staleness diagnostics |
| `tied_corpus_graph_refresh` | `corpus-graph-receipt.v1` | Static `tied-project/` scan |
| `tied_corpus_graph_map` | Cluster by index file | Corpus navigation |
| `tied_corpus_graph_trace` | Token reference walk | No REQ satisfaction proof |
| `tied_corpus_graph_freshness` | Staleness vs corpus index | — |
| `tied_edpc_access_validate` | EDPC access receipt | Tier caps |
| `tied_edpc_engagement_validate` | Engagement facet receipt | `edpc_full` / deprecated `easar_full` |
| `tied_edpc_workflow_route` | Workflow route receipt | A–G choreography |
| `tied_edpc_publish_build` | Publish manifest build | `gaps[]` required literacy |
| `tied_edpc_failure_state_validate` | OFSM validate | Ops workflow D |
| `tied_edpc_failure_state_build` | OFSM bundle build | — |
| `tied_edpc_client_assessment_validate` | CAM validate | — |
| `tied_edpc_client_assessment_compose` | CAM compose | — |
| `tied_edpc_client_assessment_render` | Markdown/PDF-ready render | **Implementation status boundary** section |
| `tied_easar_inventory_receipt_build` | `inventory.v1` | Workflow B |
| `tied_easar_code_graph_matrix_receipt_build` | Matrix linkage receipt | code_graph row |
| `tied_easar_claim_matrix_map_build` | Claim ↔ matrix map | — |
| `tied_easar_reflexion_report_build` | `reflexion-report.v1` | Export-only |
| `tied_easar_validation_suite_run` | Suite receipt | — |
| `tied_easar_recovery_export_build` | Export bundle | — |
| `tied_claims_evidence_review_run` | Claims review receipt | — |
| `pseudocode_validate` | Validate report | Layer A/B |
| `pseudocode_analyze` | `pseudocode-analysis-report.v1` | Layer C when `gate_mode: true` |
| `binding_inventory_validate` | Binding receipt | Composition inventory |
| `brownfield_intent_evidence_validate` | BFIE receipt | Intent elevation matrix |
| `tied_scoped_analysis_run` | Scoped analysis JSON | — |
| `tied_project_size_snapshot` | Size snapshot | — |
| `tied_citdp_reconcile_run` | CITDP ledger | Meta-hub hygiene |
| `tied_corpus_map_build` | Markdown map | Sponsor navigation |
| `tied_adversarial_inquiry_run` | Inquiry artifacts (local) | Advisory findings |
| `quality_evidence_manifest_build` | Manifest JSON | — |
| `quality_evidence_collect` | Command results | argv-only |
| `quality_evidence_collect_manifest` | Collected manifest | Close-out |
| `evidence_chain_profile_generate` | Profile JSON | Often `not_measured` |
| `feature_view_render` | Feature view JSON | Orchestration read model (opt-in namespace) |
| `feature_view_check_stale` | Stale check | — |
| `yaml_index_read` / `yaml_detail_read` | YAML | Merged methodology + project |
| `get_decisions_for_requirement` | Trace lists | — |
| `tied_validate_consistency` | Consistency diagnostics | Post YAML edit |

---

## 5. Sponsor-facing documentation (human visualization)

These are **generated or composed** for readers who do not invoke MCP directly. Machine evidence stays under `tied-project/working/` unless sponsor opts in to move summaries.

| Generator | Output path | Content | Style |
| --- | --- | --- | --- |
| **`@project-overview`** | `docs/PROJECT_OVERVIEW.md` | Product intent, structure, runtime journey, TIED mirror table | Six Mermaid figures; `dom.*` palette — [client-project-overview-writing.md](../../../tied-bundle/docs/client-project-overview-writing.md) |
| **`@workflow-visualization`** | `docs/<project>-workflows.md` (+ satellites) | Workflow inventory; perspectives A–G catalog | Derived/Declared labels; dashed unverified edges — [reference.md](../../../tools/bundled-workflow-visualization-skill/reference.md) |
| **EDPC manual reports** | `working/.../evidence/reports/*.md` | Corpus map, code-to-token map | Tables + proof boundary header |
| **EDPC CAM render** | From `tied_edpc_client_assessment_render` | Sponsor assessment pack | Implementation status boundary section |
| **README** | Repo root | Install, commands | Link subsection to PROJECT_OVERVIEW only |

**Not native code understanding:** [docs/comparisons/](../../../docs/comparisons/) external-service outreach (Wave 1–2 stubs). Do not treat comparison markdown as structure truth.

**Skill proof boundary:** Installing `@workflow-visualization` / `@project-overview` is smoke-tested; **quality of generated client docs is `not_measured`** by those tests ([REQ-TIED_WORKFLOW_VISUALIZATION_SKILL](../../requirements/REQ-TIED_WORKFLOW_VISUALIZATION_SKILL.yaml) CITDP theme).

---

## 6. Consumer matrix

| Consumer | Primary channels | What they learn | Proof relied upon |
| --- | --- | --- | --- |
| **Sponsor** | PLAN, corpus map, CAM render, publish `gaps[]`, PROGRAM register | Scope, risks, navigation, assessment narrative | Consequence ladder; explicit EDPC gaps; not graph layout alone |
| **Agent (implement)** | AGENTS.md, vocab PRELOAD, MCP YAML R/W, checklist tracker, pseudo-code sidecars | What to change and in what order | `tied_config_get_base_path`, gates, `tied_validate_consistency`, tests |
| **Agent (orient / brownfield)** | Source/corpus receipts, EDPC SCM, scoped analysis, code-to-token map | Module ↔ token linkage, blast-radius hints | **Advisory** — must not substitute `tied_verify` |
| **Assessor / certification** | CITDP, request envelope, quality manifests, adversarial inquiry artifacts | Whether process evidence supports claims | `tied_gate_check`; profile `not_measured` unless enrolled |
| **CI** | `npm test`, envelope validate, optional `tied_verify` update | Regression + obligation status | stdout paths listed in manifest only |
| **External reader** | README, `docs/PROJECT_OVERVIEW.md`, workflows hub | Product + high-level architecture | Declared/Derived labels; no implied certification |
| **Methodology maintainer** | `tied-bundle/` corpus, meta-hub reconcile, consistency tools, feedback.yaml | Drift vs methodology; store hygiene | `tied-install --refresh`; reconcile receipts; not client product truth |

### When to use what (decision tree)

1. **Orientation only (no REQ scoped):** `tied_source_graph_map` / `tied_corpus_graph_map` + EDPC tier-0 sketch or corpus map; optional third-party browser tools stay **outside** TIED authority ([CodeFlow comparison](../../../docs/comparisons/braedonsaunders-codeflow-vs-tied-agent-management.md) Wave 3 cancelled).
2. **REQ-bound change:** [agent-req-implementation-checklist.md](../../../tied-bundle/docs/agent-req-implementation-checklist.md) — CITDP, pseudo-code validation, TDD; graphs optional in impact-discovery.
3. **Sponsor narrative after comprehension:** `@project-overview` first, then `@workflow-visualization` after EDPC **F** or **H** when workflows must be discoverable in `docs/`.

---

## 7. Visualization and reporting style contract

| Concern | Authority |
| --- | --- |
| **Semantic color / domain** | [visual-encoding-standards.md](../../../docs/visual-encoding-standards.md), [visual-encoding-domains.md](../../vocab/visual-encoding-domains.md) — `dom.*` + non-hue cues |
| **Mermaid in docs/** | No spaces in node IDs; quote edge labels; no `click`; `%% palette:` comment; dashed = unverified |
| **EDPC CAM** | Append **Implementation status boundary** — [edpc-comprehension.md](../../vocab/edpc-comprehension.md) |
| **Documentation prose** | [documentation-principles.md](../../../tied-bundle/docs/documentation-principles.md) — facts vs recommendations labeled |

**Frequency:** PROJECT_OVERVIEW targets **six** figures; workflow hub uses **inventory table + one diagram per material flow** (split satellites when hub exceeds ~400 lines).

---

## 8. Limits, gaps, and related work

| Limit | Source |
| --- | --- |
| Corpus graph ≠ source graph for `mcp-server` modules | [CITDP-REQ-TIED_CORPUS_COMPREHENSION](../../citdp/CITDP-REQ-TIED_CORPUS_COMPREHENSION.yaml) |
| TS/JS-first source graph; polyglot clients need explicit spine | [CITDP-REQ-TIED_MULTI_LANGUAGE_CLIENT](../../citdp/CITDP-REQ-TIED_MULTI_LANGUAGE_CLIENT.yaml) |
| Sponsor doc skills ≠ doc quality proof | Workflow visualization / project overview CITDP proof boundaries |
| Graph receipts ≠ implement-complete | This catalog §1 |

**Distinct from:**

| Sibling | Owns |
| --- | --- |
| [stdd-vocab-visual-encoding](../stdd-vocab-visual-encoding/PLAN.md) | Term → color encoding |
| [tied-vs-external-services-visual-comparison](../tied-vs-external-services-visual-comparison/PLAN.md) | Disposition scatter across comparisons |
| [braedonsaunders-codeflow × TIED](../../../docs/comparisons/braedonsaunders-codeflow-vs-tied-agent-management.md) | Third-party browser architecture map |
| [IMPLEMENTATION-BACKLOG.md](./IMPLEMENTATION-BACKLOG.md) | Prioritized visualization/report dogfood queue |

**Plan home:** [PLAN.md](./PLAN.md) · **Verification:** [test-strategy.md](./test-strategy.md) · [session-handoff.md](./evidence/session-handoff.md)

---

## Related documents

- [client-development-index.md](../../../tied-bundle/docs/client-development-index.md) — EDPC entry, pseudo-code Layer C
- [EDPC_Methodology_and_Workflows.md](../../../tied-bundle/docs/EDPC_Methodology_and_Workflows.md)
- [evidence-assured-software-architecture-recovery.md](../../../docs/methodologies/evidence-assured-software-architecture-recovery.md) §7 (EASAR)
- [pseudocode-writing-and-validation.md](../../../tied-bundle/docs/pseudocode-writing-and-validation.md)