# Non-TIED plan: code understanding presentation catalog

**Slug:** `code-understanding-presentation-catalog`  
**plan_phase:** `post-build` + `p0-shipped-verify` (2026-12-04)  
**Refined:** 2026-12-04 via `@non-tied-refine`  
**Linked Cursor plan:** `~/.cursor/plans/p0_backlog_shipped_verify_f98bc85a.plan.md`  
**Handoff:** `@non-tied-close` optional

---

## 0. Refine locks

| Topic | Decision |
| --- | --- |
| **Audience** | Sponsors, agents, and assessors operating the **stdd TIED store** as reference client; patterns **generalize** to any post-`tied-install` client unless noted store-only |
| **Deliverable home** | **Plan folder only** — `CATALOG.md` under this slug; **no** `tied-bundle/docs/` promotion or `.gitignore` changes in this track (sponsor locked) |
| **Center of gravity** | **Presentation** of understanding (formats, content, style, consumers) — not new comprehension tooling, not CodeFlow / third-party viz, not Wave 3 appendix (cancelled) |
| **Understanding scope** | Evidence-bounded: source graph (TS/JS), corpus graph (`tied-project/`), IMPL pseudo-code analysis, EDPC/EASAR choreography, tests + `tied_verify` — **not** runtime proof, not full polyglot graphs |
| **Authority vocabulary** | Catalog uses EDPC claim classes where relevant (**Declared** / **Derived** / **Observed** / **Unknown**); machine artifacts cite `proof_boundary` — never imply REQ **Implemented** without verify receipts |
| **Schema paste policy** | **Costly choice (accepted):** catalog **indexes** schema ids and file paths; does **not** embed full JSON/YAML schema bodies (reversible; avoids drift) |
| **Diagram budget** | **One** Mermaid figure in `CATALOG.md` (four-plane model below); additional views use tables |
| **CITDP** | **Omitted** — doc-only catalog; no `CITDP-*.yaml` unless sponsor later scopes retrospective |
| **TIED track** | No REQ/ARCH/IMPL mint; reference existing tokens only |
| **Vocab RECORD** | **Defer** — reuse terms from [edpc-comprehension.md](../../vocab/edpc-comprehension.md); add glossary row only if build introduces a durable new label |

### Costly choices (accepted)

| Choice | Ladder | Rationale |
| --- | --- | --- |
| Store-exemplar vs generic client | Reversible | Call out store paths (`tied-bundle/reports/`, store git policy) inline |
| Six personas + methodology maintainer row | Reversible | Seven rows in consumer matrix |
| MCP tool inventory via build-time grep | Reversible | Plan lists categories; build fills appendix from `mcp-server/src/tools/index.ts` |

---

## 1. Restated request

Document how **this project** presents its understanding of **code** and the **`tied-project/`** corpus: what can be **generated** (format, content, style), how outputs **map to TIED records**, and how **consumers** (sponsor, agent, assessor, CI, external reader, methodology maintainer) receive visual or machine reports.

**Boundary:** [non-tied-boundary.md](../../../tools/bundled-prompt-type-skills/prompt-shared/non-tied-boundary.md).

---

## 2. Four-plane model (catalog §2 figure)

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

**Proof boundaries (must cite in catalog):**

- [mcp-server/src/source-graph/types.ts](../../../../mcp-server/src/source-graph/types.ts) — `PROOF_BOUNDARY`
- [mcp-server/src/corpus-graph/types.ts](../../../../mcp-server/src/corpus-graph/types.ts) — `PROOF_BOUNDARY`
- [edpc-comprehension.md](../../vocab/edpc-comprehension.md) — REQ/IMPL status vs `tied_verify`

---

## 3. `CATALOG.md` section contract (build order)

