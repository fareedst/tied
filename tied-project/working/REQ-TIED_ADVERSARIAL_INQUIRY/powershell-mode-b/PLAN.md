---
name: PowerShell Mode B adversarial inquiry
overview: "Amend [REQ-TIED_ADVERSARIAL_INQUIRY] so Mode B accepts .ps1 test paths with a PowerShell evidence adapter (Pester + clipboard harness); unblock fb-mx18czds-5rcq0q."
linked_cursor_plan: /Users/fareed/.cursor/plans/powershell_mode_b_adapter_f23449a0.plan.md
source_plan_id: powershell_mode_b_adapter_f23449a0
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/powershell-mode-b
refine: "refine-plan pass 2"
plan_phase: post-build
depth_tier: integrated
gate_policy: advisory
---

# PLAN — PowerShell Mode B adversarial inquiry (amendment)

**Primary REQ:** `[REQ-TIED_ADVERSARIAL_INQUIRY]` (amend-only — no new REQ token)  
**Upstream feedback:** `fb-mx18czds-5rcq0q` (store) · client receipt `fb-mx18czdl-emetjv` · [`tied-project/client-feedback/inbox/clipboard-file-deployment/fb-mx18czds-5rcq0q.md`](../../../client-feedback/inbox/clipboard-file-deployment/fb-mx18czds-5rcq0q.md) (ingested; notification `not_configured`)  
**Client unblock:** `REQ-LARGE_PAYLOAD_FETCH` · `IMPL-FETCH_BOUNDED_DOWNLOAD`, `IMPL-FETCH_POINTER_VALIDATION`, `IMPL-FETCH_INLINE_GATE`  
**Depth:** `integrated` · **gate_policy:** `advisory`  
**Build authority:** none until `@build-plan`

Canonical Cursor plan: [powershell_mode_b_adapter_f23449a0.plan.md](/Users/fareed/.cursor/plans/powershell_mode_b_adapter_f23449a0.plan.md)

**Jev plan-skills adjunct:** skipped (MCP adapter slice).  
**Plan process tools adjunct:** skipped.

---

## Refine pass 2 (Touchpoint 1 — RESOLVE)

### Sponsor decisions (recorded)

