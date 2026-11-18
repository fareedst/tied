# Non-TIED plan: TIED store RDB navigator

**Slug:** `tied-store-rdb-navigator`  
**plan_phase:** `post-build` (2026-11-18)  
**Source:** Cursor plan `tied_rdb_navigator_7bc5695b.plan.md` → `@non-tied-refine`  
**Handoff:** `@non-tied-build` (slices D1–D6) → `@non-tied-close` when `test-strategy.md` gates pass  
**Track:** Doc-only; **no** project REQ/ARCH/IMPL minting ([`non-tied-boundary.md`](../../../tools/bundled-prompt-type-skills/prompt-shared/non-tied-boundary.md))

---

## 0. Refine locks (2026-11-18)

| Topic | Decision |
| --- | --- |
| **Reader's guide** | Single committed **`RDB-READERS-GUIDE.md`** — indexes the store dogfood corpus; does **not** duplicate `00–09` prose |
| **Three corpora** | **(1)** Generic runbook [`replacement-discovery-baseline-runbook.md`](../../../docs/methodologies/replacement-discovery-baseline-runbook.md); **(2)** Store analysis [`DOC-TIED-RDB-ANALYSIS`](../../working/DOC-TIED-RDB-ANALYSIS/PLAN.md) (phases 0–7 **complete**); **(3)** **VRAI** in `tied-project/` REQ/ARCH/IMPL — design intent, not as-operated authority |
| **Registry IDs** | `CAP-*`, `CON-*`, `GAP-*`, `FAIL-*`, `CGAP-*` are **RDB engagement records** — not `[REQ-*]` tokens ([`as-operated-baseline.md`](../../vocab/as-operated-baseline.md)) |
| **Guide vs corpus** | Factual claims about **observed** behavior cite RDB paths; **intent** cites VRAI or runbook |
| **Compose** | Brownfield prior [`DOC-STDD-TIED-PROJECT-BROWNFIELD`](../../working/DOC-STDD-TIED-PROJECT-BROWNFIELD/) remains a **secondary** entry when topics predate RDB; prefer RDB when both exist unless RDB marks supersession |
| **Freshness** | Guide header locks analysis exit **`2026-11-18`** ([`analysis-exit-review.md`](../../working/DOC-TIED-RDB-ANALYSIS/evidence/analysis-exit-review.md)); **“Since analysis exit”** subsection lists VRAI deltas (min. [`REQ-TIED_MCP_INDEX_READ_INTROSPECTION`](../../working/REQ-TIED_MCP_INDEX_READ_INTROSPECTION/PLAN.md), GAP-005 closure) without editing RDB registries |
| **RDB mutation** | **Forbidden** except fixing **broken relative links** found during LINK-01 |
| **Phases 8–11** | **Forbidden** as deliverables or completion criteria (SCOPE-01) |
| **Length** | ~4–8 pages in `RDB-READERS-GUIDE.md`; deep detail stays in linked corpus |
| **Vocab RECORD** | **Build slice D5 only** — one **See also** row in [`domain-references.md`](../../vocab/domain-references.md) (and optional short pointer in [`as-operated-baseline.md`](../../vocab/as-operated-baseline.md)); run `validate_vocab_index.rb` if index **tables** change |
| **LINK automation** | **Optional** `evidence/check-guide-links.mjs` — not blocking v1 if manual LINK-01 checklist passes |

### Costly choices (accepted)

| Choice | Ladder | Decision |
| --- | --- | --- |
| Guide lives under `non-tied-plans/` not inside `working/DOC-*` | Reversible | Keeps consumption doc separate from dogfood engagement token |
| No RDB registry sync on build | Reversible | Avoids false “analysis reopened”; freshness via narrative subsection only |
| Manual LINK-01 for v1 | Reversible | Script optional in D6 |

---

## Sponsor intent

**Problem:** Wave 2 analysis is complete under [`tied-project/working/DOC-TIED-RDB-ANALYSIS/`](../../working/DOC-TIED-RDB-ANALYSIS/). Readers lack one **entry point** and may treat RDB registry rows as REQ satisfaction.

**Outcome:** Reader's guide under this slug — **not** a second analysis pass.

**Out of scope (locked):**

- Re-running RDB phases 0–7 or opening phases 8–11
- Project REQ/ARCH/IMPL indexes, IMPL sidecars, Tracker
- Product/source code changes
- Promoting RDB rows to VRAI without `@add-feature` / BFIE

