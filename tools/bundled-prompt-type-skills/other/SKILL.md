---
name: other
description: "Minimal custom workflow that produces a direct response to the request, with no TIED blocks. Same shape as question. Use when the caller names other, needs a custom prefix without CITDP, or selects the Other prompt type. Do not use for question (semantic difference is caller intent only) or any full TIED workflow."
disable-model-invocation: true
---

# other

Explicit invocation only (`@other` or `prompt-type: other`).

This skill is the workflow source of truth for client prompt-type invocation.
`tied-install.sh` installs it under `.cursor/skills/other/`. Task wrappers under
`.cursor/agents/` remain TIED-source development artifacts only.
[REQ-PROMPT_TYPE_GLOBAL_SKILLS] [ARCH-PROMPT_TYPE_GLOBAL_SKILLS]
[IMPL-PROMPT_TYPE_GLOBAL_SKILLS]

## Inputs

- **Optional prompt envelope:** `prompt-type: other`, `git-condition:` (informational)
- **Invocation remainder:** the request after the skill or agent name.

## Procedure

1. Process the invocation remainder.
   Verify: the response addresses each part of the remainder, and any assumption is stated.
2. When generating bash scripts, read [agent-shell-working-directory.md](../prompt-shared/agent-shell-working-directory.md) and start from [agent-shell-script-header.template.sh](../prompt-shared/agent-shell-script-header.template.sh).
   Check: the script header matches the template before the script is returned.

## Gates

None.

## Forbidden

CITDP/Tracker/Implement TIED blocks; `pbpaste`/`pbcopy`; automatic git.

## Error recovery

| Failure | Fix |
| --- | --- |
| Remainder is empty | Ask the caller for the request. |
| Request needs a TIED-tracked change | Stop and route to the matching TIED prompt type. |
| Generated script fails the header check | Re-create the header from the template and re-check. |
