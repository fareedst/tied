# Implementation backlog — visualizations and reports (stdd)

**Authority:** [REQ-TIED_VISUALIZATION_REPORT_BACKLOG](../../requirements/REQ-TIED_VISUALIZATION_REPORT_BACKLOG.yaml). **Inventory:** [CATALOG.md](./CATALOG.md) (formats and proof boundaries). **Validator:** `tools/bootstrap/lib/visualization-report-backlog-validate.mjs`.

**Proof boundary:** Row `status` is dogfood/operator queue state — not `tied_verify` and not REQ **Implemented**.

**Updated:** 2026-12-04 (`@build-plan` P1b Sponsor/skills shipped gate).

---

## Legend

| Column | Meaning |
| --- | --- |
| `status` | `shipped` · `partial` · `suggested` · `gap` |
| `evidence_path` | Repo-relative path, or `regenerable:` for MCP/index outputs not committed |

Table header (frozen for validator):

| id | title | class | status | priority | generator | evidence_path | owner | proof_note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |

---

## Machine and MCP

| id | title | class | status | priority | generator | evidence_path | owner | proof_note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| VRB-M-001 | Source graph index | machine_json | shipped | P0 | `tied_source_graph_refresh` | regenerable:tied-bundle/reports/source-graph/ | REQ-TIED_SOURCE_GRAPH_COMPREHENSION | advisory static TS/JS |
| VRB-M-002 | Source graph receipt | machine_json | shipped | P0 | `tied_source_graph_map` | mcp-server/src/source-graph/types.ts | REQ-TIED_SOURCE_GRAPH_COMPREHENSION | PROOF_BOUNDARY in types |
| VRB-M-003 | Corpus graph index | machine_json | shipped | P0 | `tied_corpus_graph_refresh` | regenerable:tied-bundle/reports/corpus-graph/ | REQ-TIED_CORPUS_COMPREHENSION | advisory corpus scan |
| VRB-M-004 | Corpus graph receipt | machine_json | shipped | P0 | `tied_corpus_graph_trace` | mcp-server/src/corpus-graph/types.ts | REQ-TIED_CORPUS_COMPREHENSION | no REQ satisfaction |
| VRB-M-005 | EASAR inventory | machine_json | shipped | P0 | `tied_easar_inventory_receipt_build` | docs/methodologies/evidence-assured-software-architecture-recovery.md | REQ-TIED_EASAR_RECOVERY | inventory.v1 |
| VRB-M-006 | SCM snapshot shell | machine_json | shipped | P0 | EDPC publish | tied-project/working/DOC-STDD-TIED-PROJECT-BROWNFIELD/evidence/edpc/scm-snapshot-shell.v1.yaml | REQ-TIED_EDPC_COMPREHENSION | stdd store shell baseline 250e448d |
| VRB-M-007 | Claims ledger | machine_json | shipped | P0 | EDPC SCM | tied-project/working/DOC-STDD-TIED-PROJECT-BROWNFIELD/evidence/edpc/claims-ledger.v1.yaml | REQ-TIED_EDPC_COMPREHENSION | SCM ledger; not adversarial quartet |
| VRB-M-008 | EDPC publish manifest | machine_json | shipped | P0 | `tied_edpc_publish_build` | tied-project/working/DOC-STDD-TIED-PROJECT-BROWNFIELD/evidence/edpc/edpc-publish-manifest.v1.json | REQ-TIED_EDPC_COMPREHENSION | sponsor-readable gaps[] |
| VRB-M-009 | Pseudocode analysis report | machine_json | shipped | P0 | `pseudocode_analyze` | tied-bundle/docs/pseudocode-writing-and-validation.md | PROC-PSEUDOCODE_VALIDATION | Layer C when gate_mode |
| VRB-M-010 | Request evidence envelope | machine_json | shipped | P0 | envelope tools | tied-project/working/REQ-TIED_VISUALIZATION_REPORT_BACKLOG/evidence/request-evidence-envelope.v1.json | REQ-REQUEST_EVIDENCE_ENVELOPE | close-out index refreshed 2026-12-04 |
| VRB-M-011 | Verification evidence manifest | machine_json | shipped | P0 | `quality_evidence_collect_manifest` | tied-project/working/REQ-TIED_VISUALIZATION_REPORT_BACKLOG/evidence/verification-evidence-manifest.v1.json | REQ-QUALITY_ASSURANCE_EVIDENCE | committed manifest v1 at close-out |
| VRB-M-012 | Adversarial inquiry quartet | machine_json | shipped | P0 | `tied_adversarial_inquiry_run` | tied-bundle/docs/processes.md | REQ-TIED_ADVERSARIAL_INQUIRY | review-gated |
| VRB-M-013 | YAML index read | mcp_live | shipped | P0 | `yaml_index_read` | mcp-server/src/tools/index.ts | REQ-TIED_MCP_INDEX_READ_INTROSPECTION | merged read view |
| VRB-M-014 | TIED consistency report | mcp_live | shipped | P0 | `tied_validate_consistency` | mcp-server/src/consistency-validator.ts | REQ-TIED_SETUP | post-edit gate |
| VRB-M-015 | Corpus map build | mcp_live | shipped | P0 | `tied_corpus_map_build` | tied-project/working/DOC-STDD-TIED-PROJECT-BROWNFIELD/evidence/reports/tied-project-corpus-map.md | REQ-TIED_META_HUB_REPRESENTATION | baseline 250e448d via MCP build |
| VRB-M-016 | CITDP reconcile ledger | mcp_live | shipped | P0 | `tied_citdp_reconcile_run` | tied-bundle/docs/edpc-meta-hub-engagement.md | REQ-TIED_META_HUB_REPRESENTATION | meta-hub hygiene |
| VRB-M-017 | Evidence chain profile | mcp_live | shipped | P0 | `evidence_chain_profile_generate` | tied-bundle/docs/evidence-chain-profile.md | REQ-EVIDENCE_CHAIN_PROFILE | often not_measured |
| VRB-M-018 | Evidence chain statistics report | sponsor_markdown | shipped | P0 | CLI report | tied-bundle/docs/client-development-index.md | REQ-EVIDENCE_CHAIN_REPORT | methodology doc pointer |
| VRB-M-019 | Binding inventory receipt | mcp_live | shipped | P0 | `binding_inventory_validate` | tied-bundle/docs/composition-coverage.md | REQ-MODULE_VALIDATION | composition inventory |
| VRB-M-020 | Brownfield intent receipt | mcp_live | shipped | P0 | `brownfield_intent_evidence_validate` | tied-project/vocab/edpc-comprehension.md | REQ-TIED_BROWNFIELD_INTENT_ELEVATION | before EDPC |

