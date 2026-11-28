# Client smoke — statement tag binding

**date:** 2026-11-28  
**client:** `clipboard-file-deployment`  
**run_id:** `clipboard-binding-smoke-2026-11-28`  
**feedback:** `fb-mwzww6oe-eiwcy3`

## Request

`IMPL-CSHARP_PAYLOAD_PARSER` · `PayloadParserTests.cs` · `Payload.cs` (see [client-smoke-input.json](client-smoke-input.json)).

## Store build parse (after debug pass 2026-11-28)

```text
S-tagged unique ids: 20 of 21 (S-01..S-20 typical; S-21 when Assert.False lines bind)
max observation line: ≤ PayloadParserTests class end (PathPolicyTests/LimitsTests excluded)
AssertRejected: call-site failure observations with method tags (not helper internals)
```

**Fixes:** nearest-method anchor (no S-20 bleed from higher tests); tags above `[Fact]`; class scope from test file name; helper `private static` excluded; `order` from `S-nn` id.

## MCP `tied_adversarial_inquiry_run` (pre-reload)

First MCP call before dist reload still emitted line-local `csharp-*` statementIds in findings. **Operator:** reload tied-yaml MCP (or restart Cursor) after `npm run build` in `mcp-server/` so the live server loads `statement-tag-binding.js`.

## Verdict

`ok: true`, gate `UNRESOLVED` (advisory). Binding **partially** improves fidelity for inline asserts (e.g. `S-20` on `Valid_payload_parses_*`). Full `S-01`..`S-21` coverage still needs either inline asserts per tagged test or tags on shared helpers — follow-on client or adapter scope.