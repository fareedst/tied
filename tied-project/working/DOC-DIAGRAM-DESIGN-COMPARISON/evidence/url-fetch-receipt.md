# URL fetch receipt — Diagram Design (themes only)

| Field | Value |
| --- | --- |
| **URL** | https://github.com/cathrynlavery/diagram-design |
| **Fetched** | 2026-11-21 |
| **Method** | GitHub API (`gh api` README, `SKILL.md`, `AGENTS.md` head); **no** body pasted below |

## Themes observed (target-repo-observed / Diagram-Design-reported)

- **Pitch:** Agent skill that emits **one self-contained HTML + SVG** file per diagram, editorial styling (“no shadows”, anti-“Mermaid slop”) (**Diagram-Design-reported**).
- **Scale:** **51** visual types per SKILL/README themes; GitHub **description** field still mentions **45** types (**target-repo-observed** mismatch).
- **Hosts:** Cursor, Claude Code, Codex, Qoder, Copilot, Factory, Pi, and other Agent Skills consumers; `npx skills add` and per-host plugin marketplaces (**Diagram-Design-reported**).
- **Outputs:** Branded schematics; import paths for Draw.io, Mermaid, Excalidraw, PlantUML; export to PNG/SVG via commands (**Diagram-Design-reported**).
- **Onboarding:** Style-guide gate on first diagram; profile markers (`.diagram-design`); website URL onboarding for palette/fonts (**target-repo-observed** SKILL.md).
- **Philosophy:** Deletion-first density (~4/10 nodes); coral accent as editorial focal color, not alarm (**Diagram-Design-reported**).
- **Semantic layer:** `semantic-patterns.md` routes behavior (queues, policy traces, secure paved road) before visual type pick — includes patterns named for **requirement traceability** and **traceable block decomposition** (**target-repo-observed**).
- **Maintainer gates:** `CONTRIBUTING.md` + `gates.local_commands` in `.maintainer-policy.json`; Python verify scripts (docs sync, screenshots, skin lint) (**target-repo-observed** `AGENTS.md` / scripts list).
- **Plugin surfaces:** `.claude-plugin`, `.codex-plugin`, `.factory-plugin`, `.qoder-plugin`; slash commands (`/export-diagram`, `/import-mermaid`, etc.) on native packages (**Diagram-Design-reported**).
- **Supply chain:** Official builds only from this repo; PRIVACY.md for network use (**Diagram-Design-reported**).
- **License:** MIT (**target-repo-observed**).
- **Social proof:** ~70k GitHub stars on fetch (**target-repo-observed** API); **not** TIED effectiveness evidence.
- **stdd:** No local `npx skills add` or diagram render in this session (**not_measured**).