# Reader's guide — TIED store RDB corpus

| Field | Value |
| --- | --- |
| **Engagement analyzed** | `DOC-TIED-RDB-ANALYSIS` |
| **Corpus root** | [`tied-project/working/DOC-TIED-RDB-ANALYSIS/`](../../working/DOC-TIED-RDB-ANALYSIS/PLAN.md) |
| **Analysis exit** | 2026-11-18 ([`analysis-exit-review.md`](../../working/DOC-TIED-RDB-ANALYSIS/evidence/analysis-exit-review.md)) |
| **RDB phases in corpus** | **0–7 complete**; **8–11 deferred** (not completion criteria) |
| **This file** | Navigation index only — does not replace narrative `00–09` or registries |

**Plan slug:** [`tied-store-rdb-navigator`](./PLAN.md)

---

## What this corpus is for

The store dogfood **Replacement Discovery Baseline (RDB)** documents **as-operated** behavior of the `stdd` methodology repository: what the shipped tooling does at boundaries, how data flows, and which verification assets exist. It supports comprehension and informed planning; it does **not** authorize a replacement product or migration.

**When to use this guide:** You need a map to the existing analysis, not a second analysis pass.

**When not to use RDB alone:**

- **Design intent, tests, and `tied_verify` targets** → **VRAI** (`tied-project/` REQ/ARCH/IMPL), not RDB registry rows.
- **Generic methodology steps** → [`replacement-discovery-baseline-runbook.md`](../../../docs/methodologies/replacement-discovery-baseline-runbook.md) (full text; phases 8–11 read as deferred until sponsor reopens scope).
- **Older brownfield notes** → [`DOC-STDD-TIED-PROJECT-BROWNFIELD`](../../working/DOC-STDD-TIED-PROJECT-BROWNFIELD/) — compose with RDB; prefer RDB when both cover the same topic unless RDB explicitly supersedes with new evidence.

---

## Three corpora (do not conflate)

```mermaid
flowchart LR
  subgraph runbook [Generic runbook]
    RB[replacement-discovery-baseline-runbook.md]
  end
  subgraph rdb [Store RDB dogfood]
    DOC[DOC-TIED-RDB-ANALYSIS 00-09 and registry]
  end
  subgraph vrai [VRAI]
    VR[tied-project REQ ARCH IMPL tests]
  end
  RB -->|methodology shape| DOC
  DOC -->|observed at exit| Reader
  VR -->|design intent| Reader
```

| Corpus | Authority for… | Not authoritative for… |
| --- | --- | --- |
| **Runbook** | Phase structure, record families, gate *names* | Store-specific observed behavior |
| **RDB (`DOC-TIED-RDB-ANALYSIS`)** | Observed contracts, topology, gaps at analysis exit | REQ satisfaction; semantic tokens |
| **VRAI** | Product intent, verification targets | As-operated reality without fresh evidence |

**RDB record prefixes** (`CAP-*`, `CON-*`, `GAP-*`, `FAIL-*`, `CGAP-*`, `VER-*`, …) are **engagement registry IDs**, not `[REQ-*]` / `[ARCH-*]` tokens. See [`as-operated-baseline.md`](../../vocab/as-operated-baseline.md).

**BFIE disposition** on RDB snapshots defaults to **`report_only`** / **`observed`** — only BFIE elevation may promote toward REQ text; do not treat a closed **GAP-*** row in YAML as “requirement implemented.”

---

## Critical path (read these first under stress)

