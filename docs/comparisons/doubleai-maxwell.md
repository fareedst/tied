# Maxwell: The first Code Execution Model

| Field | Value |
| --- | --- |
| **Source** | [doubleAI — Maxwell manifesto](https://heymaxwell.ai/manifesto) — full page text is **not** stored in this repository |
| **Authors** | doubleAI (**vendor-reported**; no individual author named on the page) |
| **Published** | Not shown on the manifesto; footer © 2026 (**vendor-reported**) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the article body. |
| **Captured** | 2026-11-26 (summary for analysis) |
| **Analysis (sibling)** | [doubleai-maxwell-vs-tied-agent-management.md](doubleai-maxwell-vs-tied-agent-management.md) |
| **Plan (working)** | [PLAN-refine-pass1.md](../../tied-project/working/DOC-DOUBLEAI-MAXWELL-COMPARISON/PLAN-refine-pass1.md) |

---

## Why this file has no article body

The manifesto was used to author the sibling analysis, but the **full page is not kept in-repo**. This stub retains metadata, **TL;DR**, and pointers. Read the page at the **Source** link; do not paste its body back into this repository.

---

## TL;DR

Summarizes themes used in the sibling analysis (**doubleAI-reported**; not independently verified here).

- **Category claim:** A "code execution model" that runs inside a live program, observes data and hardware, and emits optimised machine code with no human in the loop.
- **Correctness claim:** Each change must carry a machine-checked proof of equivalence to the code it replaces (conditional proofs with a fallback guard; composable proof components).
- **Product:** Maxwell, a superoptimiser for running Python and PyTorch workloads; source code unchanged; described as complementary to coding agents.
- **Status:** Controlled availability / early access; performance figures described as not guaranteed.
- **Self-reported evidence:** Customer and demo speedups (video-generation, transcription, graph analytics), plus research posts on GPU kernels and a pandas rewrite. None independently reproduced here.

---

## Notes for stdd readers

- Claims above are **vendor-reported** and must not be treated as TIED methodology proof or as evidence of Maxwell's effectiveness.
- Wave 2 maps the themes to TIED **gate, verify, and proof-boundary** surfaces. It does not evaluate or endorse the product.
- Effectiveness claims are **`not_measured`** for TIED unless an experiment is enrolled.
- **Wave 2:** [doubleai-maxwell-vs-tied-agent-management.md](doubleai-maxwell-vs-tied-agent-management.md) — code execution model × TIED agent management (**reference only**).
