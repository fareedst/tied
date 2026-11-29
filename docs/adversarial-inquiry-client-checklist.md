# Adversarial inquiry — client checklist (linked store)

**Audience:** TIED **client** repositories that invoke the **methodology store** MCP for Mode B inquiry.

**Authority:** Behavior, proof boundaries, and activation depth are defined in [adversarial-inquiry-adoption.md](adversarial-inquiry-adoption.md). This checklist is the **distributable operator procedure**; when the two differ, the adoption guide wins.

**Tokens:** `[REQ-TIED_ADVERSARIAL_INQUIRY]`, `[REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION]`

---

## What runs where

| Layer | Location |
| --- | --- |
| MCP tools, language adapters, fidelity core | **Store** `mcp-server/dist` (rebuild after store updates) |
| REQ/ARCH/IMPL YAML, tests, production source | **Client** repo |
| Phase artifacts (`working/{REQ}/adversarial-inquiry/`) | **Client** repo (`repository_root` on the tool call) |

Clients **configure and invoke**; they do **not** ship inquiry parsers in `tied-bundle/`.

---

## A. One-time linked MCP setup

- [ ] Run `tied-install.sh` (or refresh) so the client has `tied-project/` and MCP config pointing at the store (`TIED_STORE_ROOT`, `TIED_CLIENT_PROJECT_PATH` / `TIED_BASE_PATH` → client `tied-project/`).
- [ ] After any store pull that touches `mcp-server/`: `cd $TIED_STORE_ROOT/mcp-server && npm run build`.
- [ ] **Restart** the IDE MCP server (long-lived processes keep old `dist` until restart).
- [ ] Call `tied_linked_mcp_capability_probe` or `server_info`. Confirm:
  - `extensions["tied.adversarial-inquiry"].mode_b_test_classifiers` lists your language (`csharp`, `go-test`, `minitest`, `javascript`).
  - `stale: false` (if `STALE_LINKED_MCP`, repeat build + restart).
- [ ] Optional: `tied-cli.sh` from `.cursor/skills/tied-yaml/` with the same env vars when IDE MCP is absent.

---

## B. Per implementation block (before first Mode B run)