**Upstream (read-only):**

| Source | Role |
| --- | --- |
| [`DOC-TIED-RDB-ANALYSIS`](../../working/DOC-TIED-RDB-ANALYSIS/PLAN.md) | Canonical as-operated corpus |
| [`replacement-discovery-baseline/PLAN.md`](../replacement-discovery-baseline/PLAN.md) | Parent program + gates G-0–G-9 |
| [`as-operated-baseline.md`](../../vocab/as-operated-baseline.md) | VRAI vs RDB vs BFIE |
| [`analysis-exit-review.md`](../../working/DOC-TIED-RDB-ANALYSIS/evidence/analysis-exit-review.md) | Delivered artifact inventory |

```mermaid
flowchart TB
  subgraph reader [Reader]
    Q[task or role question]
  end
  subgraph guide [RDB-READERS-GUIDE.md]
    IX[task index]
    PATHS[role paths]
    FRESH[since analysis exit]
  end
  subgraph rdb [DOC-TIED-RDB-ANALYSIS]
    NARR[00-09 md]
    REG[registry yaml]
  end
  subgraph vai [VRAI]
    REQ[tied-project REQ ARCH IMPL]
  end
  Q --> guide
  guide --> rdb
  FRESH --> REQ
```

---

## Deliverables

| File | Phase | Purpose |
| --- | --- | --- |
| `PLAN.md` | plan/refine | This file |
| [`test-strategy.md`](./test-strategy.md) | refine | Doc validation gates |
| [`CITDP-tied-store-rdb-navigator.yaml`](./CITDP-tied-store-rdb-navigator.yaml) | refine | `tied_tokens_new: []` |
| **`RDB-READERS-GUIDE.md`** | build | Primary deliverable |
| [`evidence/session-handoff.md`](./evidence/session-handoff.md) | rolling | Plan execution steps |

**Orthogonal enrollments (do not supersede):**

- [`REQ-TIED_AS_OPERATED_BASELINE`](../../working/REQ-TIED_AS_OPERATED_BASELINE/PLAN.md) — checklist facet + snapshots when `active`
- [`replacement-discovery-baseline`](../replacement-discovery-baseline/PLAN.md) — Wave 2 program (closed)

---

## Build slices (`@non-tied-build`)

| Slice | Work |
| --- | --- |
| **D1** | Skeleton: mission, `DOC-TIED-RDB-ANALYSIS` token, phases 8–11 deferral, when **not** to use RDB, VRAI vs RDB vs runbook (one Mermaid, terms from vocab) |
| **D2** | Task index table (*If you need…* → narrative file + registry). **Minimum rows:** MCP two-folder read/write (`03`, `05`, `contracts.yaml` CON-003/021/022); install linked vs full (`04`, CAP-002); checklist + prompt-types (`02`, CAP-001/006); harness split signal (`06`, `07`, FAIL-002, GAP-006); verification (`08`, `verification.yaml`) |
| **D3** | Role paths with time budgets: **Sponsor** 15–20 min (`00`, `analysis-exit-review`, `09`); **Implementer** 60–90 min (`02`→`03`→`05` + `topology.yaml`); **Agent** bootstrap (`00` + critical FAIL/GAP table + [`AGENTS.md`](../../../AGENTS.md) `tied_config_get_base_path`) |
| **D4** | Registry map: each `replacement-discovery/registry/*.yaml` and record families (ACT, OUT, CAP, CON, DAT, INT, VER, GAP, FAIL, …) |
| **D5** | Vocab **See also** per refine lock; validate vocab index if tables touched |
| **D6** | Run `test-strategy.md` gates; update handoff checkboxes; propose commit message for `@non-tied-close` |

### Critical-path callouts (must appear in guide)

Link to corpus for: **FAIL-001**, **GAP-005** (verified), **GAP-006**, **CGAP-001** — via [`gaps.yaml`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/registry/gaps.yaml) and [`09-evidence-uncertainties-and-questions.md`](../../working/DOC-TIED-RDB-ANALYSIS/replacement-discovery/09-evidence-uncertainties-and-questions.md).

---

## Handoff sequence

| Step | Skill |
| --- | --- |
| Refine (done) | `@non-tied-refine` |
| Build | `@non-tied-build` D1–D6 |
| Commit | `@non-tied-close` |