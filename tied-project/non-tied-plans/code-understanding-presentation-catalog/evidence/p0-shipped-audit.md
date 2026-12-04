# P0 shipped audit — Machine and MCP

**Track:** `@non-tied-build` p0-shipped-verify · **Baseline:** `250e448d` · **Verdict:** **COMPLETE**

**Gate:** Stricter than IMPL `SLICE_P0_POPULATE_AND_VALIDATE` — all 20 rows with `priority=P0` in § Machine and MCP must be `shipped`.

**Enforcement:** `assertMachineMcpP0Shipped` · test `P0-S3` in `visualization-report-backlog-validate.test.mjs`

---

## Summary

| Metric | Value |
| --- | --- |
| P0 rows | 20 |
| `shipped` | 20 |
| `partial` | 0 |

---

## Per-row rubric (all pass)

| id | Path | Generator | Claim / proof | Dogfood |
| --- | --- | --- | --- | --- |
| VRB-M-001 | regenerable | `tied_source_graph_refresh` | advisory TS/JS | ok |
| VRB-M-002 | types.ts | `tied_source_graph_map` | PROOF_BOUNDARY | ok |
| VRB-M-003 | regenerable | `tied_corpus_graph_refresh` | advisory corpus | ok |
| VRB-M-004 | types.ts | `tied_corpus_graph_trace` | no REQ satisfaction | ok |
| VRB-M-005 | EASAR doc | inventory tool | inventory.v1 | ok |
| VRB-M-006 | scm-snapshot-shell.v1.yaml | EDPC publish | baseline 250e448d | refreshed |
| VRB-M-007 | claims-ledger.v1.yaml | EDPC SCM | SCM only; CL-DOC-006 | refreshed |
| VRB-M-008 | edpc-publish-manifest.v1.json | publish build | readable gaps[] | refreshed |
| VRB-M-009 | pseudocode doc | `pseudocode_analyze` | Layer C | ok |
| VRB-M-010 | request-evidence-envelope.v1.json | envelope build | close-out index | rebuilt MCP |
| VRB-M-011 | verification-evidence-manifest.v1.json | `quality_evidence_collect_manifest` | committed v1 | collected 2026-12-04 |
| VRB-M-012 | processes.md | adversarial run | review-gated | ok |
| VRB-M-013 | tools/index.ts | `yaml_index_read` | merged view | ok |
| VRB-M-014 | consistency-validator.ts | `tied_validate_consistency` | post-edit gate | ok |
| VRB-M-015 | tied-project-corpus-map.md | `tied_corpus_map_build` | baseline 250e448d | MCP build |
| VRB-M-016 | edpc-meta-hub doc | citdp reconcile | meta-hub | ok |
| VRB-M-017 | evidence-chain-profile doc | profile generate | not_measured | ok |
| VRB-M-018 | client-development-index | CLI report | pointer | ok |
| VRB-M-019 | composition-coverage doc | binding inventory | composition | ok |
| VRB-M-020 | edpc-comprehension vocab | brownfield validate | before EDPC | ok |

---

## Test battery

```bash
node --test tools/bootstrap/lib/visualization-report-backlog-validate.test.mjs
```

**Result:** pass (includes P0-S3).