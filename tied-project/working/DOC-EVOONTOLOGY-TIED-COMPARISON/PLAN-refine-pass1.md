# EvoOntology × TIED — plan (pass 1)

| Field | Value |
| --- | --- |
| **Working token** | `DOC-EVOONTOLOGY-TIED-COMPARISON` (outreach doc bundle; **no REQ mint**) |
| **Planned** | 2026-11-26 |
| **Source** | https://github.com/ruc-datalab/EvoOntology (`master` @ `607879b7`) — read-only |
| **Process** | [external-service-three-wave-comparison-template.md](../../../tied-bundle/docs/external-service-three-wave-comparison-template.md) — **Wave 1 + Wave 2** |
| **Tracker** | [checklist-tracker-refine.yaml](./checklist-tracker-refine.yaml) |
| **Evidence** | [url-fetch-receipt.md](./evidence/url-fetch-receipt.md) |

## Distinct from

| Sibling | Scope owned by sibling | Overlap risk here |
| --- | --- | --- |
| [Open Ontologies](../../../docs/comparisons/open-ontologies-repository-vs-tied-agent-management.md) | RDF/OWL engine, reasoner, plan/apply, Lean certificates | Both say "ontology". This bundle is the data-agent semantic layer with trajectory-driven evolution. |
| [Heimsbakk](../../../docs/comparisons/veronika-heimsbakk-ai-generated-ontologies-vs-tied-agent-management.md) | Meaning ownership for LLM-generated ontologies | Low. Evaluation here is task-performance, not meaning review. |
| [NVIDIA Auto-Ontology](../../../docs/comparisons/nvidia-auto-ontology-vs-tied-agent-management.md) | Construction pipeline (non-tied plan track) | Medium. This bundle covers the evolution loop only. |

## Refine (Touchpoint 1 — RESOLVE)

| EvoOntology term | TIED canonical term | Disposition |
| --- | --- | --- |
| Ontology Layer `ontology_vN` | None direct; REQ/ARCH/IMPL YAML truth | **Gap** |
| Candidate / Parent / Accept / Reject / Incomplete | Gate states, LEAP approve/reject | **Composable** (vocabulary only) |
| Trajectory | Harness trace observation | **Composable** |
| LLM Judge evaluator | Independent assess | **Tension** |
| Autonomous self-evolution | LEAP with sponsor approval | **Tension** — no auto-mint |
| Plugin SessionStart hook | Client install review | **Defer** |

**Consequence ladder**

| Decision | Class | Default |
| --- | --- | --- |
| Wave 1 stub + Wave 2 analysis + `.gitignore` allowlist | Reversible | Proceed |
| Methodology composition matrix row | Costly | **Defer** |
| Vocab RECORD for Parent/Candidate gate terms | Costly | **Defer** |
| Wave 3 REQ for frozen-budget evidence | Costly | **Defer** |

**Gate state:** no `tied_checklist_gate_validate` success is claimed. The outreach tracker is advisory and carries its own status.

## Plan (CITDP-lite)

**Change class:** doc-only outreach — two files under `docs/comparisons/` plus `.gitignore` allowlist. No project YAML, no vocab, no tests of the target.

**Implement**

1. `docs/comparisons/ruc-datalab-evoontology.md` — Wave 1 stub.
2. `docs/comparisons/ruc-datalab-evoontology-vs-tied-agent-management.md` — Wave 2, 14 sections.
3. `.gitignore` — two `!docs/comparisons/ruc-datalab-evoontology*.md` allowlist lines.
4. This working folder — plan, tracker, evidence receipt.

**Verify**

- `grep -c "Why this file has no article body" docs/comparisons/ruc-datalab-evoontology.md` → 1
- `grep -c "^## " docs/comparisons/ruc-datalab-evoontology-vs-tied-agent-management.md` → 14
- Relative links in both files resolve.
- `git check-ignore -v` names the `!` negation for both files.
- No REQ/ARCH/IMPL token minted in the new files.

**Not done in this pass:** commit, push, close-out, Wave 3 handoff execution.

## Wave 3 handoff

| Field | Value |
| --- | --- |
| **Change class** | doc-only |
| **REQ token** | none until sponsor scopes add-feature |
| **Proof** | doc review; no effectiveness claim |
| **Route** | doc → non-tied-plan (sponsor decides); any behavior change → add-feature → build-plan → close-out |
