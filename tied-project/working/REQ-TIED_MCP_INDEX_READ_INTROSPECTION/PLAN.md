# [REQ-TIED_MCP_INDEX_READ_INTROSPECTION] — plan (verification phase)

| Field | Value |
| --- | --- |
| **Token** | `REQ-TIED_MCP_INDEX_READ_INTROSPECTION` (**enrolled**) |
| **Origin** | `@add-feature` → `@refine-plan` → `@build-plan` · RDB CON-021 / CON-022 · GAP-005 |
| **plan_phase** | `close_out_complete` |
| **refine_pass** | 2026-11-18 (pre-impl) · **2026-11-18-post-build** (this pass) |
| **CITDP** | Draft: [CITDP-REQ-TIED_MCP_INDEX_READ_INTROSPECTION.draft.yaml](./CITDP-REQ-TIED_MCP_INDEX_READ_INTROSPECTION.draft.yaml) → persist at verification |
| **Tracker** | [checklist-tracker.yaml](./checklist-tracker.yaml) |
| **Test strategy** | [test-strategy.md](./test-strategy.md) |
| **IMPL** | [IMPL-TIED_MCP_INDEX_READ_INTROSPECTION-pseudocode.md](../../implementation-decisions/IMPL-TIED_MCP_INDEX_READ_INTROSPECTION-pseudocode.md) |
| **Depth** | `profile_depth: minimal` · `gate_policy: advisory` · `depth_tier: minimal` |

**Refinement boundary (this pass):** PLAN, tracker, test-strategy, CITDP, session-handoff only — no further product scope expansion.

---

## Implementation status (build-plan complete through slice 3)

| Slice | Status | Evidence |
| --- | --- | --- |
| Enroll REQ/ARCH/IMPL + semantic tokens | done | `tied-project/{requirements,architecture,implementation}-decisions/`, `semantic-tokens.yaml` |
| 1 Resolver + yaml-loader | done | `mcp-server/src/methodology-root-resolution.ts`, `yaml-loader.test.ts`, `methodology-root-resolution.test.ts` |
| 2 Config + health | done | `tools/index.ts`, `server-info/health.ts`, `tied-config-report.mjs` notes |
| 3 Docs / RDB | done | `tied-yaml-mcp.md`, GAP-005 verified, DAT-011 |
| 4 Verification | done | `methodology-index-read-introspection.mcp.test.ts`; manifest; CITDP persisted |

### Post-build resolver note (locked)

Branches 3/5 share the sibling `tied-bundle/` sentinel. **Provenance:** `client_bundle` when `tied-bundle/install.json` exists; otherwise **`store_sibling`** (store self-host / dogfood).

---

## Sponsor intent (RESOLVE)

| Term | Meaning |
| --- | --- |
| **Two-folder read model** | MCP **reads** merge methodology indexes with project indexes; **writes** touch `tied-project/` only ([CON-003](../../DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/contracts.yaml)) |
| **Store self-host (CON-021)** | `TIED_BASE_PATH` = `tied-project/`; methodology root = repo-root `tied-bundle/` sibling (`store_sibling`) |
| **Linked degradation (CON-022)** | Without materialized bundle or env override, methodology root may be null → `index_read_mode: project_only` |
| **index_read_mode** | `merged` \| `project_only` — derived from non-null methodology root |
| **methodology_root_source** | Provenance enum — must match resolver branch order in code |
| **GAP-005** | Document `tied-project/config.yaml` `identity.routing` × writable root × methodology root (**closed** via DAT-011 + vocab) |

**Sponsor choice (locked):** Full linked ergonomics — `TIED_STORE_ROOT` fallback before legacy linked null, MCP introspection, store-mode `server_info` health, vocab + RDB gap closure.

---

## Resolver contract (implemented)

| Order | Branch | `methodology_root_source` |
| --- | --- | --- |
| 1 | `TIED_CLIENT_BUNDLE_PATH` / legacy | `env_bundle` |
| 2 | `install.json` `bundle_path` | `install_json` |
| 3 | Client `tied-bundle/requirements.yaml` (with `install.json`) | `client_bundle` |
| 3b | Sibling `tied-bundle/requirements.yaml` (no client install) | `store_sibling` |
| 4 | `templates/requirements.yaml` | `templates` |
| 6 | **`TIED_STORE_ROOT` + store corpus sentinels** | `store_root_env` |
| 7 | `.linked-methodology-view` without corpus | `legacy_linked_degraded` |
| 8 | `tied-project/methodology/` legacy | `legacy_methodology_dir` |
| 9 | No match | `null` |

**Module:** `resolveMethodologyRootWithMetadata` in `mcp-server/src/methodology-root-resolution.ts`; `resolveMethodologyRoot()` delegates.

---

## REQ satisfaction criteria (verification checklist)

| ID | Criterion | Metric | Status |
| --- | --- | --- | --- |
| **SC-IRI-FALLBACK** | `store_root_env` before linked null | U2 | pass (unit) |
| **SC-IRI-METADATA** | Single helper; source matches branch | M2/M3, unit tests | pass |
| **SC-IRI-INTROSPECT** | Additive `tied_config_get_base_path` fields | C1 MCP test | pass |
| **SC-IRI-HEALTH** | Store `methodology_corpus` not N/A when bundle present | H1 | pass |
| **SC-IRI-CONFIG-REPORT** | Notes cite introspection | manual / report notes | pass |
| **SC-IRI-DOCS** | GAP-005 verified; DAT-011 | registry + vocab | pass |
| **SC-IRI-WRITE-ISOLATION** | PIWI regression | U5 existing tests | pass |
| **SC-IRI-JSDOC** | No “null in store mode” on yaml-loader | code review | pass |

---

## Risk assessment (unchanged)

| ID | Risk | Tier | Ladder | Mitigation |
| --- | --- | --- | --- | --- |
| R-IRI-WRONG-STORE | Wrong `TIED_STORE_ROOT` tree | medium | **costly** for writes | Read-only merge; writes via `getBasePath()` + identity |
| R-IRI-SOURCE-DRIFT | Enum vs resolver | low | reversible | Single helper + tests |
| R-IRI-HEALTH-NOISE | Store health noise | low | reversible | Sibling sentinel branch |

Adversarial inquiry: **not applicable** (`minimal` / `advisory`).

---

## Verification sequence (slice 4)

```mermaid
flowchart LR
  tests[MCP contract tests C1 H1]
  citdp[Persist CITDP record]
  manifest[verification-evidence-manifest]
  gate[checklist verification gate]
  close[close-out optional]
  tests --> citdp --> manifest --> gate --> close
```

---

## Related tokens

- **depends_on:** REQ-TIED_TWO_FOLDER_LAYOUT, REQ-TIED_PROJECT_IDENTITY_MARKER_ROUTING, REQ-TIED_CONFIG_REPORT
- **related_to:** REQ-MCP_SERVER_INFO, REQ-TIED_PROJECT_INDEX_WRITE_ISOLATION, REQ-TIED_LAYERED_CLIENT_INSTALL

---

## Out of scope (unchanged)

- Auto-mutating `.cursor/mcp.json` at MCP startup
- Shared bootstrap ↔ MCP corpus npm module
- RDB phases 8–11
- PROC token v1

---

## Handoff

**Do next:** **`@close-out`** (REQ status, CHANGELOG, commit) when sponsor approves.