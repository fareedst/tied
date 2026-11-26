# PLAN — DOC-ZEROSHOT-COMPARISON (refine pass 1)

**Prompt type:** `external-service-comparison` (Waves 1–2; Wave 3 handoff only)
**Source:** https://github.com/the-open-engine/zeroshot (read-only inspection 2026-11-26)
**Slug:** `zeroshot` (vendor kebab: `the-open-engine`)
**REQ token minted:** none

## Scope

- Wave 1: `docs/comparisons/the-open-engine-zeroshot.md` (stub: link + summary, no article/README body)
- Wave 2: `docs/comparisons/the-open-engine-zeroshot-vs-tied-agent-management.md` (14 template sections)
- Wave 3: handoff block only; no REQ/ARCH/IMPL mint, no project YAML writes, no skill or bundle edits

## Distinct from

| Sibling | Owns | This doc owns |
| --- | --- | --- |
| [LazyCodex × TIED](../../../docs/comparisons/lazycodex-agent-harness-vs-tied-agent-management.md) | Codex installer + OmO discipline roles | Engine-enforced *graph* as the process authority |
| [LaneConductor × TIED](../../../docs/comparisons/laneconductor-agent-management-vs-tied-agent-management.md) | Visibility into what an agent is doing | Multi-agent *routing and verdicts* that decide the next step |
| [LangChain harness × TIED](../../../docs/comparisons/langchain-harness-engineering-vs-tied-agent-management.md) | Deep-agent trace benchmarks | Review-loop topology and retry limits |
| [Cursor harness × TIED](../../../docs/comparisons/cursor-harness-engineering-vs-tied-agent-management.md) | Cursor telemetry and reliability | Cross-harness adapters and per-node model choice |
| [Traefik harness/platform × TIED](../../../docs/comparisons/traefik-harness-platform-vs-tied-agent-management.md) | Harness/platform seam vocabulary | Authority of a validated graph vs TIED gate authority |
| [AWS MCHC × TIED](../../../docs/comparisons/aws-multi-coding-harness-compare-vs-tied-agent-management.md) | Three-harness arena | Single-product graph engine with pluggable harnesses |

## Evidence plan

1. README (done): positioning, graph model, delivery modes, plans, Active Memory.
2. `docs/concepts/execution.md` (done, partial): run boundary (validate before start), graph groups, retry limits set by graph not agent.
3. `docs/project/harness-adapters.md` (done, partial): harness IDs and providers; contributed vs core maintenance.
4. `CHANGELOG.md` (done): v8.0.0 native executable as sole runtime.
5. `plugins/`, `.agents/` (listed only): bundled plugin names (`zeroshot-claude`, `zeroshot-openai`).

Not read: `docs/guides/review-loop.md`, `docs/guides/active-memory.md`, `docs/reference/cluster/graph.md` bodies. Claims about them stay labeled vendor-reported.

## Authority boundary

Zeroshot enforces graph routing and retry limits. TIED enforces REQ/ARCH/IMPL truth, checklist gate receipts, and `tied_verify`. Neither substitutes for the other.
