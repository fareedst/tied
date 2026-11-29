# Test strategy — Clipboard client Mode B hardening

**Traceability:** amend [REQ-TIED_ADVERSARIAL_INQUIRY](../../../requirements/REQ-TIED_ADVERSARIAL_INQUIRY.yaml)  
**CITDP:** [CITDP-Clipboard-Client-Mode-B-Hardening.yaml](CITDP-Clipboard-Client-Mode-B-Hardening.yaml)  
**Pseudo-code:** [pseudo-code-draft.md](pseudo-code-draft.md)

## Module boundaries

| Module | Path | Waves |
| --- | --- | --- |
| Structured errors | `structured-errors.ts` (new) | AB |
| Ledger kinds | `ledger-line-kinds.ts` (new) | AB |
| Ledger append | `checklist-integration.ts` | AB (wire shared kinds) |
| Ledger replay | `ledger-replay.ts` | AB |
| C# preflight | `csharp-evidence-adapter.ts` | AB |
| Orchestrator hook | `project-orchestrator.ts` / csharp path | AB |
| Tag binding | `statement-tag-binding.ts` | CD |
| Tag validator | `statement-tag-validator.ts` (new) | CD |
| Fidelity core | `core.ts` | CD |
| Rejection suppress | `csharp-evidence-adapter.ts` | CD |
| Disposition | `finding-disposition.ts` | E |
| Gate validator | `checklist-validator.ts` | E |

## Build wave AB (P0)

**Order:** LEAP wave AB tokens → RED → GREEN → `tsc -b`.

### RED — structured errors (T-ERR-*)

| ID | Setup | Expected |
| --- | --- | --- |
| **T-ERR-01** | Trigger unknown ledger kind through replay helper | `code: unknown_ledger_line_kind` + `kind` field; not bare TypeError |
| **T-ERR-02** | Orchestrator mock adapter throw | MCP result `ok: false` with `diagnostics[0].line` when available |

### RED — ledger kinds (T-LEDGER-*)

| ID | Setup | Expected |
| --- | --- | --- |
| **T-LEDGER-01** | `KNOWN_LEDGER_LINE_KINDS` includes finding, duplicate_link, disposition | Const export test |
| **T-LEDGER-02** | Replay text with `kind: future_kind` | Throws structured unknown kind |
| **T-LEDGER-03** | Same bytes through append ingest path | Same error code as replay |
| **T-LEDGER-04** | Extend T-APPEND-D3: disposition + second run | Still passes (regression) |
| **T-LEDGER-05** | Malformed JSON line | `malformed_ledger_line` with line index (no silent skip) |

### RED — C# preflight (T-PRE-*)

| ID | Setup | Expected |
| --- | --- | --- |
| **T-PRE-01** | Source with `Assert.DoesNotContain` | Listed unsupported at correct 1-based line before observations built |
| **T-PRE-02** | Source with only supported asserts | Empty unsupported list |
| **T-PRE-03** | Orchestrator composition with unsupported | Inquiry aborts; no partial findings array |
| **T-PRE-04** | `Assert.Single` on line 42 | Line 42 in diagnostic (regression for bisection pain) |

## Build wave CD (P1)

### RED — trailing binding (T-BIND-*)

| ID | Setup | Expected |
| --- | --- | --- |
| **T-BIND-01** | Preamble `// S-06` only; assertion untagged | Line-local id binding; diagnostic `tag_binding_deprecated_preamble` |
| **T-BIND-02** | Trailing `Assert.Equal(...); // S-06` | `statementId S-06` on observation |
| **T-BIND-03** | Tag on line outside test method anchor | `tag_binding_anchor_mismatch` |

### RED — non_behavioral (T-META-*)

| ID | Setup | Expected |
| --- | --- | --- |
| **T-META-01** | Observation with `evidenceClass: non_behavioral` | No completeness finding for that statementId |
| **T-META-02** | Tagged behavioral obs unchanged | Completeness still applies |

### RED — rejection suppress (T-REJ-*)

| ID | Setup | Expected |
| --- | --- | --- |
| **T-REJ-01** | Throws + `ex.Message` assert same `S-nn` (R1 baseline) | Single failure obs; no behavior obs |
| **T-REJ-02** | Throws + `Assert.True(ex.Message…)` same `S-nn` | Zero observations that would yield informational kind at core |
| **T-REJ-03** | Fixture csharp-mode-b rejection file | Composition: no `tag_bound_semantic` informational for chain |

## Build wave E (P2)

| ID | Setup | Expected |
| --- | --- | --- |
| **T-DISP-E01** | Disposition with `accepted_risk_expires_at` in future | `validateFindingDisposition` ok |
| **T-DISP-E02** | Expired accepted + no new disposition | Advisory `accepted_risk_expired` |
| **T-DISP-E03** | Non-bulk accept without `sponsor_ref` | Tool rejects `SPONSOR_REF_REQUIRED` |
| **T-DISP-E04** | Bulk still works; optional gate snapshot id on lines | Backward compatible |

## Client verification (manual / smoke)

Document in `evidence/client-smoke-evidence.md` after wave CD:

- Client migrates preamble tags → trailing on assertion lines
- `tied_adversarial_inquiry_run` ParsePayload path
- After wave E: disposition tool with per-finding metadata

## Out of scope RED

- Browser/E2E
- NUnit/MSTest preflight parity tests (document only)