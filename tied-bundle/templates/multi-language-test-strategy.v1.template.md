# Test strategy — {REQ-TOKEN} (multi-language)

**depth_tier:** {minimal|integrated} · **gate_policy:** advisory

## Active implementation spines

| Language | ARCH (layout) | IMPL | Harness command | Mode B test_path |
| --- | --- | --- | --- | --- |
| Ruby | | | `ruby -Ilib test/...` | |
| Go | | | `go test ./...` | |

## Parity classes

| Class | REQ criteria ids | Notes |
| --- | --- | --- |
| A (mandatory) | | All spines must witness |
| B (optional) | | Per-language only |
| C (fixtures) | | Paths: `test/fixtures/` or `testdata/` |

## RED / GREEN (per spine)

Document failing tests **per language** before implementation; no cross-language single binary.