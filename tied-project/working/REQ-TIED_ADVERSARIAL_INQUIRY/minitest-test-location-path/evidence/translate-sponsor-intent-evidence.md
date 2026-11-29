# translate-sponsor-intent — minitest-test-location-path

**Date:** 2026-11-29

Sponsor reported `/debug` tool bug: test location printed as `tests/test-fetch-server.rb.rb` (doubled `.rb`).

**RESOLVE:**

- **Canonical term:** Mode B `test_path` → `testCaseId` on minitest adapter.
- **Intent:** Fix display/traceability location string only; no change to assertion extraction.
- **Ownership:** TIED store `mcp-server` (not client manifest).