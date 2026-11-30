# client-smoke — mode-b-fidelity-spec-join (pass 2)

**Client:** `/Users/fareed/Documents/persante/repos/clipboard-file-deployment`  
**Store build:** `mcp-server` `npm run build` from stdd @ working tree (pre-commit)  
**CLI:** `TIED_BASE_PATH=$CLIENT/tied-project` + `.cursor/skills/tied-yaml/scripts/tied-cli.sh tied_adversarial_inquiry_run`  
**Date:** 2026-11-29

## MCP identity (CLI session)

| Field | Value |
| --- | --- |
| `server.version` | `1.0.2` |
| `compatibility.tool_contract_version` | `1.0.2` |
| `extensions["tied.adversarial-inquiry"].tool_revision` | `1.0.3-clipboard-mode-b-hardening` |
| `build_commit` | `7c373eb9` (live MCP may differ from uncommitted parser diff until rebuild/restart) |

Parser pass 2 code was exercised via **tied-cli** (stdio MCP from rebuilt `dist/` on this session).

---

## Run 1 — pointer validation (ring P1 witness)

**Countermeasure:** tagged sidecar mode (`specification-from-pseudocode.ts` pass 2)

| Field | Value |
| --- | --- |
| `request_token` | `REQ-LARGE_PAYLOAD_FETCH` |
| `impl_token` | `IMPL-FETCH_POINTER_VALIDATION` |
| `block_scope` | `ValidatePointer` |
| `test_path` | `tests/fetch/test-fetch-pointer-validation.ps1` |
| `production_path` | `Install-ClipboardFiles.ps1` |
| `run_id` | `REQ-LARGE_PAYLOAD_FETCH-verification-pointer-validation-2026-11-29-spec-join-pass2` |
| Artifacts | `tied-bundle/working/REQ-LARGE_PAYLOAD_FETCH/adversarial-inquiry/phase-verification/run-REQ-LARGE_PAYLOAD_FETCH-verification-pointer-validation-2026-11-29-spec-join-pass2/` |

| Metric | r3 (pre-fix) | pass 2 smoke |
| --- | --- | --- |
| Verdict | `RELIABLE_INCOMPLETE` | **`PASS`** |
| Completeness `statement-1`..`statement-6` | **6** | **0** |
| Gate status | `warn` | `passed` |

**Interpretation:** Double-obligation symptom from fb-mx2h1asq-p4d5kx cleared for pointer validation; tagged `S-01..S-12` coverage unchanged (no new completeness on `S-nn`).

---

## Run 2 — C# parser (plan default smoke)

| Field | Value |
| --- | --- |
| `request_token` | `REQ-CSHARP_DEPLOY_APP` |
| `impl_token` | `IMPL-CSHARP_PAYLOAD_PARSER` |
| `block_scope` | `ParsePayload` |
| `test_path` | `csharp/tests/ClipboardInstall.Tests/PayloadParserTests.cs` |
| `production_path` | `csharp/src/ClipboardInstall.Core/Payload.cs` |
| `run_id` | `REQ-CSHARP_DEPLOY_APP-verification-parser-spec-join-pass2` |
| Artifacts | `tied-bundle/working/REQ-CSHARP_DEPLOY_APP/adversarial-inquiry/phase-verification/run-REQ-CSHARP_DEPLOY_APP-verification-parser-spec-join-pass2/` |

| Metric | Value |
| --- | --- |
| Verdict | **`PASS`** (advisory) |
| Completeness `statement-*` | **0** |
| Informational `tag_bound_semantic` | **19** (expected; unchanged from prior acceptance) |

Structured `adversarial_inquiry.specification` on IMPL still takes precedence; this run confirms no regression on the C# path.

---

## Repro commands

```bash
export CLIENT=/Users/fareed/Documents/persante/repos/clipboard-file-deployment
export CLI=/Users/fareed/Documents/dev/chatgpt/stdd/.cursor/skills/tied-yaml/scripts/tied-cli.sh
export TIED_BASE_PATH="$CLIENT/tied-project"
cd /Users/fareed/Documents/dev/chatgpt/stdd/mcp-server && npm run build

# Pointer (P1 witness)
$CLI tied_adversarial_inquiry_run @/tmp/modeb-pointer-pass2.json

# Parser regression
$CLI tied_adversarial_inquiry_run @/tmp/modeb-parser-pass2.json
```

JSON payloads used in this session: `/tmp/modeb-pointer-pass2.json`, `/tmp/modeb-parser-pass2.json` (absolute `project_root` paths as required by Mode B).

---

## IDE MCP re-run (2026-11-29)

**Probe:** `tied_linked_mcp_capability_probe` → `stale: false`, `dist_fingerprint` boot = disk (`156f7b4b…`).  
**Server:** `instance_id` `2dda41665802`, uptime fresh (~70s at run time).

| Run | `run_id` | Verdict | `statement-*` completeness | Notes |
| --- | --- | --- | --- | --- |
| Pointer | `…-pointer-validation-2026-11-29-ide-mcp` | **PASS** | 0 | **0 findings** in obligation report |
| Parser | `…-parser-ide-mcp` | **PASS** | 0 | 19 informational `tag_bound_semantic` |

Activation receipts: all four artifacts `valid: true` per run under client `tied-bundle/working/…`.

---

## LEAP

Witness satisfied for ring P1 countermeasure. **`mark_applied`** on `lp-2026-11-29T23-41-50-394Z-fc5ab09f8814` remains for sponsor after **store traceable commit** (not applied in this smoke-only step).