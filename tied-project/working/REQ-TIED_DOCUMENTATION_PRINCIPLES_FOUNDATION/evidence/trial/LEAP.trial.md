# LEAP: Logic Elevation and Propagation

**Process token:** `[PROC-LEAP]`
**Canonical definition:** `tied-bundle/docs/processes.md` § LEAP. Its procedure governs when code or tests diverge from IMPL.

## Concepts

| Concept | Meaning |
|---|---|
| **Elevation** | Logic lives in IMPL pseudo-code (`essence_pseudocode` in implementation decision detail files). Source code implements that record. |
| **Propagation** | Changes move through the stack: REQ, ARCH, IMPL, tests, and code. The stack stays consistent. |
| **Validity** | Code is valid only when all tests pass, all requirements are met, and the TIED records match the implementation. |

For the vocabulary of IMPL pseudo-code blocks, see `implementation-decisions.md` § Mandatory essence_pseudocode.

## When LEAP applies

LEAP applies to any change to:

- the TIED records (REQ, ARCH, or IMPL indexes or detail files), or
- outputs that reference tokens (code, tests, or documents).

## Propagation directions

**Top-down (creation).** Add or update the REQ, then the ARCH, then the IMPL with full pseudo-code. Only then write tests or code.

1. Implement and test in this order: unit TDD, then composition tests for bindings, then E2E tests only where a UI-only behavior justifies them.
2. If a test forces a behavior change, apply bottom-up propagation so IMPL stays the logical record.

**Bottom-up (refinement).** Use this when code or tests written in unit TDD, composition, or E2E differ from the IMPL pseudo-code.

1. Elevate the new logic into IMPL: update `essence_pseudocode` and any IMPL detail fields.
2. If the change affects architecture or requirement scope, propagate to ARCH, then to REQ, in the same work item.
3. Keep tokens and traceability correct (`traceability.requirements`, `traceability.architecture`, `code_annotations`). Run `tied_validate_consistency` before calling the work complete.

## Working with records

- REQ, ARCH, and IMPL records live in YAML: indexes plus one detail file per token. Use the TIED MCP tools to read and write them. Do not edit the YAML by hand.
- For a complex task, collect the related REQ, ARCH, and IMPL records through MCP or file reads. Reason from the IMPL pseudo-code. Treat "update code to match IMPL" as a separate step.
- MCP workflow: `tied-bundle/docs/ai-agent-tied-mcp-usage.md`.

## Why IMPL pseudo-code

- Each IMPL has one detail file with the decision's logic, in a stable vocabulary (INPUT, OUTPUT, PRE, POST, EFFECTS, FAILURE_MODES, and so on). Agents can read one block instead of many source files.
- REQ and ARCH tokens state why the IMPL exists and which requirement it serves.
- When two IMPL blocks interact, comparing their pseudo-code shows overlapping steps, shared data, and ordering dependencies.
- The pseudo-code is the contract. Code and tests are checked against it. This reduces invented behavior.

## Summary

LEAP keeps one logical representation of each solution in IMPL, bounded by REQ and ARCH tokens. Code and tests implement and validate that record.
