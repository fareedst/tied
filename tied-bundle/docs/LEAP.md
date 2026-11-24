# LEAP: Logic Elevation And Propagation

**Responsibility:** Explain the LEAP loop and give the operator-facing steps for keeping the REQ/ARCH/IMPL stack consistent. **Reader:** engineers and agents. **Authority:** the canonical process definition is `processes.md` § LEAP (`[PROC-LEAP]`). This page does not override it.

---

## 1. What LEAP is

- **Logic Elevation**: Task logic lives in **IMPL pseudo-code** (`essence_pseudocode` in implementation decision detail files), not in source. Behaviour is written there first; source code implements that record.
- **Propagation**: Changes move through the stack. Top-down: REQ → ARCH → IMPL. Bottom-up (when TDD or E2E testing reveals divergence): IMPL → ARCH → REQ, in the same work item. Work can start at any layer. It is **complete** only when REQ, ARCH, IMPL, tests, and code are consistent and traceable by tokens.
- **Validity** (definition): code is valid when all tests pass and all requirements are met, and the R/A/I record matches the implementation.

---

## 2. Rationale: why IMPL pseudo-code helps agents

**Status: rationale, not measured.** The points below are the design argument for LEAP. They are not benchmark results.

- **Logic is scattered in source.** One feature touches many files, and behaviour, ordering, and side effects must be inferred across them.
- **One place per decision.** Each IMPL detail file holds the logical behaviour in language-agnostic steps (INPUT/OUTPUT/DATA/CONTROL, PRE/POST/EFFECTS, and FAILURE_MODES, DATA_TRANSITION, or TERMINATION where they apply). The vocabulary is defined in `implementation-decisions.md` § Mandatory essence_pseudocode.
- **Bounded by R/A/I.** REQ and ARCH tokens state why an IMPL exists and which requirement it satisfies.
- **Collision detection.** Comparing `essence_pseudocode` blocks reveals overlapping steps, shared data, and ordering dependencies.

**Expected agent benefit (assumption):** an agent that loads a few related IMPL records with their REQ and ARCH context needs less source reading to design a change. Verify this for a given project before relying on it.

---

## 3. LEAP in practice

### 3.1 When LEAP runs

LEAP applies whenever the TIED store (REQ/ARCH/IMPL indexes or detail files) changes, or whenever code, tests, or documents that reference tokens change. Keep the stack consistent, elevate logic into IMPL, and propagate changes up or down as needed.

### 3.2 Bottom-up (refinement from tests or code)

When code or tests written during unit TDD, composition testing, or E2E differ from the IMPL pseudo-code:

1. **Elevate** the new logic into IMPL (update `essence_pseudocode` and any IMPL detail fields).
2. If the change affects architecture or requirement scope, **propagate** to ARCH, then to REQ, in the same work item.
3. Keep tokens and traceability correct (`traceability.requirements`, `traceability.architecture`, `code_annotations`). Run `tied_validate_consistency` before considering the work complete.

### 3.3 Top-down (creation)

1. Add or update REQ, then ARCH, then IMPL with full pseudo-code **before** writing tests or code.
2. Implement and test in this order: unit TDD, then composition tests for bindings, then E2E only where a UI-only behaviour justifies it. If tests force a behaviour change, apply the bottom-up steps so IMPL stays the logical record.

### 3.4 YAML and MCP

- REQ, ARCH, and IMPL live in YAML: indexes plus one detail file per token. The TIED MCP exposes indexes and validated CRUD so agents do not edit YAML by hand.
- For a complex task: collect the related R/A/I records (MCP or index reads), reason from the necessary IMPL pseudo-code, and treat "update code to match IMPL" as a separate step. MCP workflow: [ai-agent-tied-mcp-usage.md](ai-agent-tied-mcp-usage.md).

---

LEAP keeps one logical record of the solution (IMPL), bounded by R/A/I tokens, with code and tests as the implementation and validation of that record.
