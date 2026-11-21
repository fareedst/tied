# URL fetch receipt — themes only

| Field | Value |
| --- | --- |
| **URLs** | https://github.com/juxt/allium · https://allium-lang.org/ (referenced) · https://github.com/juxt/allium-tools (CLI sibling) |
| **Fetched** | 2026-11-21 |
| **Method** | Read-only GitHub API (`repos/juxt/allium`, README) — **no body paste** |

## Observed themes (paraphrase)

**target-repo-observed** unless noted **Allium-reported** / **JUXT-reported**.

- **Product framing:** “Specification language that talks back”; behavioural spec beside code for agentic engineering (**README** themes).
- **Artifacts:** `.allium` files with entities and rules (`when`, `requires`, `ensures`); spec and code as dual representations (**README** themes).
- **CLI (`allium-tools`):** Structural checks, data-flow tracing, lifecycle termination, dead-end detection; tests generation (**Allium-reported**); install via Homebrew/cargo (**README** themes).
- **Skill loop:** `/elicit` (forward from intent), `/distill` (backward from code), `/tend` (edit spec), `/weed` (reconcile drift), `/propagate` (generate tests), `/allium` entry router (**README** themes).
- **Verification story:** Agent loop gather → act → verify; tests + `/weed` + CLI checks as behavioural signal, not unit green alone (**Allium-reported**).
- **Harness matrix:** Skills portable Markdown; Claude Code reference harness (skills, subagents, post-edit hook, LSP); Cursor via `npx skills add juxt/allium` + recipe hooks (**README** table themes).
- **Topics (API):** `ai-agent-tools`, `formal-methods`, `spec-driven-development`, `behaviour-driven-development` (**target-repo-observed**).
- **License / activity:** MIT; repo created **2026-01-25**; pushed **2026-11-19**; **~541** stars at fetch (**target-repo-observed**).
- **Contrast narratives:** vs “point LLM at code” (session drift); vs markdown requirements (no contradiction surfacing) (**Allium-reported** pedagogy).
- **Out of scope:** Autocomplete-only assistants; harnesses with no instruction loading (**README** themes).

## Not stored here

Full README, `.allium` example fences, skill file bodies, or `allium-tools` source trees.