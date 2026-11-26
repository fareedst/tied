# URL fetch receipt — Uber optimizing agent skills

| Field | Value |
| --- | --- |
| **URL** | https://www.uber.com/us/en/blog/optimizing-ubers-agent-skills/ |
| **Fetched** | 2026-11-26 |
| **Method** | Single read by a `web-fetch` subagent (full page, not truncated); summary returned to the operator session |
| **Body paste** | **None** — themes only |

## Observed themes (Uber-reported)

- Skills marketplace scale: 5,000+ skills and 1M+ invocations per month (**Uber-reported**).
- Three-stage progressive disclosure: always-loaded description, body under about 500 lines, on-demand scripts and references (**Uber-reported**).
- Spec-first authoring with generated `SKILL.md` and test prompts (**Uber-reported**).
- Lint rules for numbered steps, per-step verification, and an error-recovery table (**Uber-reported**).
- Eval mix (golden, real-prompt trajectory, author-judged) and 70–90% pass-rate guidance (**Uber-reported**).
- Ablation with and without skill; blind judging; word-level ablation (**Uber-reported**).
- Cost levers with reported percentages; code mode; `.mcp.json` blocked in skills (**Uber-reported**).
- Papercut logging skill and triage loop (**Uber-reported**).

## Gaps noted by the fetch

- No before/after `SKILL.md` example and no numeric lint thresholds.
- Several figures were images and were not read; only captions and surrounding text were used.

## Not measured in stdd

- Any Uber cost, latency, or success-rate figure as TIED effectiveness proof.
- Uber's internal platforms (Minion, AES, devpods) and code-mode gateway behavior.