---

## Sponsor and skills

| id | title | class | status | priority | generator | evidence_path | owner | proof_note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| VRB-S-001 | Project overview hub | sponsor_markdown | shipped | P1 | `@project-overview` | docs/PROJECT_OVERVIEW.md | REQ-TIED_CLIENT_PROJECT_OVERVIEW_SKILL | six figures; skill quality not_measured |
| VRB-S-002 | Workflow hub stdd | sponsor_markdown | shipped | P1 | `@workflow-visualization` | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | P1 perspective set shipped; P2 slots open |
| VRB-S-003 | Corpus map report | sponsor_markdown | shipped | P1 | EDPC manual / MCP | tied-project/working/DOC-STDD-TIED-PROJECT-BROWNFIELD/evidence/reports/tied-project-corpus-map.md | REQ-TIED_META_HUB_REPRESENTATION | baseline aa31f817; tier header |
| VRB-S-004 | Code-to-token map | sponsor_markdown | shipped | P1 | EDPC manual | tied-project/working/DOC-STDD-TIED-PROJECT-BROWNFIELD/evidence/reports/code-to-token-map.md | REQ-TIED_META_HUB_REPRESENTATION | sample rows + VRB validator |
| VRB-S-005 | Harness size catalog | harness_catalog | shipped | P1 | committed doc | docs/agent-harness-evaluation/catalogs/catalog-tied-size-and-trial-statistics.md | REQ-TIED_PROJECT_SIZE_OPERATIONAL_UTF8_MASS | cohort policy |
| VRB-S-006 | WF trial prompts catalog | harness_catalog | shipped | P1 | committed doc | docs/agent-harness-evaluation/catalogs/catalog-traditional-workflow-trial-prompts.md | REQ-WF_TRIAL_MODEL_CATALOG_RESOLVE | trial inventory |
| VRB-S-007 | Harness metering catalog | harness_catalog | shipped | P1 | committed doc | docs/agent-harness-evaluation/catalogs/catalog-harness-metering-lite-workflow.md | REQ-TIED_HARNESS_METERING_CANARY | wf-meter-01 |
| WF-A1 | Perspective system context | sponsor_markdown | shipped | P1 | workflow reference A1 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | hub section + diagram |
| WF-A2 | Perspective solution topology | sponsor_markdown | shipped | P1 | workflow reference A2 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | hub section + diagram |
| WF-A3 | Perspective layer dependencies | sponsor_markdown | shipped | P1 | workflow reference A3 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | hub section + diagram |
| WF-A4 | Perspective operator path | sponsor_markdown | shipped | P1 | workflow reference A4 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | hub section + diagram |
| WF-B1 | Perspective deployment topology | sponsor_markdown | shipped | P1 | workflow reference B1 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | declared deployment diagram |
| WF-B2 | Perspective config plane flags | sponsor_markdown | suggested | P2 | workflow reference B2 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | dashed unless observed |
| WF-B3 | Perspective source-graph hot path | sponsor_markdown | shipped | P1 | workflow reference B3 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | EDPC C |
| WF-B4 | Perspective declared vs observed | sponsor_markdown | shipped | P1 | workflow reference B4 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | SCM table |
| WF-D1 | Perspective external API plane | sponsor_markdown | shipped | P1 | workflow reference D1 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | outbound integrator diagram |
| WF-D2 | Perspective inbound integrators | sponsor_markdown | suggested | P2 | workflow reference D2 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | — |
| WF-D3 | Perspective async messaging | sponsor_markdown | suggested | P2 | workflow reference D3 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | — |
| WF-E1 | Perspective OLTP persistence | sponsor_markdown | suggested | P2 | workflow reference E1 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | — |
| WF-F1 | Perspective batch utilities | sponsor_markdown | shipped | P1 | workflow reference F1 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | CLI plane |
| WF-F2 | Perspective failure modes | sponsor_markdown | suggested | P2 | workflow reference F2 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | EDPC D |
| WF-G1 | Perspective security auth | sponsor_markdown | shipped | P1 | workflow reference G1 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | config plane |
| WF-G2 | Perspective authz propagation | sponsor_markdown | suggested | P2 | workflow reference G2 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | — |
| WF-H1 | Perspective UI module map | sponsor_markdown | suggested | P3 | workflow reference H1 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | no product UI |
| WF-H2 | Perspective multi-channel | sponsor_markdown | suggested | P3 | workflow reference H2 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | omitted H* in P1 |
| WF-I1 | Perspective EDPC choreography | sponsor_markdown | shipped | P1 | workflow reference I1 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | meta navigation |
| WF-I2 | Perspective evidence tier boundary | sponsor_markdown | shipped | P1 | workflow reference I2 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | tier boundary section |
| WF-I3 | Perspective claims traceability | sponsor_markdown | shipped | P1 | workflow reference I3 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | claims ↔ views |
| WF-I4 | Perspective open questions | sponsor_markdown | shipped | P1 | workflow reference I4 | docs/stdd-workflows.md | REQ-TIED_WORKFLOW_VISUALIZATION_SKILL | EDPC queues |

