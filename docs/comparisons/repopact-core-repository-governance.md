# ForgeWire RepoPact Core (repository-native governance)

| Field | Value |
| --- | --- |
| **Source** | [ForgeWireLabs/repopact-core](https://github.com/ForgeWireLabs/repopact-core) · [PyPI repopact](https://pypi.org/project/repopact/) · [repopact-workbench](https://github.com/ForgeWireLabs/repopact-workbench) (separate UI product) |
| **Authors** | **ForgeWire-reported** (ForgeWireLabs org) |
| **Published** | Repo **created_at** 2026-09-25; **pushed_at** 2026-10-28 (**target-repo-observed** API) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the README or SPEC body. |
| **Captured** | 2026-11-21 |
| **Analysis (sibling)** | [repopact-core-repository-governance-vs-tied-agent-management.md](repopact-core-repository-governance-vs-tied-agent-management.md) |
| **Plan (working)** | [PLAN-refine-pass1.md](../../tied-project/working/DOC-REPOPACT-CORE-COMPARISON/PLAN-refine-pass1.md) |

---

## Why this file has no article body

The RepoPact README, `SPEC.md`, conformance fixtures, and agent contract text are read **off-repo** at the **Source** link. This stub retains metadata, **TL;DR**, and pointers only. Do not paste README architecture SVGs, JSON fixture bodies, or schema trees into repository paths.

**Off-repo read:** [github.com/ForgeWireLabs/repopact-core](https://github.com/ForgeWireLabs/repopact-core)

---

## TL;DR

Summarizes themes for the sibling analysis (**RepoPact-reported** / **target-repo-observed** / **ForgeWire-reported** where noted; not independently verified in stdd).

- **Mission:** Keep project intent, authority, constraints, open work, and completion evidence in **versioned repository files** so the next human or agent can resume from shared state (**RepoPact-reported**).
- **Problem:** **Governance discontinuity** when code survives handoff but authorized scope, settled decisions, and evidence do not (**RepoPact-reported**).
- **Spine:** intent → scoped authority → work item → implementation → evidence → audit → history (**README** themes).
- **Records:** Governance (roles, scopes, invariants, frozen surface), **work items** with acceptance criteria, **decisions**, **evidence** with provenance (`concrete` / `provisional` / `inferred`) (**RepoPact-reported**).
- **Authority model:** Source JSON/markdown in the repo wins; dashboards, optional **Repository Orientation Graph (ROG)**, Workbench screens, and generated docs are **derived views** only (**RepoPact-reported**).
- **Tooling:** `repopact` CLI (`init`, `adopt`, `validate`, graph queries); **Rust** semantic engine as canonical validator; Python CLI wrapper; Apache-2.0 (**target-repo-observed**). Current release line **3.1.3** cited in README themes.
- **Agent use:** Host-agnostic; agents read `AGENTS.md`, active work items, governance—does not replace OS sandbox or tool permissions (**RepoPact-reported**).
- **Conformance:** Fixture corpus + **CONFORMANCE.md** define **version-scoped** compatibility—not universal effectiveness proof (**RepoPact-reported**).
- **Enforcement honesty:** Separates documented rules, session checks, optional **pre-action** admission, and true process/sandbox enforcement with bounded claims (**RepoPact-reported**).
- **Research:** Formal model, protocols, findings register—research artifacts distinct from shipped CLI contract (**RepoPact-reported**).
- **stdd measurement:** `repopact validate` on this repo **not run** here (**not_measured**).

---

## Notes for stdd readers

- Claims above are **summary-only** for comparison traceability. They are **not** TIED methodology proof unless labeled **TIED-existing** in Wave 2.
- RepoPact optimizes **any governed product repo** with its own schema—not the **tied-project/** REQ/ARCH/IMPL YAML graph as system of record.
- Conformance pass rate, adoption ergonomics, and Workbench UX are **`not_measured`** in stdd.
- **Wave 2:** [repopact-core-repository-governance-vs-tied-agent-management.md](repopact-core-repository-governance-vs-tied-agent-management.md) — RepoPact × TIED agent management (**reference only**).
- **Wave 3:** **Defer** unless sponsor scopes doc compose for client dual-stack adoption or scoped **`add-feature`**.