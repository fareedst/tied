# Test strategy — diagram-design-req-leaf-semantic-brief

**Scope:** Doc-only non-TIED track. No production RED tests.

| Check | Method |
| --- | --- |
| Brief section parity | 11 sections per [PLAN.md](./PLAN.md) § Brief section checklist |
| DOC tree nodes | Every node ID in brief matches files under `tied-project/working/DOC-DIAGRAM-DESIGN-COMPARISON/` and `docs/comparisons/cathrynlavery-diagram-design*.md` |
| Lane mapping | Four lanes present; `pre_implementation` documented as **blocked** / gates not claimed |
| Proof boundary | Brief states illustration ≠ YAML truth and ≠ `tied_validate_consistency` |
| No vendor paste | `rg -i 'skills/diagram-design|references/style-guide|name: diagram-design' semantic-brief*.md PLAN.md` → **no matches** |
| Frontmatter leak | No YAML block matching vendor `---\nname: diagram-design` in committed files |
| Claim labels | **Diagram-Design-reported**, **TIED-existing**, **Recommendation-only**, **Defer**, **not_measured** where vendor or effectiveness mentioned |
| REQ map section | Describes MCP **read** paths only; no write tools |
| Invoke stub length | 6–10 sentences; no pasted skill body |
| Anti-patterns | Includes diagram-as-REQ-proof and paste-vendor-article rows |
| Related links | `methodology-diagrams.md`, `vocabulary-layer-tied-leap-citdp.md`, comparison stub + analysis |
| CITDP | `tied_tokens_new: []` in [CITDP-diagram-design-req-leaf-semantic-brief.yaml](./CITDP-diagram-design-req-leaf-semantic-brief.yaml) |

**RED tests:** None (plan/build doc-only).