# Bend

| Field | Value |
| --- | --- |
| **Source** | [Bend](https://bend-lang.com/) |
| **Repository** | [HigherOrderCO/Bend](https://github.com/HigherOrderCO/Bend) — **target-repo-observed** |
| **Published** | **Bend-reported** — landing page; evolution in progress |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the marketing site body. |
| **Captured** | 2026-11-18 |
| **Analysis (sibling)** | [bend-lang-proof-laws-language-vs-tied-agent-management.md](bend-lang-proof-laws-language-vs-tied-agent-management.md) |
| **Plan (working)** | [PLAN-refine-pass1.md](../../tied-project/working/DOC-BEND-LANG-PROOF-LAWS-COMPARISON/PLAN-refine-pass1.md) |

---

## Why this file has no article body

The Bend site and language guide are read **off-repo** at the **Source** link. This stub retains metadata, **TL;DR**, and pointers only. Do not paste landing-page copy, `GUIDE.md`, or repository README dumps into repository paths.

**Off-repo read:** [bend-lang.com](https://bend-lang.com/)

---

## TL;DR

Summarizes themes for the sibling analysis (**Bend-reported**; read site and `bend guide` for wording; not independently verified here).

- **Framing:** After widespread AI-authored code, humans need an ambiguity-free intent medium; Bend pairs **laws** (precise rules) with **proofs** (machine-checked implementation fidelity) and a **fast** compiler/runtime (**Bend-reported**).
- **Performance:** Native compilation; **Bend-reported** claims of near-C single-core speed and large multi-core/GPU speedups via implicit parallelism (split/join), without threads, locks, or hand-written GPU kernels.
- **Fast proof checking:** Type checker framed as proof checker (Lean/Rocq lineage) but **Bend-reported** sub-second checks suitable for agent edit loops.
- **LAWS.bend:** Declarative invariants (example: no move sequence yields victory); violations block shipping; demo contrasts merged bug vs proof-blocked retry (**Bend-reported**).
- **PROOF.bend:** Proof artifacts agents maintain; `bend PROOF.bend` suggested as pre-commit gate alongside laws (**Bend-reported**).
- **Agent integration:** Recommended `AGENTS.md` stanza — `bend guide`, keep `LAWS.bend`, proof before commit, parallelize (**target-repo-observed** on landing page).
- **Theory:** BendTT (affine dependent type theory), BendRT (parallel CPU/GPU runtime); full language via `bend guide` / `GUIDE.md` (**Bend-reported**).
- **Maturity:** Young project; backend focus Linux/macOS; report issues if broken (**Bend-reported**).

---

## Notes for stdd readers

- Claims above are **summary-only** for comparison traceability. They are **not** independently verified in Wave 1–2 and must not be treated as TIED methodology proof.
- Bend is a **programming language + proof gate**, not TIED YAML/MCP. Wave 2 maps **law/proof discipline** and **AGENTS.md hooks** to TIED **token traceability**, **pseudo-code contracts**, and **checklist gates** — **not** adoption of Bend as TIED core.
- Landing-page benchmark charts and “mathematically impossible to merge a bug” narratives are **Bend-reported**; **`not_measured`** in stdd unless enrolled in an evaluation cohort.
- **Wave 2:** [bend-lang-proof-laws-language-vs-tied-agent-management.md](bend-lang-proof-laws-language-vs-tied-agent-management.md) — Bend × TIED agent management (**reference only**).
- **Wave 3 compose:** [tests-vs-checker-backed-claims.md](../../tied-bundle/docs/tests-vs-checker-backed-claims.md) — § Law files and productized proof gates (Bend literacy).