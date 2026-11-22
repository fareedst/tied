# Cathryn Lavery Diagram Design

| Field | Value |
| --- | --- |
| **Source** | [cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design) · [diagramdesign.dev](https://diagramdesign.dev) · [Gallery](https://cathrynlavery.github.io/diagram-design/) |
| **Authors** | **Diagram-Design-reported** (Cathryn Lavery / LittleMight) |
| **Published** | Active maintenance through **pushed_at** 2026-11-22 (**target-repo-observed** API); skill **metadata version 2.6** (**target-repo-observed**) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the README or SKILL body. |
| **Captured** | 2026-11-21 |
| **Analysis (sibling)** | [cathrynlavery-diagram-design-vs-tied-agent-management.md](cathrynlavery-diagram-design-vs-tied-agent-management.md) |
| **Plan (working)** | [PLAN-refine-pass1.md](../../tied-project/working/DOC-DIAGRAM-DESIGN-COMPARISON/PLAN-refine-pass1.md) |

---

## Why this file has no article body

The Diagram Design README, gallery assets, `skills/diagram-design/references/`, and plugin manifests are read **off-repo** at the **Source** link. This stub retains metadata, **TL;DR**, and pointers only. Do not paste SKILL instructions, style-guide tokens, or screenshot HTML into repository paths.

**Off-repo read:** [github.com/cathrynlavery/diagram-design](https://github.com/cathrynlavery/diagram-design)

---

## TL;DR

Summarizes themes for the sibling analysis (**Diagram-Design-reported** / **target-repo-observed**; not independently verified in stdd).

- **Mission:** Let coding agents produce **editorial-quality architecture and process diagrams** as a **single HTML file** (inline SVG), suitable for stakeholders and designers—not generic Mermaid defaults (**Diagram-Design-reported**).
- **Catalog:** **51** visual types (architecture, sequence, Wardley, requirement traceability, event modeling, Gantt, and others); semantic-pattern table steers type choice (**Diagram-Design-reported** / **target-repo-observed**).
- **Install:** Cross-agent **`npx skills add cathrynlavery/diagram-design`**; optional native plugin marketplaces (Claude Code, Codex, Qoder, Factory) with slash commands for import/export/doctor (**Diagram-Design-reported**).
- **Brand fit:** First-run **style-guide gate**; onboard from a **website URL** or saved profile so palettes and fonts match the sponsor’s product (**Diagram-Design-reported**).
- **Interop:** Import from Draw.io, Mermaid, Excalidraw, PlantUML; export PNG/SVG (**Diagram-Design-reported**).
- **Design rules:** No drop shadows; limited coral accent for focus; target **~4/10** node density; delete before you decorate (**Diagram-Design-reported**).
- **Maintainer discipline:** Contributor **gate suite** (docs sync, screenshot freshness, plugin manifest parity); agents must follow CONTRIBUTING when extending types (**target-repo-observed** `AGENTS.md`).
- **Privacy / supply chain:** Network behavior documented in **PRIVACY.md**; official distribution only from this repository (**Diagram-Design-reported**).
- **stdd measurement:** No Diagram Design install or render run in this repo (**not_measured**).

---

## Notes for stdd readers

- Claims above are **summary-only** for comparison traceability. They are **not** TIED methodology proof unless labeled **TIED-existing** in Wave 2.
- Diagram Design optimizes **sponsor-facing visuals**—not the **`tied-project/`** REQ/ARCH/IMPL graph or checklist gate receipts.
- Star counts, skills.sh install badges, and CI green checks are **`not_measured`** as TIED effectiveness.
- **Wave 2:** [cathrynlavery-diagram-design-vs-tied-agent-management.md](cathrynlavery-diagram-design-vs-tied-agent-management.md) — Diagram Design × TIED agent management (**reference only**).
- **Wave 3:** **Defer** unless sponsor scopes operator guidance (Diagram Design vs bundle Mermaid vs `/visualize`) or scoped **`add-feature`**.