These items affect writes, harness trust, or data integrity. Canonical lists: [`gaps.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/gaps.yaml), [`failures.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/failures.yaml), [`09-evidence-uncertainties-and-questions.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/09-evidence-uncertainties-and-questions.md).

| ID | Summary | Owner | Start here |
| --- | --- | --- | --- |
| **FAIL-001** | Wrong `TIED_BASE_PATH` → MCP writes under another tree | operator | [`07-failure-risk-and-historical-decisions.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/07-failure-risk-and-historical-decisions.md) · [`failures.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/failures.yaml) |
| **GAP-005** | Identity routing × methodology root × writable root | agent | **Verified at RDB exit** via DAT-011 narrative; post-exit VRAI in [Since analysis exit](#since-analysis-exit) |
| **GAP-006** | WF trial **shell exit 0** vs incomplete close-out | sponsor | [`09-*`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/09-evidence-uncertainties-and-questions.md) · FAIL-002 in same doc |
| **CGAP-001** | No CI matrix for WF trials — manual readouts | sponsor | [`08-verification-and-characterization.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/08-verification-and-characterization.md) · [`verification.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/verification.yaml) |

**Agent rule (from store loader):** Call MCP **`tied_config_get_base_path`** each session before project YAML writes; align with [`AGENTS.md`](../../../AGENTS.md).

---

## Task index — if you need…

Paths are relative to [`replacement-discovery/`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/).

| If you need… | Start here (narrative) | Registry / records |
| --- | --- | --- |
| **Mission, in/out of scope, system boundary** | [`00-mission-boundary-and-assumptions.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/00-mission-boundary-and-assumptions.md) | [`actors.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/actors.yaml), [`outcomes.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/outcomes.yaml) |
| **MCP two-folder read vs write, store vs linked** | [`03-contracts-and-observed-behavior.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/03-contracts-and-observed-behavior.md), [`05-data-state-and-integrations.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/05-data-state-and-integrations.md) | [`contracts.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/contracts.yaml) — **CON-003**, **CON-021**, **CON-022**; [`data.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/data.yaml), [`integrations.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/integrations.yaml) |
| **Install linked vs full, bootstrap** | [`04-as-built-and-as-operated.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/04-as-built-and-as-operated.md) | **CAP-002** in [`capabilities.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/capabilities.yaml); **WF-002** in [`workflows.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/workflows.yaml); [`topology.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/topology.yaml) |
| **Checklist, prompt-types, agentstream** | [`02-capabilities-and-workflows.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/02-capabilities-and-workflows.md) | **CAP-001**, **CAP-006**, **CAP-007**; [`workflows.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/workflows.yaml) |
| **Harness trials, split signal, quality ops** | [`06-quality-operations-security.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/06-quality-operations-security.md), [`07-failure-risk-and-historical-decisions.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/07-failure-risk-and-historical-decisions.md) | **FAIL-002**, **GAP-006**; [`quality.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/quality.yaml), [`failures.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/failures.yaml) |
| **Tests, VER map, characterization gaps** | [`08-verification-and-characterization.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/08-verification-and-characterization.md) | [`verification.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/verification.yaml) (**VER-***, **CGAP-***) |
| **Open unknowns and sponsor questions** | [`09-evidence-uncertainties-and-questions.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/09-evidence-uncertainties-and-questions.md) | [`gaps.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/gaps.yaml) |
| **Users, outcomes, domain** | [`01-users-outcomes-and-domain.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/01-users-outcomes-and-domain.md) | `actors.yaml`, `outcomes.yaml` |
| **Phase reports and exit scorecard** | [`analysis-exit-review.md`](../../working/DOC-TIED-RDB-ANALYSIS/evidence/analysis-exit-review.md), `evidence/phase-{0..7}-report.md` | Gates **G-0–G-7**, **G-9** |

**MCP index read introspection (VRAI doc):** After exit, operator-facing matrix also lives in [`tied-yaml-mcp.md`](../../vocab/tied-yaml-mcp.md) (VRAI/glossary — not an RDB registry edit).

---

## Role-based reading paths

### Sponsor — about 15–20 minutes

1. [`00-mission-boundary-and-assumptions.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/00-mission-boundary-and-assumptions.md) — boundary and deferral of replacement phases.
2. [`analysis-exit-review.md`](../../working/DOC-TIED-RDB-ANALYSIS/evidence/analysis-exit-review.md) — gate scorecard and delivered artifact list.
3. [`09-evidence-uncertainties-and-questions.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/09-evidence-uncertainties-and-questions.md) — open sponsor questions (CGAP-001, wave 3 deferral).

### Implementer — about 60–90 minutes

1. [`02-capabilities-and-workflows.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/02-capabilities-and-workflows.md) — CAP/WF map and mermaid operator surfaces.
2. [`03-contracts-and-observed-behavior.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/03-contracts-and-observed-behavior.md) — intended vs observed contracts.
3. [`05-data-state-and-integrations.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/05-data-state-and-integrations.md) — two-folder YAML + MCP consumers.
4. [`topology.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/topology.yaml) — deploy/bootstrap layout.

### Agent — session bootstrap (about 10 minutes)

