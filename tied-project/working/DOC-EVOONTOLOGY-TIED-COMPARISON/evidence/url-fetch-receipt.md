# URL fetch receipt — EvoOntology (themes only)

| Field | Value |
| --- | --- |
| **URL** | https://github.com/ruc-datalab/EvoOntology |
| **Ref** | `master` @ `607879b7d8668582c9bd0b3193ea15d5496c2d25` (2026-11-25) |
| **Access date** | 2026-11-26 |
| **Method** | Read-only GitHub API (`gh api`): repo metadata, recursive tree listing, README, `docs/architecture.md`, `USAGE.md`, `pyproject.toml`, Claude Code plugin hook config and build-ontology skill. Files were decoded into a session scratch folder outside the repository and were not committed. |
| **Not run** | Target tests, benchmarks, plugin launcher, and any package install. No ephemeral checkout was created. |
| **Body text pasted** | No. This receipt and the Wave 1 and Wave 2 files contain paraphrase only. |

## Themes observed

- Self-evolving ontology layer for data agents, exposed via MCP tools.
- Build / Use / Record / Evolve / Evaluate lifecycle with Parent vs Candidate gating and Accept / Reject / Incomplete states.
- Two modes: fixed-split benchmark and rolling trajectory with LLM Judge.
- Claude Code and Codex plugins; Claude Code plugin has a SessionStart hook that runs a bundled launcher.
- Core package: Python 3.10+, no declared runtime dependencies, MIT license.
- Benchmarks: BIRD, DDR-10K, InsightBench.
- Vendor performance table is **EvoOntology-reported** and was not reproduced in stdd.

## Fetch failures

None.
