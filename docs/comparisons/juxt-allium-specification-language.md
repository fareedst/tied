# JUXT Allium (behavioural specification language)

| Field | Value |
| --- | --- |
| **Source** | [allium-lang.org](https://allium-lang.org/) · [juxt/allium](https://github.com/juxt/allium) · [juxt/allium-tools](https://github.com/juxt/allium-tools) |
| **Authors** | **JUXT-reported** (juxt GitHub org); upstream **Allium-reported** for product mechanics |
| **Published** | Repo **created_at** 2026-01-25; **pushed_at** 2026-11-19 (**target-repo-observed** API) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the README or site body. |
| **Captured** | 2026-11-21 |
| **Analysis (sibling)** | [juxt-allium-specification-language-vs-tied-agent-management.md](juxt-allium-specification-language-vs-tied-agent-management.md) |
| **Plan (working)** | [PLAN-refine-pass1.md](../../tied-project/working/DOC-JUXT-ALLIUM-COMPARISON/PLAN-refine-pass1.md) |

---

## Why this file has no article body

The Allium README, skill Markdown, and language reference are read **off-repo** at the **Source** links. This stub retains metadata, **TL;DR**, and pointers only. Do not paste README diagrams, `.allium` example blocks, or skill trees into repository paths.

**Off-repo read:** [github.com/juxt/allium](https://github.com/juxt/allium) · [allium-lang.org](https://allium-lang.org/)

---

## TL;DR

Summarizes themes for the sibling analysis (**Allium-reported** / **target-repo-observed** / **JUXT-reported** where noted; not independently verified in stdd).

- **Framing:** Maintain a **behavioural specification** (`.allium`) alongside code so intent persists across agent sessions; LLM edits spec; optional CLI validates structure and infers gaps (**Allium-reported**).
- **Language core:** **Entities** plus **rules** with **when** (event), **requires** (preconditions), **ensures** (outcomes); structured syntax intended to surface contradictory rules without model cleverness (**Allium-reported**).
- **CLI:** Separate **allium-tools** repo—`allium check`, test propagation, tracing across rules, lifecycle/dead-end checks (**Allium-reported**); Homebrew/cargo install paths (**README** themes).
- **Skill workflows:** `/elicit`, `/distill`, `/tend`, `/weed`, `/propagate`, `/allium` entry; loop ties spec, generated tests, and implementation (**Allium-reported**).
- **Directions:** Spec-first (`elicit → propagate → implement → weed`) and code-first (`distill → propagate → weed`) entry paths (**Allium-reported**).
- **Harness portability:** `npx skills add juxt/allium` for Cursor and other Anthropic-style skill readers; Claude Code plugin as reference harness with hooks and LSP (**README** harness table themes).
- **Verification thesis:** Trust signal at **behaviour** level—run tests, reconcile spec/code, run CLI checks—not “unit tests green” alone (**Allium-reported**).
- **Pedagogy:** Contrasts session drift when “just reading code” and ambiguity in markdown specs (**Allium-reported**); MIT license (**target-repo-observed**).
- **Formal-methods positioning:** Topics include **formal-methods** and **BDD**/**SDD**; stdd has **not** run `allium check` on this repo (**not_measured**).

---

## Notes for stdd readers

- Claims above are **summary-only** for comparison traceability. They are **not** TIED methodology proof unless labeled **TIED-existing** in Wave 2.
- Allium optimizes **product-repo behavioural specs** and harness skills—not **tied-project/** REQ/ARCH/IMPL YAML authority.
- CLI effectiveness, contradiction detection quality, and generated-test fidelity are **`not_measured`** in stdd.
- **Wave 2:** [juxt-allium-specification-language-vs-tied-agent-management.md](juxt-allium-specification-language-vs-tied-agent-management.md) — Allium × TIED agent management (**reference only**).
- **Wave 3:** **Defer** unless sponsor scopes doc compose for optional client `.allium` overlay or scoped **`add-feature`**.