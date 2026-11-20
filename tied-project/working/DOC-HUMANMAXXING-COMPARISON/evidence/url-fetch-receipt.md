# HumanMaxxing — url-fetch receipt (themes only)

| Field | Value |
| --- | --- |
| **URL** | https://github.com/pgartlan/humanmaxxing |
| **Fetched** | 2026-11-19 |
| **Method** | Read-only `gh repo view`, `gh api …/readme`, recursive tree listing (no vendor source copy in-repo) |

## Observed themes (target-repo-observed; paraphrase only)

- Public MIT repo **humanmaxxing** v0.1.0; primary language **Shell** per GitHub metadata.
- Positioning: maximize human judgment in AI-assisted coding; site links **humanmaxxing.ai** and **receipts** narrative (not measured here).
- **getting-started.claude.md**: interview → repo survey → ordered install plan with human approval → resumable install ledger.
- **templates/**: behavioral contract (`CLAUDE.template.md`) and long-form procedures (`claude-details.template.md`).
- **skills/** (eleven): `start`, `review-plan`, `review-code`, `peer-review`, `worktree`, `checkpoint`, `ship`, `retro`, `trim`, `bootstrap-agents`, `bootstrap-claude-mds` — each `SKILL.md` (+ `references/` where used); Configuration blocks for team adaptation.
- **ship**: commit → PR → merge with blocking quality and E2E gates; shell scripts under `skills/ship/bin/`.
- **review-code**: multi-perspective review, fix pass, external second-opinion gate; writes sentinels checked by **ship** (target-repo-observed file layout).
- **hooks/**: Claude Code pack — protected-file guard, commit check, pending-question reprint; install via `bin/hooks-install.sh` (warn mode on onboarding).
- **tools/hm-lock.sh**, **hm-feedback.sh**: install provenance / approved feedback egress.
- **tests/run.sh** in CI across Linux, macOS bash 3.2, Windows Git bash (HumanMaxxing-reported in README paraphrase).
- Harness portability: Claude Code first; skills note harness capability gaps and degrade visibly for Cursor/Codex/Copilot CLI/Gemini CLI.

**No pasted README body** — read off-repo for exact wording.