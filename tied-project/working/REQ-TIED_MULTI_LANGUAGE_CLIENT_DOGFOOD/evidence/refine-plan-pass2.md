# refine-plan pass 2 — REQ-TIED_MULTI_LANGUAGE_CLIENT_DOGFOOD

**Date:** 2026-12-04  
**Input:** [PLAN.md](../PLAN.md)

## Changes

1. **Glossary ownership** — Canonical edits target `tied-project/vocab/multi-language-implementation.md`; store project vocab is behind cln-zip pilot vocab (no tri-spine/`_TS` yet).
2. **Guide edit map** — Frozen section-level actions (layout, anti-patterns, worked example, new metric + Wave B appendix).
3. **Template contract** — TypeScript spine row + metric/witness column required in test-strategy RED.
4. **Checklist hook** — Concrete impact-discovery task in `agent-req-implementation-checklist.md` (not YAML-only).
5. **Track C polyglot** — Exact insertion point after Track C evidence-order paragraph.
6. **Feedback capture shape** — MCP field table + `TIED_STORE_ROOT` + idempotency keys per cluster.
7. **FB-C07** — ZIP I/O ARCH slice-order lesson (optional feedback; required in guide).
8. **related_requirements** — Dogfood REQ `related_to` parent (noted for mint).

## Gate

Advisory `pre_implementation` — **allowed: true** — `gates/pre_implementation-2026-12-04T16-18-02-487Z.json`

## Handoff

Unchanged: `plan_phase: pre-implementation` → `@build-plan`.