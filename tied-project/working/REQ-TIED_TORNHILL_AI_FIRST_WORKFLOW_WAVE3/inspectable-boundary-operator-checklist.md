# Inspectable boundary operator checklist

**Traceability:** [REQ-TIED_TORNHILL_AI_FIRST_WORKFLOW_WAVE3](PLAN.md) · [farley-executable-spec-compose.md](../../../tied-bundle/docs/farley-executable-spec-compose.md) (§Inspectable boundary, §Protect tests)

**Reference line:** [Tornhill AI-first workflow × TIED](../../../docs/comparisons/adamtornhill-ai-first-workflows-strategic-weapon-vs-tied-agent-management.md) · [Farley executable spec operator checklist](../REQ-TIED_FARLEY_EXECUTABLE_SPEC_WAVE3/executable-spec-operator-checklist.md) (separate file — not merged)

| When | Signal (Tornhill-reported literacy) | TIED action | Proof artifact |
| --- | --- | --- | --- |
| Before agent implementation | Mutable verification tree | **Client policy:** commit or branch-lock tests/spec before large agent runs | Git snapshot / branch name |
| Expand product / E2E scenarios | Harness-only intent | Pair Farley **red-first** + [AI-SDLC factory](../../../docs/comparisons/ai-sdlc-atdd-software-factory-vs-tied.md) protected `spec/` when sponsor wants GUARD | Scenario table mapped to `[REQ-*]` |
| Inspectability pass | Impl-coupled assertions | Domain-readable checks; refactor agent **test slop** (**Tornhill-reported**) | Review notes |
| TIED methodology slice | E2E-first product loop | **Unit-first** per [PROC-TIED_DEV_CYCLE](../../../tied-bundle/docs/processes.md) unless REQ documents exception | Failing unit/composition tests |
| Implement-complete claim | Tornhill personal coverage bars | **`tied_checklist_gate_validate`** + gate receipts — metrics **`not_measured`** | Gate JSON |

**CITDP prompt:** See compose guide [§ CITDP prompt](../../../tied-bundle/docs/farley-executable-spec-compose.md#citdp-prompt).