- [ ] **REQ** and **IMPL** tokens exist in client `tied-project/` indexes and detail files.
- [ ] IMPL detail includes `adversarial_inquiry.specification` — **recommended:** explicit array with ids `S-01`…`S-nn`, `kind`, `value`, optional `outcome` (`reject` | `accept` | `any`).
- [ ] If using pseudo-code only: each satisfaction line that maps to a test includes `S-nn` in the sidecar (or accept line-local adapter ids — see language notes).
- [ ] Tests that witness spec statements carry **`// S-nn`** (C#), **`# S-nn`** (Go/Ruby), or tag rules in adoption for JavaScript.
- [ ] Choose **repository-relative** paths (no absolute paths in tool input):
  - `test_path` — see §C.
  - `production_path` — unit under test (locus for direction B).
- [ ] Decide **production evidence:**
  - **Test-only smoke:** omit `production_evidence` / `production_evidence_path` → `evidence_locus_profile: test_only` (direction B completeness skipped).
  - **Full A+B:** supply structured observations whose `statementId` and `value` align with the spec (JSON file or inline array).
- [ ] Default **`policy: advisory`** for pilots; record `run_id` and `phase` when the checklist requires activation pairing.

---

## C. Supported languages — `test_path` rules

| Language | `test_path` must match | Manifest classifier | Statement tags |
| --- | --- | --- | --- |
| **C#** | Path ends with `.cs` (xUnit / NUnit / MSTest in file) | `csharp` | `// S-nn` on assertion or method |
| **Go** | `*_test.go` | `go-test` | `# S-nn` |
| **Ruby** | `*.rb` (Minitest) | `minitest` | `# S-nn` |
| **JavaScript / TypeScript** | `.test.ts`, `.spec.ts`, `.test.js`, `.spec.js`, or `__tests__/*` | `javascript` | Per [adoption § JS](adversarial-inquiry-adoption.md) |
| **PowerShell** | Path ends with `.ps1` | `powershell` | `# S-nn` on assertion or harness call line (`Test-Refusal`, `Write-CaseResult`, Pester `Should`) |

Anything else returns **`INVALID_INPUT`** from the store (not a client bug).

**C# notes:** `AssertRejected` and `Assert.Throws` chains are store-handled; untagged helpers may emit `helper_assertion_unbound`. Tag-bound fidelity uses **statement id + kind**; kind-label mismatches may be **informational** under store Option C — see adoption § tag-bound.

---

## D. Run Mode B (`tied_adversarial_inquiry_run`)

Minimum JSON shape (paths and tokens are examples — use your repo):

```json
{
  "mode": "project",
  "project_root": "/absolute/path/to/client-repo",
  "tied_base_path": "/absolute/path/to/client-repo/tied-project",
  "repository_root": "/absolute/path/to/client-repo",
  "request_token": "REQ-YOUR-FEATURE",
  "impl_token": "IMPL-YOUR-BLOCK",
  "test_path": "path/relative/to/repo/YourTests.cs",
  "production_path": "path/relative/to/repo/YourModule.cs",
  "block_scope": ["YourProcedureName"],
  "policy": "advisory",
  "phase": "verification",
  "run_id": "your-run-id-001"
}
```

- [ ] `mode` is **`project`** (do not mix with Mode A `graph` / `fidelity` fields).
- [ ] `project_root` is the **client** repo root that contains sources and `tied-project/`.
- [ ] `tied_base_path` is client **`tied-project/`** when layout is not `project_root/tied`.
- [ ] `request_token` selects `working/{REQ}/adversarial-inquiry/` for artifacts.
- [ ] Re-run after store adapter changes (§A).

**CLI (same args):** `.cursor/skills/tied-yaml/scripts/tied-cli.sh tied_adversarial_inquiry_run '<json>'` with `TIED_BASE_PATH` set to client `tied-project/`.

---

## E. Read the result

- [ ] Tool returns `ok: true` for dispatch success (scope load + adapter + core).
- [ ] **`verdict`:** `PASS` | `UNRELIABLE` | `RELIABLE_INCOMPLETE` | `UNRESOLVED` — see adoption § proof boundaries.
- [ ] **`informational`** findings may list without driving `UNRELIABLE` (tag-bound kind labels).
- [ ] Adapter diagnostics (`unsupported_adapter`, `helper_assertion_unbound`) explain partial parsing — not automatic waiver.
- [ ] **Do not confuse** inquiry **verdict** with **checklist gate** `allowed`: after PASS, run **`tied_adversarial_inquiry_finding_disposition_apply`** (per-id `dispositions` or `bulk.informational_observed` when gate snapshot is PASS), then apply `activation_patch.artifact_hashes` or re-collect activation.

---

## E2. Typed step evidence (integrated+ depth, advisory v1)

When `depth_tier` is `integrated` or `strict_candidate`, the checklist gate emits **advisory** `missing_typed_evidence:{slug}:{kind}` diagnostics (blocking under strict gate policy) for these slugs:

| Slug | Required evidence kind |
| --- | --- |
| `unit-test-red` / `composition-integration` | `command_evidence` (or `no_mutation_rationale` on the record) |
| `independent-oracle` | `derivation_record` with `sidecar_not_read`, disjoint `deriving_session_id`, `req_ids`, `arch_ids`, `derived_cases` |
| `negative-control` | `negative_control_record` |
| `sync-tied-stack` / `traceable-commit` | `reviewer_disposition` per gated finding |

`file_path` alone does not satisfy contracted slugs. Bulk `informational_observed` disposition rejects ledgers with observed **non-informational** findings (`BULK_NON_INFORMATIONAL_OBSERVED`).

Witness: store feedback `fb-mx15i32b-ysqknd`; working plan `tied-project/working/REQ-TIED_ADVERSARIAL_INQUIRY/adversarial-step-typed-evidence/`.

## F. Integrated activation (optional)

Only when the sponsor sets **`depth_tier: integrated`** on the change:

- [ ] Run inquiry for each required **`phase`** (`pre_implementation`, `verification`, `close_out`) with distinct `run_id`.
- [ ] Four artifacts under `working/{REQ}/adversarial-inquiry/phase-{phase}/` or `phase-{phase}/run-{run_id}/` when re-running the same phase (unique `run_id` per iteration).
- [ ] `tied_checklist_activation_collect` then `tied_checklist_gate_validate` with matching tracker/CITDP.
- [ ] Follow [adversarial-inquiry-adoption.md § Activation](adversarial-inquiry-adoption.md) — do not claim integrated activation from a single smoke run alone.

---

## G. Troubleshooting (symptom → first check)

| Symptom | First check |
| --- | --- |
| `INVALID_INPUT` on `test_path` | §C suffix / classifier |
| `MISSING_RECORD` / wrong IMPL | Indexes and `impl_token` in client `tied-project/` |
| Completeness for all `statement-N`, reliability for all `S-nn` | Spec ids not joined — add structured `specification` or `S-nn` in pseudo-code |
| `csharp-xunit` in evidence but “old” behavior | §A stale MCP / fingerprint |
| Verdict `PASS` but verification gate blocked | Run disposition apply; stale MCP if tool missing — §A rebuild |
| Many `tag_bound_semantic` reliability rows | Store version / tag-bound rules — refresh dist; confirm `outcome` on spec if using polarity rules |

---

## H. Store fixtures (copy patterns)

| Language | Fixture root (in store repo) |
| --- | --- |
| C# | `mcp-server/test/fixtures/adversarial-inquiry-csharp-mode-b/` |
| Go | `mcp-server/test/fixtures/adversarial-inquiry-go-mode-b/` |
| Ruby | `mcp-server/test/fixtures/adversarial-inquiry-mode-b/` |
| JavaScript | `mcp-server/test/fixtures/adversarial-inquiry-javascript-mode-b/` |

---

## Document history

| Date | Note |
| --- | --- |
| 2026-11-28 | Initial generic client checklist for linked store Mode B (C#, Go, Ruby, JS/TS). |
| 2026-11-29 | PowerShell `.ps1` row (Pester + harness `# S-nn`). |
| 2026-11-29 | §E2 typed step evidence + bulk informational-only disposition (build-plan adversarial-step-typed-evidence). |