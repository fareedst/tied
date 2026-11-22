# Semantic brief: REQ-TIED_VOCABULARY_OWNERSHIP

**Pattern ID:** `SingleLeaf_TraceTree_VerificationLanes`  
**Leaf root:** **`REQ-TIED_VOCABULARY_OWNERSHIP`** (**Implemented** — **TIED-existing**)  
**Audience:** Sponsors, client maintainers, agents explaining layered vocabulary ownership  
**Plan:** [PLAN.md](./PLAN.md)  
**Parent pattern:** [semantic-brief-single-leaf-trace-tree-test-lanes.md](../diagram-design-req-leaf-semantic-brief/semantic-brief-single-leaf-trace-tree-test-lanes.md)  
**Status:** Operator brief — **reference only**; does not change REQ/ARCH/IMPL YAML or REQ status

---

## 1. Proof boundary

Figures in this brief are **illustrations** for communication. They do **not** re-open implement-complete for **`REQ-TIED_VOCABULARY_OWNERSHIP`**.

- A Mermaid preview does **not** substitute for **`tied_validate_consistency`**, **`tied_verify`** (when enrolled), or checklist gate receipts (**TIED-existing**).
- Truth remains in `tied-project/requirements/REQ-TIED_VOCABULARY_OWNERSHIP.yaml`, linked detail YAML, IMPL sidecar **titles** (not bodies on the figure), and `traceability.tests` paths listed in §6.
- Close-out evidence under [tied-project/working/REQ-TIED_VOCABULARY_OWNERSHIP/](../../working/REQ-TIED_VOCABULARY_OWNERSHIP/) is **platform-adjacent proof**; the figure is **harness-adjacent** comms only.
- External diagram hosts and gallery quality are **`not_measured`** as TIED effectiveness unless a sponsor-run evaluation charter says otherwise.

---

## 2. When to use this pattern

Use this brief when you need **one** legible figure for the **Implemented** vocabulary-ownership REQ leaf (not the whole methodology stack).

| Situation | Fit |
| --- | --- |
| Sponsor deck or client onboarding for “where glossaries live” | **Yes** |
| CITDP or blast-radius comms for vocab refresh / migrate behavior | **Yes** |
| Implement-close or verification gate sign-off | **No** — use working-folder evidence and tests |
| Full LEAP / CITDP stack for all PROC tokens | **No** — use [methodology-diagrams.md](../../../tied-bundle/docs/methodology-diagrams.md) and [vocabulary-layer-tied-leap-citdp.md](../../../tied-bundle/docs/vocabulary-layer-tied-leap-citdp.md) |

### Satisfaction criteria → tree / lane labels

Read-only mapping from [REQ-TIED_VOCABULARY_OWNERSHIP.yaml](../../requirements/REQ-TIED_VOCABULARY_OWNERSHIP.yaml):

| REQ criterion (summary) | Tree / lane anchor |
| --- | --- |
| Fresh bootstrap: methodology under `tied-bundle/vocab/`, handoffs under `tied-project/vocab/` | `child_paths`, `child_impl_handoffs`; **CompositionIntegration** |
| Migration: report-first; exact-only moves | `child_impl_migrate`; **Unit** (`migrate_vocab_ownership_test.rb`) |
| Refresh: replace methodology; preserve client + routing/catalog | `child_impl_methodology`, `child_impl_refresh`; **Unit** (`validate_vocab_index_test.rb`) |
| Routing/catalog identify ownership and resolve files | `child_arch`, `child_paths`; **VerifyConsistency** (index authority) |

---

## 3. Pattern ID

**`SingleLeaf_TraceTree_VerificationLanes`** — one **`[REQ-*]`** root, a **trace tree** of ARCH tokens and IMPL procedure **titles only**, and **verification swimlanes** aligned to enrolled tests. This slug is the **REQ worked example** paired with the parent brief’s DOC exemplar.

Vocabulary glossary row for this leaf figure: **Defer** (cite parent brief until sponsor RECORDs).

---

## 4. Inputs (operator checklist)

Before editing or previewing the Mermaid figures:

1. **Leaf root** — `REQ-TIED_VOCABULARY_OWNERSHIP`.
2. **Read-only sources** — MCP **read** tools (`yaml_detail_read`, `get_decisions_for_requirement`, `yaml_index_read`); confirm **`tied_config_get_base_path`** points at this repo’s `tied-project/` before reads in multi-root IDEs.
3. **Tree content** — seven nodes in §5; **exclude** IMPL pseudo-code bodies and Contract blocks.
4. **Lane content** — four lanes in §6; cite test paths from REQ `traceability.tests` exactly.
5. **Footnote paths** — `tied-project/requirements/REQ-TIED_VOCABULARY_OWNERSHIP.yaml`, `tied-project/architecture-decisions/ARCH-TIED_VOCABULARY_LAYERS.yaml`, `tied-project/implementation-decisions/IMPL-TIED_VOCABULARY_REFRESH-pseudocode.md` (titles only on figure).
6. **Node budget** — ≤ **7** tree nodes, ≤ **4** lane rows; second Mermaid chart optional for orchestration only.
7. **Diagram surface** — **committed Mermaid** in this brief (**Recommendation-only** for this slug); no external skill install.