| § | Title | Must include |
| --- | --- | --- |
| 1 | Executive summary | Authority vs compose; link [working-artifact-placement.md](../../../tied-bundle/docs/working-artifact-placement.md) |
| 2 | Understanding layers | Table: mechanism × does not prove; include **tests** and **merged MCP read** |
| 3 | `tied-project/` record map | Indexes, details, sidecars, working, citdp, vocab, non-tied-plans; meta-hub corpus map + [code-to-token-map.md](../../working/DOC-STDD-TIED-PROJECT-BROWNFIELD/evidence/reports/code-to-token-map.md) as exemplar |
| 4 | Generated artifacts | JSON v1 receipts, EDPC/EASAR shells, pseudo-code analysis, envelopes, adversarial inquiry (local), meta-hub outputs, quality/diff-scoped hooks when cited |
| 4a | **Appendix: comprehension MCP tools** | Table built at build time: tool name → output shape → proof boundary (grep registration) |
| 5 | Sponsor-facing docs | `@project-overview`, `@workflow-visualization`, EDPC `evidence/reports/`; **exclude** `docs/comparisons/` as native generation |
| 6 | Consumer matrix | **Seven** personas × channels × proof relied upon; mini decision tree (orient vs REQ vs sponsor narrative) |
| 7 | Visualization style | Link [visual-encoding-standards.md](../../../../docs/visual-encoding-standards.md), workflow/project-overview rules, CAM boundary |
| 8 | Limits and siblings | Polyglot, corpus≠source, skill smoke ≠ doc quality; distinct from vocab-visual-encoding, external-services scatter, CodeFlow |

**REQ anchors (reference only):** `REQ-TIED_SOURCE_GRAPH_COMPREHENSION`, `REQ-TIED_CORPUS_COMPREHENSION`, `REQ-TIED_EDPC_COMPREHENSION`, `REQ-TIED_META_HUB_REPRESENTATION`, `REQ-TIED_WORKFLOW_VISUALIZATION_SKILL`, `REQ-TIED_CLIENT_PROJECT_OVERVIEW_SKILL`.

---

## 4. `@non-tied-build` steps

1. Author `CATALOG.md` per §3 (~8–12 pages; tables primary).
2. Run [test-strategy.md](./test-strategy.md) T1–T8; record pass/fail in `evidence/session-handoff.md`.
3. Update handoff Plan execution steps checkboxes.
4. Optional `@non-tied-close` — commit plan folder only if sponsor requests.

**Forbidden in build:** product code, TIED YAML mutations, bundle doc promotion.

---

## 5. Distinct from

| Sibling | Owns | This plan owns |
| --- | --- | --- |
| [stdd-vocab-visual-encoding](../stdd-vocab-visual-encoding/PLAN.md) | `dom.*` term coloring | Output formats + consumer routing |
| [tied-vs-external-services-visual-comparison](../tied-vs-external-services-visual-comparison/PLAN.md) | Disposition scatter chart | Native TIED/stdd comprehension channels |
| [braedonsaunders-codeflow × TIED](../../../../docs/comparisons/braedonsaunders-codeflow-vs-tied-agent-management.md) | Third-party browser map | In-repo MCP + EDPC presentation |

---

## 6. Open questions

| Question | Status |
| --- | --- |
| Deliverable under bundle docs? | **Closed** — plan folder only |
| Include CITDP? | **Closed** — omitted |
| Generic client vs store-only? | **Closed** — stdd exemplar with generic callouts |

**Gate:** refine complete — `@non-tied-build` may start.

---

## 9. P0 shipped verification (2026-12-04)

**Gate:** All Machine/MCP backlog rows with `priority=P0` are `status=shipped`.

**Evidence:** [evidence/p0-shipped-audit.md](./evidence/p0-shipped-audit.md)

**Build:** RED `assertMachineMcpP0Shipped` → remediate VRB-M-006–008, M-010, M-011, M-015 → flip statuses → P0-S1–S3 green.

**Stricter than** IMPL `SLICE_P0_POPULATE_AND_VALIDATE` (partial allowed there).

**Handoff:** `@non-tied-close` optional — validator, backlog, and working evidence paths if sponsor requests commit.