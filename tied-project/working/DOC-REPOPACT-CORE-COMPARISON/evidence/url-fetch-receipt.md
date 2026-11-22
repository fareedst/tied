# URL fetch receipt — themes only

| Field | Value |
| --- | --- |
| **URLs** | https://github.com/ForgeWireLabs/repopact-core · sibling product https://github.com/ForgeWireLabs/repopact-workbench |
| **Fetched** | 2026-11-21 |
| **Method** | Read-only GitHub API (repo metadata, README decode, `AGENTS.md` sample) — **no body paste** |

## Observed themes (paraphrase)

**target-repo-observed** unless noted **RepoPact-reported** / **ForgeWire-reported**.

- **Thesis:** Repository-native governance so intent, authority, constraints, open work, and completion evidence survive clone/handoff across humans and coding agents (**README** themes).
- **Problem framing:** “Governance discontinuity” when chat/memory holds state but files do not (**RepoPact-reported**).
- **Lifecycle spine:** intent → scoped authority → work item → implementation → evidence → audit → history (**README** themes).
- **Record types:** governance (roles, scopes, invariants, frozen surface), work items (JSON lifecycle + markdown rationale), decisions, evidence with provenance grades (`concrete` / `provisional` / `inferred`) (**README** / **AGENTS.md** themes).
- **Authority rule:** Source records in repo are authoritative; dashboards, ROG graph, generated docs, Workbench views are **derived** and must reconcile on drift (**README** themes).
- **Engine:** Canonical validator and typed operations in **Rust**; Python package for CLI; Python validator as explicit comparator only (**README** themes). Release **3.1.3** on PyPI (**target-repo-observed** API/README themes).
- **Commands:** `repopact init`, `adopt` (with dry-run), `validate`, optional `check-frozen`, graph orient/search commands (**README** / **AGENTS.md** themes).
- **Agent contract:** Root-to-path `AGENTS.md` stack; deepest contract refines parents; writable scopes per role in `governance/owners.json` (**AGENTS.md** themes).
- **Enforcement boundary:** Documented checks vs optional `pre-action` admission vs OS sandbox—claims scoped to demonstrated boundary; decision 0060 referenced (**README** themes).
- **Conformance:** Version-scoped fixture corpus (`conformance/`) and **CONFORMANCE.md** as compatibility contract, not research proof (**README** themes).
- **Research stack:** Formal model, adversarial protocol, benchmark protocol, findings register—hypotheses separated from observed results (**README** themes).
- **CI posture:** Local-first verification; hosted CI as optional adapter (**README** themes). Repo includes `.github/workflows/governance.yml` (**target-repo-observed** tree).
- **Topics (API):** `ai-agents`, `developer-tools`, `python`, `repository-governance`, `rust` (**target-repo-observed**).
- **Scale:** **~1022** tracked blobs on `main` at fetch (**target-repo-observed**).

## Not stored here

Full README, SPEC.md, conformance fixtures, schema JSON bodies, or Rust/Python source trees.