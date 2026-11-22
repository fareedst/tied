# Test strategy — req-vocabulary-ownership-leaf-semantic-brief

**Scope:** Doc-only non-TIED track. No production RED tests.

| Check | Method |
| --- | --- |
| Brief section parity | 12 sections per [PLAN.md](./PLAN.md) § Brief section checklist (includes **Example figure (Mermaid)**) |
| Tree nodes | Seven node IDs match PLAN § Tree inventory; tokens align with REQ `traceability.architecture` + IMPL procedure **titles** only |
| Lane mapping | Four lanes present; three test paths match REQ [REQ-TIED_VOCABULARY_OWNERSHIP.yaml](../../requirements/REQ-TIED_VOCABULARY_OWNERSHIP.yaml) `traceability.tests` exactly |
| Satisfaction criteria | Brief §2 table rows cover all four REQ `satisfaction_criteria` |
| Proof boundary | Brief states illustration ≠ YAML truth and ≠ sole `tied_validate_consistency` substitute |
| No external skill | `rg -i 'npx skills add|diagram-design|skills/diagram-design' semantic-brief*.md PLAN.md` → **no matches** |
| No pseudo-code paste | Brief does not fence IMPL `essence_pseudocode` Contract blocks (procedure names only) |
| Mermaid hygiene | Node IDs without spaces; no reserved `end` as ID; fenced `mermaid` block renders in Markdown preview |
| Parent pattern link | Brief links [semantic-brief-single-leaf-trace-tree-test-lanes.md](../diagram-design-req-leaf-semantic-brief/semantic-brief-single-leaf-trace-tree-test-lanes.md) |
| REQ map | Describes MCP **read** paths (`yaml_detail_read`, `get_decisions_for_requirement`); no write tools |
| Invoke stub length | 6–10 sentences |
| CITDP | `tied_tokens_new: []` and `request_token: REQ-TIED_VOCABULARY_OWNERSHIP` in [CITDP-req-vocabulary-ownership-leaf-semantic-brief.yaml](./CITDP-req-vocabulary-ownership-leaf-semantic-brief.yaml) |

### Grep commands (build / verify)

```bash
# Test paths parity (expect three matches in brief)
rg -F 'migrate_vocab_ownership_test.rb' -F 'validate_vocab_index_test.rb' -F 'bootstrap-and-load.test.ts' \
  tied-project/non-tied-plans/req-vocabulary-ownership-leaf-semantic-brief/semantic-brief-REQ-TIED_VOCABULARY_OWNERSHIP.md

# Procedure titles (four names, no procedure body fences)
rg 'REFRESH_METHODOLOGY_VOCABULARY|ENSURE_CLIENT_VOCABULARY_HANDOFFS|REFRESH_VOCABULARY|MIGRATE_LEGACY_VOCABULARY' \
  tied-project/non-tied-plans/req-vocabulary-ownership-leaf-semantic-brief/semantic-brief-REQ-TIED_VOCABULARY_OWNERSHIP.md

# Forbidden external skill paths
rg -i 'npx skills add|diagram-design|skills/diagram-design' \
  tied-project/non-tied-plans/req-vocabulary-ownership-leaf-semantic-brief/
```

**RED tests:** None (plan/build doc-only).