---

## 5. Tree inventory (REQ leaf)

| Node ID | Token / artifact | One-line role |
| --- | --- | --- |
| `req_root` | `REQ-TIED_VOCABULARY_OWNERSHIP` | Separate methodology vs client vocabulary ownership |
| `child_arch` | `ARCH-TIED_VOCABULARY_LAYERS` | Two trees + discovery handoff decision |
| `child_impl_refresh` | `REFRESH_VOCABULARY` | Orchestrator procedure (title on figure only) |
| `child_impl_methodology` | `REFRESH_METHODOLOGY_VOCABULARY` | Snapshot replace + stale prune |
| `child_impl_handoffs` | `ENSURE_CLIENT_VOCABULARY_HANDOFFS` | `routing.md` / `domain-references.md` create-if-missing |
| `child_impl_migrate` | `MIGRATE_LEGACY_VOCABULARY` | Report-first; exact-only methodology moves |
| `child_paths` | `tied-bundle/vocab/` \| `tied-project/vocab/` | Ownership path surfaces |

Each figure node should show **token or path**, not quoted glossary bodies.

---

## 6. Verification lanes (Implemented REQ)

| Lane | Evidence |
| --- | --- |
| **Unit** | `scripts/migrate_vocab_ownership_test.rb`, `scripts/validate_vocab_index_test.rb` |
| **CompositionIntegration** | `mcp-server/src/e2e/bootstrap-and-load.test.ts` |
| **VerifyConsistency** | **`tied_validate_consistency`** remains index authority; figure does not replace it |
| **CloseOutReceipts** | Optional footnote: [tied-project/working/REQ-TIED_VOCABULARY_OWNERSHIP/evidence/](../../working/REQ-TIED_VOCABULARY_OWNERSHIP/evidence/) — illustration only |

Show **VerifyConsistency** explicitly so sponsors do not treat a polished Mermaid preview as YAML proof.

---

## 7. Map from parent pattern (DOC → this REQ)

Parent [semantic-brief-single-leaf-trace-tree-test-lanes.md](../diagram-design-req-leaf-semantic-brief/semantic-brief-single-leaf-trace-tree-test-lanes.md) §7 defines the **transfer recipe**. This brief **instantiates** it:

| Parent §7 facet | This REQ (concrete) |
| --- | --- |
| Root | `REQ-TIED_VOCABULARY_OWNERSHIP` |
| Tree children | `ARCH-TIED_VOCABULARY_LAYERS`; IMPL **`IMPL-TIED_VOCABULARY_REFRESH`** procedure titles: `REFRESH_VOCABULARY`, `REFRESH_METHODOLOGY_VOCABULARY`, `ENSURE_CLIENT_VOCABULARY_HANDOFFS`, `MIGRATE_LEGACY_VOCABULARY` |
| Test hints | `mcp-server/src/e2e/bootstrap-and-load.test.ts`, `scripts/migrate_vocab_ownership_test.rb`, `scripts/validate_vocab_index_test.rb` |
| Footnote | Detail YAML + pseudo-code sidecar path above; client handoffs `tied-project/vocab/routing.md`, `tied-project/vocab/domain-references.md` |
| Lanes | **Unit** / **CompositionIntegration** / **VerifyConsistency** / optional **CloseOutReceipts** (replaces DOC outreach lanes) |

MCP reads (no writes on this workflow): `yaml_detail_read` on REQ and ARCH tokens; `get_decisions_for_requirement` with `REQ-TIED_VOCABULARY_OWNERSHIP`.

---

## 8. Neutral layout mapping

| TIED facet | Layout family (this leaf) |
| --- | --- |
| Methodology vs client ownership | Layer stack (`tied-bundle/vocab` vs `tied-project/vocab`) |
| Handoff discovery | Small hub node → `routing.md` + `domain-references.md` |
| IMPL orchestration | Directed flow: `REFRESH_VOCABULARY` → methodology refresh → handoffs ensure |
| Unit / composition / consistency | Swimlane table in §6 (not duplicated inside Mermaid) |

### Diagram surface choice (this slug)

