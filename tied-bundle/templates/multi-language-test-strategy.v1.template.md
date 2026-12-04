# Test strategy — {REQ-TOKEN} (multi-language)

**depth_tier:** {minimal|integrated} · **gate_policy:** advisory

## Active implementation spines

| Language | ARCH (layout) | IMPL | Harness command | Mode B test_path | metric / witness id |
| --- | --- | --- | --- | --- | --- |
| Ruby | | | `ruby -Ilib test/...` | | Ruby `test_*` suffix |
| Go | | | `go test ./...` | | `// metric:` suffix |
| TypeScript | | | `(cd ts && npm test)` | | `// metric:` suffix |

## Combined harness (optional)

Document a fail-fast script (for example `scripts/verify-spines.sh`) that runs each row’s harness in order without mixing test binaries.

## Parity classes

| Class | REQ criteria ids | Notes |
| --- | --- | --- |
| A (mandatory) | | All spines must witness |
| B (optional) | | Per-language only |
| C (fixtures) | | Paths: `test/fixtures/` or `testdata/` |

## RED / GREEN (per spine)

Document failing tests **per language** before implementation; no cross-language single binary.