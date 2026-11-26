# EvoOntology: A Self-Evolving Ontology Layer for Data Agents

| Field | Value |
| --- | --- |
| **Source** | [ruc-datalab/EvoOntology](https://github.com/ruc-datalab/EvoOntology) (MIT; Renmin University of China DataLab) |
| **Paper** | [arXiv 2609.15779](https://arxiv.org/abs/2609.15779) (listed in upstream README; publication date not verified in this capture) |
| **Authors** | Meiduo Chong, Shaolei Zhang, Ju Fan, Xiaoyong Du (per upstream README) |
| **Target snapshot** | `master` @ `607879b7d8668582c9bd0b3193ea15d5496c2d25` (2026-11-25, **target-repo-observed**) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the README or docs body. |
| **Captured** | 2026-11-26 |
| **Analysis (sibling)** | [ruc-datalab-evoontology-vs-tied-agent-management.md](ruc-datalab-evoontology-vs-tied-agent-management.md) |
| **Related capture (sibling)** | [open-ontologies-repository.md](open-ontologies-repository.md) (RDF/OWL engine; different ontology scope) |

---

## Why this file has no article body

This is a repository capture, not an article. The upstream README, USAGE guide, architecture doc, and plugin skill files are external content under the upstream license. This file keeps only the link, metadata, and a paraphrased summary so that no vendor prose or source tree is copied into the TIED repository. Vendor claims are labeled **EvoOntology-reported** (or **target-repo-observed** where a file in the upstream tree was read directly).

---

## TL;DR

- **Self-evolving ontology layer for data agents** — a versioned semantic layer (Content, Schema, and Tool layers) that agents query through MCP tools (`browse_semantics`, `resolve_semantics`), grounded in workload evidence (**EvoOntology-reported**; layer model observed in `docs/architecture.md`, **target-repo-observed**).
- **Build / Use / Record / Evolve / Evaluate lifecycle** — an initial `ontology_v0` is built from data and workload; execution trajectories are recorded; evolution proposes localized Candidate patches; a Candidate is published only when a paired evaluation against its Parent shows improvement (**target-repo-observed** in `docs/architecture.md`).
- **Accept / Reject / Incomplete state machine** — Reject feeds the next round; budget exhaustion or external block leaves the Parent in place rather than publishing (**target-repo-observed**).
- **Two modes** — `fixed_split` for benchmarks with fixed ground truth, and `rolling_trajectory` for production or cold-start use with an LLM Judge (**target-repo-observed**).
- **Packaging** — Claude Code and Codex plugins installed via marketplace; the Claude Code plugin runs a Session Start reminder hook that calls a bundled launcher script (**target-repo-observed** in `plugins/claude-code/hooks/hooks.json`). Core Python package has no declared runtime dependencies; Python 3.10+ (**target-repo-observed** in `pyproject.toml`).
- **Benchmarks** — BIRD (Text-to-SQL), DDR-10K (financial research), InsightBench (business insight). **EvoOntology-reported** gains over ReAct without an ontology layer are listed in the upstream README; they were not re-run in stdd.
- **Repository popularity** — upstream metadata at capture: about 1.3k stars and 120 forks (**target-repo-observed** via GitHub API). Popularity is not TIED proof.

---

## Notes for stdd readers

- **Proof boundary:** reference only. No benchmark, test suite, or plugin was executed during capture. Effectiveness for TIED is `not_measured`.
- **Wave 2 analysis:** [ruc-datalab-evoontology-vs-tied-agent-management.md](ruc-datalab-evoontology-vs-tied-agent-management.md).
- **Evidence receipt:** [url-fetch-receipt](../../tied-project/working/DOC-EVOONTOLOGY-TIED-COMPARISON/evidence/url-fetch-receipt.md) (themes only, no pasted body).
