# Witness index — fb-mx16xpys-g208y4

| Field | Value |
| --- | --- |
| Client receipt | `fb-mx16xpys-g208y4` |
| Store feedback | `fb-mx16ykdi-oog2pw` |
| Inbox | [fb-mx16ykdi-oog2pw.md](../../../client-feedback/inbox/clipboard-file-deployment/fb-mx16ykdi-oog2pw.md) |
| Client project | `clipboard-file-deployment` |
| Type | `feature_request` |

## Reported failure

- Same-phase re-runs overwrite `gate-result.json` and `obligation-report.json`.
- Shared `finding-ledger.jsonl` mixes runs.
- **REQ-CSHARP_DEPLOY_APP:** three phases re-run; artifacts lost (gitignored working).
- **REQ-LARGE_PAYLOAD_FETCH:** four Mode B runs per IMPL block; only last snapshots survive.

## Store confirmation

`resolveArtifactPaths` in `mcp-server/src/adversarial-inquiry/checklist-integration.ts` keys directory on `phase` only; `run_id` does not select output folder (refine 2026-11-29).