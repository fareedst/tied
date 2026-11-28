# depth_tier minimal — TIED TS dogfood study

**date:** 2026-11-27  
**sponsor choice:** safest alignment after advisory `pre_implementation` gate `allowed: false` at declared `integrated`

## Recorded depths

| Surface | Value |
| --- | --- |
| **Checklist / CITDP `depth_tier`** | `minimal` |
| **Operational inquiry (build waves)** | Tier 0–2 still use full Mode B runs; not the same as integrated **activation** |
| **Optional upgrade** | After Wave 0 smoke: `depth_tier: integrated`, `prior_depth_tier: minimal`, then `sub-adversarial-inquiry-pass` if sponsor wants integrated activation evidence |

## Slugs

- `sub-adversarial-inquiry-pass` → **not_applicable** while checklist depth remains minimal.
- `gate-pseudocode-validation` → **not_applicable** (no IMPL pseudo-code amendment in this sub-scope).

## Rationale

Ledger-first dogfood study does not claim integrated checklist `close_out`. Declaring `integrated` before inquiry artifacts existed produced `integrated_depth_requires_pairing` and `sub_stub_pending` diagnostics. Minimal depth matches PLAN intent without hand-editing gate receipts.