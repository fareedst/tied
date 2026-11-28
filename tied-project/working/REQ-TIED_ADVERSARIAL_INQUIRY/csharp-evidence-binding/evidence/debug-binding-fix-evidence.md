# Debug evidence — statement tag binding fixes

**date:** 2026-11-28

## Root causes

1. **S-20 bleed:** `findMethodAnchorLine` kept the farthest `[Fact]`/`void` up the file, so helper asserts inherited the first test's tags.
2. **Wrong test-method detection:** `[Fact]` within 3 lines of unrelated `void` methods (e.g. `private static` helpers) counted as xUnit tests.
3. **`static` helpers skipped as anchors:** Method regex omitted `static`, so asserts in `AssertRejected` attributed to a later `public void` test.
4. **Tags above `[Fact]`:** Preamble scan started at `public void` and skipped `// S-nn` on the line above `[Fact]`.
5. **AssertRejected coverage:** Failure evidence only appeared inside the helper; added **call-site** observations tagged from the calling `[Fact]`.
6. **Out-of-block noise:** Brace counting broke on raw-string literals; class scope now ends at the next top-level `public class`.
7. **Order differs:** Tagged observations use `order` from `S-nn` id digit.

## Verification

`PayloadParserTests.cs` parse with `testCaseId: PayloadParserTests.cs`: **21** unique `S-01`..`S-21` statement ids; lines 388+ excluded.

Reload tied-yaml MCP after `npm run build` in `mcp-server/`.