---

## Long-term waves

| id | title | class | status | priority | generator | evidence_path | owner | proof_note |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| VRB-L-001 | Comprehension gap CG-1 | sponsor_markdown | gap | P2 | EDPC follow-on | tied-project/working/REQ-TIED_META_HUB_REPRESENTATION/evidence/reports/comprehension-gap-backlog.md | REQ-TIED_META_HUB_REPRESENTATION | pseudo-code in workflow C |
| VRB-L-002 | Comprehension gap CG-2 | sponsor_markdown | gap | P2 | corpus graph follow-on | tied-project/working/REQ-TIED_META_HUB_REPRESENTATION/evidence/reports/comprehension-gap-backlog.md | REQ-TIED_CORPUS_COMPREHENSION | token-level edges |
| VRB-L-003 | Comprehension gap CG-3 | sponsor_markdown | gap | P2 | operator program | tied-project/working/REQ-TIED_META_HUB_REPRESENTATION/evidence/reports/comprehension-gap-backlog.md | REQ-TIED_META_HUB_REPRESENTATION | batch verify |
| VRB-L-004 | Comprehension gap CG-4 | sponsor_markdown | gap | P2 | vocab slice | tied-project/working/REQ-TIED_META_HUB_REPRESENTATION/evidence/reports/comprehension-gap-backlog.md | PROC-VOCABULARY_INDEX | meta_hub_navigation |
| VRB-L-005 | External services scatter viz | comparison_viz | suggested | P2 | non-tied plan | tied-project/non-tied-plans/tied-vs-external-services-visual-comparison/PLAN.md | non-tied plan | local publish |
| VRB-L-006 | Polyglot source-graph presentation | sponsor_markdown | gap | P3 | multi-language guide | tied-bundle/docs/multi-language-client-implementation.md | REQ-TIED_MULTI_LANGUAGE_CLIENT | no TS-only implied proof |
| VRB-L-007 | Workflow perspective diff script | sponsor_markdown | suggested | P2 | optional tooling | tools/bundled-workflow-visualization-skill/reference.md | REQ-TIED_VISUALIZATION_REPORT_BACKLOG | diff hub vs reference |
| VRB-L-008 | PROGRAM register rollup | sponsor_markdown | suggested | P2 | manual | tied-project/working/PROGRAM-TASK-REGISTER.md | REQ-TIED_PROGRAM_TASK_REGISTER | optional CG rows |

---

## Appendix — stdd perspective coverage (reference)

| Reference id | In `docs/stdd-workflows.md` (P1 shipped) | Backlog ids |
| --- | --- | --- |
| A1–A4 | Yes | WF-A1 … WF-A4 |
| B1, B3, B4 | Yes | WF-B1, WF-B3, WF-B4 |
| D1 | Yes | WF-D1 |
| F1, G1 | Yes | WF-F1, WF-G1 |
| I1, I2, I3, I4 | Yes | WF-I1 … WF-I4 |
| B2, D2–D6, E*, F2+, G2+, H* | No / deferred P2+ | WF-B2, WF-D2+, etc. |