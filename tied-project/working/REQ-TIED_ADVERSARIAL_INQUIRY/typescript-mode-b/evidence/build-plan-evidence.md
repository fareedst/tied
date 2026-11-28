# build-plan — TypeScript/JavaScript Mode B

## Slices delivered

| Slice | Artifact |
| --- | --- |
| 0 | `detectJavascriptTestClassifier`; `resolveModeBManifestProfile` javascript branch; INVALID_INPUT message |
| 1 | `mcp-server/src/adversarial-inquiry/javascript-evidence-adapter.ts` + unit tests |
| 2 | `project-orchestrator.ts` dispatch; MCP `test_path` schema in `tools/index.ts` |
| 3 | `mcp-server/test/fixtures/adversarial-inquiry-javascript-mode-b/` |
| 4 | LEAP: `PARSE_JAVASCRIPT_TEST_EVIDENCE` + BUILD_PROJECT_INQUIRY_INPUT in `tied-bundle/` IMPL pseudo-code and YAML |
| 5 | Store smoke deferred — representative target documented in test-strategy (manual `tied_adversarial_inquiry_run`) |

## Verification

```bash
cd mcp-server && npm test && npx tsc -b
```

**Result:** `npm test` pass (2190+ tests); `npx tsc -b` clean.

## Regression notes

- Go/C# S2 invalid-path cases retargeted to `divide.ts` (`.spec.ts` is now a valid javascript test path).
- `run-mcp-tests.mjs` excludes `test/fixtures/**` so Vitest/Jest fixture sources are not executed as node:test files.

## Advisory gate (`pre_implementation`)

**Result:** `allowed: false` (expected at integrated depth before `sub-adversarial-inquiry-pass`).

**Diagnostics:** `activation_pairing_incomplete`, `integrated_depth_requires_pairing`, `sub_stub_pending`, `pending_required_step:sub-adversarial-inquiry-pass`, `pending_required_step:gate-pseudocode-validation`, `parent_child_inconsistent`.

Product behavior for scoped RED cases is GREEN.