1. [`00-mission-boundary-and-assumptions.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/00-mission-boundary-and-assumptions.md) — `stdd` boundary table.
2. [Critical path](#critical-path-read-these-first-under-stress) — FAIL-001, GAP-005, GAP-006, CGAP-001.
3. [`AGENTS.md`](../../../AGENTS.md) — `tied_config_get_base_path` before MCP writes; methodology read-only under `tied-bundle/`.
4. [`as-operated-baseline.md`](../../vocab/as-operated-baseline.md) — VRAI vs RDB authority rules.

---

## Registry file map

All under [`replacement-discovery/registry/`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/).

| File | Record families | Typical use |
| --- | --- | --- |
| [`actors.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/actors.yaml) | **ACT-*** | Who interacts with the store |
| [`outcomes.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/outcomes.yaml) | **OUT-*** | Value outcomes |
| [`capabilities.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/capabilities.yaml) | **CAP-*** | Operator-facing capabilities |
| [`workflows.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/workflows.yaml) | **WF-*** | End-to-end flows |
| [`contracts.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/contracts.yaml) | **CON-*** | Intended vs observed contracts |
| [`data.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/data.yaml) | **DAT-*** | Data stores and indexes |
| [`integrations.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/integrations.yaml) | **INT-*** | External seams (IDE, CLI, CI) |
| [`evidence.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/evidence.yaml) | **EV-*** | Evidence artifact index |
| [`verification.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/verification.yaml) | **VER-***, **CGAP-*** | Verification mapping and gaps |
| [`gaps.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/gaps.yaml) | **GAP-*** | Open or closed analysis gaps |
| [`failures.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/failures.yaml) | **FAIL-*** | Operational failure modes |
| [`quality.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/quality.yaml) | Quality / ops attributes | Security, ops, harness |
| [`topology.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/topology.yaml) | Topology nodes | As-built layout |

Machine uncertainty register: prefer **`gaps.yaml`** + **`09-*`** over re-deriving from narrative alone.

---

## Since analysis exit

Analysis froze at **2026-11-18**. The RDB registry was **not** re-opened for these items; they live in **VRAI** or glossary and may be newer than YAML snapshots:

| Topic | Where to read | Notes |
| --- | --- | --- |
| MCP **`index_read_mode`**, **`methodology_root_source`**, `TIED_STORE_ROOT` fallback | [`REQ-TIED_MCP_INDEX_READ_INTROSPECTION`](../../working/REQ-TIED_MCP_INDEX_READ_INTROSPECTION/PLAN.md), [`tied-yaml-mcp.md`](../../vocab/tied-yaml-mcp.md) | Closes **GAP-005** at narrative level (DAT-011); RDB **GAP-005** row may still cite survey text from exit |
| As-operated checklist facet | [`REQ-TIED_AS_OPERATED_BASELINE`](../../working/REQ-TIED_AS_OPERATED_BASELINE/PLAN.md), [`as-operated-baseline.md`](../../vocab/as-operated-baseline.md) | Normative **when `as_operated_baseline.mode: active`** — separate from this navigation guide |

Do **not** edit `DOC-TIED-RDB-ANALYSIS/registry/` to “sync” these unless sponsor opens a new analysis engagement.

---

## Related programs (orthogonal)

| Program | Role |
| --- | --- |
| [`replacement-discovery-baseline/PLAN.md`](../replacement-discovery-baseline/PLAN.md) | Parent non-TIED program (Wave 2 closed) |
| [`REQ-TIED_AS_OPERATED_BASELINE`](../../working/REQ-TIED_AS_OPERATED_BASELINE/PLAN.md) | TIED enrollment for snapshots at checklist gates |
| [`opportunities-inbox.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/opportunities-inbox.md) | Draft opportunities — **not** approved for replacement |

---

## Narrative artifact order (00–09)

| File | Phase theme |
| --- | --- |
| `00` | Mission, boundary, assumptions |
| `01` | Users, outcomes, domain |
| `02` | Capabilities and workflows |
| `03` | Contracts and observed behavior |
| `04` | As-built and as-operated |
| `05` | Data, state, integrations |
| `06` | Quality, operations, security |
| `07` | Failure, risk, historical decisions |
| `08` | Verification and characterization |
| `09` | Evidence uncertainties and questions |

Full paths: [`tied-project/working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/).