| Decision | Choice | Ladder |
| --- | --- | --- |
| TIED tracking | Amend existing REQ/ARCH/IMPL only | **Costly** — LEAP edits methodology `tied-bundle/` |
| Delivery | Native `.ps1` adapter (not docs-only; Ruby wrapper rejected as misleading) | Reversible |
| v1 assertion surface | Pester subset **plus** clipboard **`Test-Refusal`** / **`Write-CaseResult`** call sites | **Costly** — bespoke harness regex surface |
| Manifest classifier | Single `powershell` in `testClassifiers`; sub-flavor in `provenance` | Reversible |
| Parser strategy | Line/regex static read (no `pwsh` execution in MCP) | Reversible |
| Tag binding | `# S-nn` on harness **call lines** (same rules as C# `// S-nn`) | Reversible |
| Client spec gap | Store adapter only in v1; client LEAP for `adversarial_inquiry.specification` per IMPL before integrated close-out | **Costly** (client) |

### Canonical vocabulary (RECORD)

| Preferred term | Meaning |
| --- | --- |
| **PowerShell Mode B adapter** | `PARSE_POWERSHELL_TEST_EVIDENCE`: `.ps1` `test_path`, `languages: ["powershell"]`, classifier `powershell` |
| **powershell provenance** | `powershell-pester` \| `powershell-harness` (no Pester imports detected) |
| **Harness call site** | Top-level line invoking `Test-Refusal` or `Write-CaseResult` — sole observation source for clipboard client v1 |
| **Helper body suppression** | Lines inside `function Test-Refusal` / `Invoke-Installer` emit no observations unless tagged (mirror C# helper policy) |

See [`tied-project/vocab/fidelity-research.md`](../../../vocab/fidelity-research.md) (PowerShell Mode B row).

### Harness observation contract (refined)

| Construct | Source line | `kind` | `polarity` | Notes |
| --- | --- | --- | --- | --- |
| `Test-Refusal` call | Caller line (e.g. F01–F12) | `failure` | `reject` | One observation per call; `value` = trimmed call text; `construct` = `Test-Refusal` |
| `Write-CaseResult` + exit want `0` | Caller line (e.g. N01) | `behavior` | `neutral` | Kind when boolean expects success exit |
| `Write-CaseResult` + exit want `1` or `2` | Caller line (N02, N03) | `failure` | `reject` | Parse `($r.Exit -eq N)` inside the boolean passed as 4th arg |
| Pester `Should -Throw` | `It` block line | `failure` | `reject` | Standard Pester subset |
| Pester `Should -Be*` / `-Match` / `-BeNullOrEmpty` | `It` block line | `behavior` | `neutral` | Bounded matcher list in test-strategy |

**Explicit:** Do **not** emit observations from `Test-Refusal` function body (`$ok = ($r.Exit -eq $WantExit) -and ...`) — only the **tagged call site** binds to IMPL statements.

### Client test → IMPL block map (witness file)

Repository-relative: `tests/test-fetch-installer.ps1` · production: `Install-ClipboardFiles.ps1`.

| Cases | Mode B `impl_token` | `block_scope` | Inquiry focus |
| --- | --- | --- | --- |
| F01–F04 | `IMPL-FETCH_INLINE_GATE` | `FetchApprovalGate` | AllowFetch, bypass `-Yes`, cert pin gate |
| F05–F12 | `IMPL-FETCH_POINTER_VALIDATION` | `ValidatePointer` | Schema, keys, https, expiry, host_hint |
| N01–N03 | `IMPL-FETCH_BOUNDED_DOWNLOAD` | `DownloadPinned` | TLS pin, bounded download, exit codes (N03 also exercises inline NO_CONSOLE — tag on N03 line only) |

Four Mode B runs share one `test_path`; distinct `block_scope` and `impl_token` per row.

### Problem (current)

- [`resolveModeBManifestProfile`](../../../../mcp-server/src/adversarial-inquiry/project-scope-loader.ts) returns `INVALID_INPUT` for `.ps1`.
- [`parseProjectTestEvidence`](../../../../mcp-server/src/adversarial-inquiry/project-orchestrator.ts) has no `powershell` branch.
- [`StatementTagLanguage`](../../../../mcp-server/src/adversarial-inquiry/statement-tag-binding.ts) omits `powershell` (blocks `# S-nn` join).

### Desired (summary)

| Slice | Deliverable |
| --- | --- |
| 0 | `.ps1` profile + `INVALID_INPUT` message + scope-loader tests |
| 1 | `powershell-evidence-adapter.ts` + unit tests (Pester + harness excerpts) |
| 2 | `statement-tag-binding` language `powershell` + anchor rules for harness/Pester |
| 3 | Orchestrator dispatch + `powershell-project-orchestrator.test.ts` |
| 4 | Fixture `mcp-server/test/fixtures/adversarial-inquiry-powershell-mode-b/` |
| 5 | LEAP: `tied-bundle/` REQ/ARCH/IMPL + adoption/checklist docs |
| 6 | Client: IMPL specs + `# S-nn` tags + four Mode B smoke runs |

Detail: [test-strategy.md](test-strategy.md) · CITDP: [CITDP-PowerShell-Mode-B.yaml](CITDP-PowerShell-Mode-B.yaml)

### Dependencies

- Store tag-bound / Option C behavior from [clipboard-client-mode-b-hardening](../clipboard-client-mode-b-hardening/) (client close-out pattern).
- Client [per-run output folders](../../../client-feedback/inbox/clipboard-file-deployment/fb-mx16ykdi-oog2pw.md) feedback is orthogonal; use unique `run_id` per IMPL run regardless.

### Non-goals (v1)

- Executing tests on Windows inside MCP
- Auto-mapping F01..F12 labels to `S-nn` without client tags
- `.psm1` / Pester 5+ advanced matchers (`Should -Invoke`, mocks)
- Splitting one `Test-Refusal` into three atomic observations (exit / message / writes) — single tagged call-site row unless sponsor reopens

---

## Handoff

**Do next:** `@build-plan` linked to this PLAN (`plan_phase: pre-implementation`).