# Agent instruction Markdown (canonical)

**Scope:** Machine-checkable Markdown for human-shell and agent-boundary tasks in TIED emitters (checklist turns, bootstrap renderers). Distinct from free-form docs and from checklist YAML source.

**Traceability:** [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS](../requirements/REQ-TIED_MARKDOWN_PROCESS_SEMANTICS.yaml) · [ARCH-TIED_MARKDOWN_PROCESS_LAYERS](../architecture-decisions/ARCH-TIED_MARKDOWN_PROCESS_LAYERS.yaml) · [agentstream.md](agentstream.md)

**See also:** [`routing.md`](routing.md) (row **4c**) · [`domain-references.md`](domain-references.md) · [`agentstream.md`](agentstream.md) · [agent-instruction-markdown-authoring.md](../../tied-bundle/docs/agent-instruction-markdown-authoring.md) · [markdown-build-system-integration-roadmap.md](../../docs/design/markdown-build-system-integration-roadmap.md) · [checklist-emit-mapping.md](../working/REQ-TIED_MARKDOWN_PROCESS_SEMANTICS/evidence/checklist-emit-mapping.md)

---

## Preferred terms

| Preferred | Avoid | Notes |
| --- | --- | --- |
| **instruction-contract** | command table, bash fence | Fenced block with `schema: instruction-contract.v1` |
| **instruction-contract.v1** | contract v1, shell table | Pinned schema version on emit and validate |
| **content role** | binding banner | `Content role: authority` on v1 checklist turns |
| **emitter mode** | strict validate | Validator treats naked bash as **fatal** |
| **corpus mode** | scan mode | Naked bash is **warning** (slice 6+ corpus scan) |
| **`--instruction-contract-v1`** | contract flag | CLI opt-in; default off |
| **TASK-{slug}-n** | task id, step id | Stable shell-task IDs in a main step |
| **shell-like task** | executable bullet | Heuristic over checklist `tasks[]` lines |
| **post-emit validate** | D-EMIT-VALIDATE | Fail-closed before turns return when flag on |

## Boundaries

- Package implementation: `mcp-server/packages/markdown-process-semantics` (`@tied/markdown-process-semantics`).
- Slice 1: `formatMainStep` only; sub-procedures stay legacy until a follow-up slice.

## Alphabetical index

| Term | Section |
| --- | --- |
| content role | Preferred terms |
| corpus mode | Preferred terms |
| emitter mode | Preferred terms |
| instruction-contract | Preferred terms |
| instruction-contract.v1 | Preferred terms |
| post-emit validate | Preferred terms |
| shell-like task | Preferred terms |
| TASK-{slug}-n | Preferred terms |
| --instruction-contract-v1 | Preferred terms |