| Need | Preferred surface |
| --- | --- |
| This Implemented REQ leaf | **Mermaid in §12** (committed) |
| Maintainer full methodology stack | [methodology-diagrams.md](../../../tied-bundle/docs/methodology-diagrams.md) |
| V vs R+A+I literacy compose | [vocabulary-layer-tied-leap-citdp.md](../../../tied-bundle/docs/vocabulary-layer-tied-leap-citdp.md) |
| Quick chat explanation | **Defer** — in-transcript visualize |

---

## 9. Agent invoke stub (paste into chat)

Copy when an agent should refresh or explain the figure without TIED YAML writes:

> Read pattern **SingleLeaf_TraceTree_VerificationLanes** and brief `tied-project/non-tied-plans/req-vocabulary-ownership-leaf-semantic-brief/semantic-brief-REQ-TIED_VOCABULARY_OWNERSHIP.md`. Root **REQ-TIED_VOCABULARY_OWNERSHIP** (**Implemented**). Build a trace tree with seven nodes from §5 and four verification lanes from §6; use IMPL procedure **names** only from `IMPL-TIED_VOCABULARY_REFRESH-pseudocode.md`, not pseudo-code bodies. Confirm test paths match REQ `traceability.tests` exactly. Update **only** the Mermaid blocks in §12 if layout improves clarity; keep node IDs without spaces. Footnote every figure: “Illustration only — see YAML and tests for proof.” Do not install external diagram skills, do not mutate project REQ/ARCH/IMPL YAML, and do not claim **`tied_validate_consistency`** passed because the diagram renders.

---

## 10. Anti-patterns

| Anti-pattern | Risk | Remedy |
| --- | --- | --- |
| Diagram as REQ proof | REQ status mistaken as re-opened | Cite §1 and working-folder tests |
| Mixing ownership paths without handoff footnote | Client edits methodology snapshot | Show `routing.md` / `domain-references.md` on figure |
| Pasting IMPL Contract blocks on figure | Unmaintainable duplicate of sidecar | Procedure **titles** only |
| One folder for all glossaries on figure | Hides refresh safety story | Split `tied-bundle/vocab` vs `tied-project/vocab` |
| Skipping **VerifyConsistency** lane | Green Mermaid substituted for index proof | Keep §6 lane row explicit |

---

## 11. Related documents

- Plan track: [PLAN.md](./PLAN.md), [test-strategy.md](./test-strategy.md), [CITDP-req-vocabulary-ownership-leaf-semantic-brief.yaml](./CITDP-req-vocabulary-ownership-leaf-semantic-brief.yaml)
- Parent operator pattern: [semantic-brief-single-leaf-trace-tree-test-lanes.md](../diagram-design-req-leaf-semantic-brief/semantic-brief-single-leaf-trace-tree-test-lanes.md)
- Methodology stack figures: [methodology-diagrams.md](../../../tied-bundle/docs/methodology-diagrams.md)
- Vocabulary + intent stack: [vocabulary-layer-tied-leap-citdp.md](../../../tied-bundle/docs/vocabulary-layer-tied-leap-citdp.md)
- Client discovery handoff: [routing.md](../../vocab/routing.md)
- Implement working bundle (optional footnote): [REQ-TIED_VOCABULARY_OWNERSHIP](../../working/REQ-TIED_VOCABULARY_OWNERSHIP/)

---

## 12. Example figure (Mermaid)

*Illustration only — see REQ/ARCH/IMPL YAML and tests for proof.*

### Layer stack (ownership surfaces)

```mermaid
flowchart TB
  subgraph methodologyLayer [MethodologyBundle]
    BundleVocab["tied-bundle/vocab"]
  end
  subgraph clientLayer [ClientProject]
    ProjectVocab["tied-project/vocab"]
  end
  subgraph handoffLayer [Handoffs]
    Routing["routing.md"]
    DomainRefs["domain-references.md"]
  end
  BundleVocab --> Routing
  ProjectVocab --> Routing
  Routing --> DomainRefs
```

### IMPL orchestration (procedure titles only)

```mermaid
flowchart LR
  Orch[REFRESH_VOCABULARY]
  Meth[REFRESH_METHODOLOGY_VOCABULARY]
  Hand[ENSURE_CLIENT_VOCABULARY_HANDOFFS]
  Migr[MIGRATE_LEGACY_VOCABULARY]
  Orch --> Meth
  Orch --> Hand
  Migr -.->|report-first optional| Meth
```

**Caption:** Trace tree nodes in §5 attach to **ARCH-TIED_VOCABULARY_LAYERS** and the four procedure names above; swimlanes in §6 attach to the three test files in REQ `traceability.tests`.