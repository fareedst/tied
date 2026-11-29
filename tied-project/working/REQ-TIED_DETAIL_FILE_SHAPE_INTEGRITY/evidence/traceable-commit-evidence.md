# Traceable commit — REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY

**date:** 2026-11-29

## Gates

- `run-close-out-gates.mjs --phase close_out --envelope-blocking`: **allowed: true**
- Gate receipt: `tied-bundle/working/REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY/gates/close_out-2026-11-29T05-44-38-294Z.json`
- Envelope: `tied-project/working/REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY/evidence/request-evidence-envelope.v1.json`

## Verification

- `mcp-server`: `npm test` — 2306 pass
- `tied_validate_consistency` — ok, shape_issues empty on store tree

## Upstream feedback capture

| Store ID | observation_id |
| --- | --- |
| fb-mx1dkpme-q5uehl | oo-mx1et01b-4fru2s |
| fb-mx1dkpz4-nle3mq | oo-mx1et0sl-3a8ala |
| fb-mx1dkqbm-dyoxa6 | oo-mx1et1n2-flcxx8 |
| fb-mx1dkqny-42esbh | oo-mx1et28s-wwytes |

**Commit:** `ce935b65`

`countermeasure_ref` in feedback.yaml is `REQ-TIED_DETAIL_FILE_SHAPE_INTEGRITY`; optional append `@ce935b65` on follow-up outcome patch.

## Excluded unrelated drift

Adversarial-inquiry / PowerShell Mode B work-in-progress files remain unstaged (separate REQ slices per CHANGELOG Unreleased).