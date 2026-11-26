# TLA+ Tools

| Field | Value |
| --- | --- |
| **Source** | [Leslie Lamport — TLA+ Tools](https://lamport.azurewebsites.net/tla/tools.html) |
| **Authors** | Leslie Lamport (page maintainer); tool credits on the page: Grégoire, Jefferson, Yu (SANY); Yuan Yu, Markus Kuppe (TLC); Informal Systems and TU Wien / Inria Nancy (Apalache); Microsoft Research–Inria Joint Centre and Kaustuv Chaudhuri (TLAPS); Keith Marzullo and Lamport (PlusCal) |
| **Published** | Page last modified 2022-03-18 (per the page) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the article body. |
| **Captured** | 2026-11-26 |
| **Analysis (sibling)** | [lamport-tla-tools-vs-tied-agent-management.md](lamport-tla-tools-vs-tied-agent-management.md) |
| **Related capture (sibling)** | None |

---

## Why this file has no article body

The source is a short index page for the TLA+ tool family. This repository keeps only a link, metadata, and a paraphrased TL;DR. The page text is not copied here. Evidence themes are recorded in `tied-project/working/DOC-LAMPORT-TLA-TOOLS-COMPARISON/evidence/url-fetch-receipt.md`.

---

## TL;DR

- The page lists the TLA+ toolchain: a parser (SANY), two model checkers (TLC, Apalache), a proof system (TLAPS), a PlusCal translator, and a TLATeX pretty-printer. (Paraphrase.)
- Most users run the tools through the TLA+ Toolbox. Standalone instructions live on a separate page. (Paraphrase.)
- TLC is aimed at executable specs and checks safety and liveness. Apalache is a symbolic checker for bounded safety and inductive invariants, using Z3. TLAPS checks written proofs rather than finite state spaces. (Paraphrase.)
- **Author-reported:** Apalache is "still experimental." TLC is said to scale roughly linearly for safety checking on machines with 32 or more cores. The page states no licence. (Paraphrase.)
- The page was last modified in 2022. Treat its tool status as a snapshot, not current. (Paraphrase.)

---

## Notes for stdd readers

- All maturity and performance statements are **Lamport-reported** (author-reported), not measured by TIED.
- No TIED effectiveness is claimed. See the sibling analysis for the proof boundary.
- Wave 2 analysis: [lamport-tla-tools-vs-tied-agent-management.md](lamport-tla-tools-vs-tied-agent-management.md).
