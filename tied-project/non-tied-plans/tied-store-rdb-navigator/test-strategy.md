# Test strategy — tied-store-rdb-navigator

**Scope:** Documentation-only non-TIED track. No production RED tests.

**Artifacts under test:** [`RDB-READERS-GUIDE.md`](./RDB-READERS-GUIDE.md) (build), optional [`evidence/check-guide-links.mjs`](./evidence/check-guide-links.mjs).

| Gate | Check | Method |
| --- | --- | --- |
| **LINK-01** | Every relative link from `RDB-READERS-GUIDE.md` resolves to an existing repo file | Manual walk or optional link script from plan `evidence/` |
| **TOKEN-01** | Guide does not label `CAP-*` / `GAP-*` / `CON-*` as `[REQ-*]` or imply RDB rows satisfy requirements | Grep guide for forbidden patterns; cross-check [`as-operated-baseline.md`](../../vocab/as-operated-baseline.md) authority rules |
| **SCOPE-01** | No completion criteria for RDB phases **8–11** or artifacts **10–13** | Read guide § boundaries |
| **FRESH-01** | **Since analysis exit** subsection cites at least MCP index introspection / GAP-005 closure via VRAI track | Compare to [`REQ-TIED_MCP_INDEX_READ_INTROSPECTION`](../../working/REQ-TIED_MCP_INDEX_READ_INTROSPECTION/PLAN.md) |
| **COVER-01** | Task index includes all five minimum topic rows from PLAN D2 | Checklist against PLAN |
| **CRIT-01** | FAIL-001, GAP-005, GAP-006, CGAP-001 linked or named with corpus paths | Checklist against PLAN |
| **VOCAB-01** | If `routing.md` or `domain-references.md` **index tables** change, `scripts/validate_vocab_index.rb` passes | Run only when D5 edits those tables |
| **DIAG-01** | One Mermaid diagram renders (VRAI vs RDB vs runbook or BFIE `report_only`) | Visual spot-check in Markdown preview |

**RED tests:** None (doc-only plan).

**Build close gate:** All **LINK-01**, **TOKEN-01**, **SCOPE-01**, **FRESH-01**, **COVER-01**, **CRIT-01** pass before `@non-tied-close`.