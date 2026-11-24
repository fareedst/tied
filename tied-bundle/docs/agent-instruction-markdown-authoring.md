# Agent instruction Markdown authoring

**Program:** [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS](../../tied-project/requirements/REQ-TIED_MARKDOWN_PROCESS_SEMANTICS.yaml)  
**Documentation principles:** [documentation-principles.md](documentation-principles.md) (apply when writing any generated document).

**Design archive:** [markdown-build-system-integration-roadmap.md](../../docs/design/markdown-build-system-integration-roadmap.md)  
**Vocabulary:** [agent-instruction-markdown.md](../../tied-project/vocab/agent-instruction-markdown.md)

Human-facing agent instructions that bind operators to shell commands MUST use fenced **`instruction-contract`** blocks (YAML inside), not raw ` ```bash ` fences, when the content is emitted by a registered TIED **emitter** (checklist load, bootstrap renderers, etc.).

## instruction-contract.v1 (authority)

```yaml
schema: instruction-contract.v1
id: TASK-{stepSlug}-{n}
role: authority | draft | evidence
executor: human | agent
command: <single shell line or multiline via YAML block scalar>
success_criteria:
  - "<at least one observable outcome>"
repeatability: idempotent | once | unknown
```

Optional: `cwd`, `inputs`, `preconditions`, `failure_modes`, `supersedes`.

### Rules

| Rule | Detail |
| --- | --- |
| **Authority** | Prose outside a contract block is informative unless labeled `role: draft`. |
| **Shell tasks** | One contract per shell-like task; stable IDs `TASK-{slug}-n` over shell-like tasks in that step. |
| **No naked bash** | ` ```bash ` outside `instruction-contract` is a **fatal** diagnostic in emitter mode. |
| **Opt-in emit** | Checklist emission uses `--instruction-contract-v1` (default **off**). |

### Example

See [instruction-contract.v1.example.md](../../tied-project/working/REQ-TIED_MARKDOWN_PROCESS_SEMANTICS/evidence/instruction-contract.v1.example.md).

## Emitter registry and validation

Slice 1 implements:

- `@tied/markdown-process-semantics` — validator and emitter helpers
- `checklist-load-turns` — `formatMainStep` opt-in branch only (`formatSubProcedure` deferred)

Run validation in tests via `validateInstructionMarkdown({ mode: 'emitter' })`; post-emit fail-closed when the CLI flag is on.

## Slice 1 limitations

- Heuristic emit from checklist `tasks[]` only (no structured YAML source keys yet).
- Sub-procedures keep legacy bullets until a follow-up slice.
- MCP `tied_markdown_instruction_validate` deferred; use unit tests and package exports.