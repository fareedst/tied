# gate-pseudocode-validation — mode-b-fidelity-spec-join

**Token:** `IMPL-TIED_ADVERSARIAL_INQUIRY`  
**Tool:** `pseudocode_validate` (`gate_mode: true`, `require_contracts: true`)

## Outcome

- **`ok: false`** — four pre-existing `HOST_SYNTAX_LEAK` diagnostics (lines 193, 199, 206, 346) unrelated to pass 2.
- **New block present:** `PARSE_SPECIFICATION_FROM_PSEUDOCODE` (line 126) with contract fields and token refs in coverage.

## Slice boundary

Pass 2 added only `PARSE_SPECIFICATION_FROM_PSEUDOCODE`; no edit to leaky host-syntax lines. Sponsor may waive global pseudo-code gate for scoped close-out or run host-syntax sweep separately.