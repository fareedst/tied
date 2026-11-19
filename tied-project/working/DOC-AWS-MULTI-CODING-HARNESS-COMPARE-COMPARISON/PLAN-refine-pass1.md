# AWS multi-coding-harness-compare × TIED — refined plan (pass 1)

| Field | Value |
| --- | --- |
| **Working token** | `DOC-AWS-MULTI-CODING-HARNESS-COMPARE-COMPARISON` (outreach doc bundle; **no REQ mint**) |
| **Refined** | 2026-11-18 |
| **Source** | [awslabs/multi-coding-harness-compare](https://github.com/awslabs/multi-coding-harness-compare) — read-only GitHub API |
| **Evidence** | [evidence/url-fetch-receipt.md](./evidence/url-fetch-receipt.md) — themes only |
| **Process** | [@external-service-comparison](../../../tools/bundled-prompt-type-skills/external-service-comparison/SKILL.md) |
| **Tracker** | [checklist-tracker-refine.yaml](./checklist-tracker-refine.yaml) |

**Sibling pattern:** [langchain-harness-engineering-vs-tied-agent-management.md](../../../docs/comparisons/langchain-harness-engineering-vs-tied-agent-management.md) (benchmark harness loop); [afurmanov-harness-profiler-vs-tied-agent-management.md](../../../docs/comparisons/afurmanov-harness-profiler-vs-tied-agent-management.md) (factory trace).

---

## Distinct from

| Sibling | Owns | This bundle owns |
| --- | --- | --- |
| LangChain × TIED | Single harness tuned on Terminal Bench via LangSmith traces | **Three commercial harnesses** on one task with **Strands Evals** scoring |
| Cursor × TIED | Fleet telemetry, Keep Rate, production evals | **Local arena** comparing Claude Code / Codex / Kiro side-by-side |
| Furmanov × TIED | JSONL sequence profile for one Claude factory | **Cross-harness** bake-off UI + Bedrock judge plane |
| HMEP / agentstream | Session JSONL import, configuration fingerprint | **Task-level implementation rubric** + isolated checkouts |
| Traefik × TIED | Harness/platform **seam** vocabulary | **Arena operator** security + approval mailboxes at harness layer |
| Plannotator × TIED | Sponsor review UI for plans/diffs | **Empirical harness comparison** after implementation, not plan markup |

**Wave 3:** **Defer** REQ unless sponsor scopes **`add-feature`** for HMEP ingest of MCHC exports or a client-local arena bridge.

---

## Implement

| Artifact | Action |
| --- | --- |
| `docs/comparisons/aws-multi-coding-harness-compare.md` | Wave 1 stub |
| `docs/comparisons/aws-multi-coding-harness-compare-vs-tied-agent-management.md` | Wave 2 (14 sections) |
| `.gitignore` | Two `!docs/comparisons/…` lines |

**Verification:** claim labels, section parity, no REQ mint, no README/source paste, anti-pattern “paste vendor article” present.