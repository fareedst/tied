# Project overview — TIED methodology store (`stdd`)

For install, commands, and the compact-feature rhythm, use the [README](../README.md). For workflow diagrams, see [stdd-workflows.md](./stdd-workflows.md).

**Audience:** Sponsors, maintainers, and agents working in the **TIED store** repository (methodology source + dogfood `tied-project/`).

**What this is:** The canonical workspace that ships the YAML MCP server, bootstrap/install tooling, bundled prompt-type skills, and a committed traceability corpus.

**What this is not:** A substitute for [AGENTS.md](../AGENTS.md), checklist gates, or `tied_verify` outcomes.

---

## What this project does

TIED (**Token-Integrated Engineering & Development**) keeps requirements, architecture, implementation pseudo-code, tests, and code aligned via semantic tokens. This repository **authors** methodology (`tied-bundle/`) and **dogfoods** client project YAML (`tied-project/`) on the same tree so store operators can run MCP, CLI, and agent skills against real REQ tracks.

---

## Project map

| Unit | Role |
| --- | --- |
| `mcp-server/` | TIED YAML MCP (read/write project indexes, validate, verify) |
| `tools/bootstrap/` | `tied-install.sh`, validators, bundled skill install |
| `tools/bundled-*` | Prompt-type and standalone client skills |
| `tied-bundle/` | Read-only methodology indexes and docs (refreshed into clients) |
| `tied-project/` | Store-owned REQ/ARCH/IMPL and working folders |
| `docs/` | Operator docs, comparisons, harness evaluation catalogs |

**Fig 1 — modules and primary data flow**

```mermaid
%% palette: docs/visual-encoding-standards.md
flowchart TB
  classDef domAgentSurface fill:#e0f7fa,stroke:#006064,stroke-width:2px
  classDef domTiedCorpus fill:#e7f0ff,stroke:#003366,stroke-width:2px
  classDef domEvidenceAssurance fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
  Agent[Cursor_agent]:::domAgentSurface
  MCP[TIED_YAML_MCP]:::domTiedCorpus
  Bootstrap[tied_install_bootstrap]:::domAgentSurface
  StoreProj[tied_project]:::domTiedCorpus
  MethodBundle[tied_bundle]:::domTiedCorpus
  Tests[mcp_server_tests]:::domEvidenceAssurance
  Agent --> MCP
  Agent --> Bootstrap
  MCP --> StoreProj
  Bootstrap --> MethodBundle
  Bootstrap --> StoreProj
  Tests --> MCP
```

---

## Primary runtime path

**Declared:** Operator or agent session that mutates project YAML through MCP or `tied-cli.sh` with a verified `tied-project/` base path.

**Fig 2 — session YAML work**

```mermaid
sequenceDiagram
  participant Sponsor as Sponsor_or_agent
  participant IDE as Cursor
  participant MCP as TIED_MCP
  participant TP as tied_project
  Sponsor->>IDE: build_plan_or_edit
  IDE->>MCP: tied_config_get_base_path
  MCP-->>IDE: tied_project_path
  IDE->>MCP: yaml_write_or_validate
  MCP->>TP: project_index_or_detail
  MCP-->>IDE: diagnostics
```

---

## Classification rules

**Fig 3 — authority vs presentation**

```mermaid
flowchart TD
  classDef domEvidenceAssurance fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
  classDef domTiedCorpus fill:#e7f0ff,stroke:#003366,stroke-width:2px
  Q[Presentation_artifact]:::domTiedCorpus
  V{tied_verify_enrolled}
  A[Advisory_navigation]:::domTiedCorpus
  G[Gate_blocking_status]:::domEvidenceAssurance
  Q --> V
  V -->|no| A
  V -->|yes| G
```

Comprehension catalogs and workflow hubs are **advisory** unless paired with verify receipts ([edpc-comprehension.md](../tied-project/vocab/edpc-comprehension.md)).

---

## Engineering follow-on

**Layer A:** Methodology store evolves through REQ-scoped tracks, non-TIED plans, and LEAP close-out.

**Fig 4 — change rhythm (compact feature)**

```mermaid
flowchart LR
  classDef domAgentSurface fill:#e0f7fa,stroke:#006064,stroke-width:2px
  add[add_feature]:::domAgentSurface
  refine[refine_plan]:::domAgentSurface
  build[build_plan]:::domAgentSurface
  close[close_out]:::domAgentSurface
  add --> refine --> build --> close
```

**Fig 5 — test pyramid (indicative)**

| Layer | Where | Notes |
| --- | --- | --- |
| Bootstrap unit | `tools/bootstrap/lib/*.test.mjs` | Validators, install contracts |
| MCP unit/e2e | `mcp-server/src/**/*.test.ts` | Tools, graphs, skills |
| Store policy | `npm test` at repo root | Aggregated CI entry |

```mermaid
flowchart TB
  BootstrapTests[bootstrap_tests]
  McpTests[mcp_server_tests]
  RootCi[npm_test]
  BootstrapTests --> RootCi
  McpTests --> RootCi
```

---

## TIED mirror

| Mirror layer | Meaning | In this repo |
| --- | --- | --- |
| Intent | Problem and promises | README, `tied-project/requirements/` |
| Structure | Module boundaries | `mcp-server/`, `tools/`, layout table above |
| Behavior | Commands and I/O | `build-workspace.sh`, `tied-install.sh`, MCP tools |
| Evidence | Runnable confidence | `mcp-server` tests, bootstrap tests, working envelopes |
| Meta | Tracked follow-on | `tied-project/working/`, `tied-project/citdp/`, [IMPLEMENTATION-BACKLOG.md](../tied-project/non-tied-plans/code-understanding-presentation-catalog/IMPLEMENTATION-BACKLOG.md) |

---

## What lives under `tied-project/`

**Fig 6 — TIED layout on the store**

```mermaid
flowchart TB
  classDef domTiedCorpus fill:#e7f0ff,stroke:#003366,stroke-width:2px
  classDef domAdaptivePractice fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
  Product[store_product_tree]:::domTiedCorpus
  TP[tied_project_client_yaml]:::domTiedCorpus
  TB[tied_bundle_methodology]:::domTiedCorpus
  Working[working_per_REQ]:::domAdaptivePractice
  Citdp[citdp_canonical]:::domAdaptivePractice
  Product --> TP
  TB -.->|tied_install_copy| TP
  TP --> Working
  Working --> Citdp
```

---

## Verify (operator)

| Check | Command / tool |
| --- | --- |
| Workspace build | `./build-workspace.sh` |
| MCP base path | `tied_config_get_base_path` → ends in `tied-project/` |
| Consistency | `tied_validate_consistency` |
| Backlog wiring | `node --test tools/bootstrap/lib/visualization-report-backlog-validate.test.mjs` |

**Presentation backlog:** [CATALOG.md](../tied-project/non-tied-plans/code-understanding-presentation-catalog/CATALOG.md) inventories surfaces; [IMPLEMENTATION-BACKLOG.md](../tied-project/non-tied-plans/code-understanding-presentation-catalog/IMPLEMENTATION-BACKLOG.md) tracks dogfood priority ([REQ-TIED_VISUALIZATION_REPORT_BACKLOG](../tied-project/requirements/REQ-TIED_VISUALIZATION_REPORT_BACKLOG.yaml)).