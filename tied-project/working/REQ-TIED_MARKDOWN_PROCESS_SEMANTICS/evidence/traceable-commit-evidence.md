# Traceable commit — REQ-TIED_MARKDOWN_PROCESS_SEMANTICS

**Date:** 2026-11-22  
**Gate:** `tied_checklist_gate_validate` phase `close_out` → `allowed: true` (minimal, advisory)  
**Tests:** mips unit (10/10); `ruby scripts/validate_vocab_index.rb .` pass  
**Hygiene:** `tied_git_hygiene` preview only (`apply: false`)  
**Upstream feedback:** N/A (no client feedback capture in scope)

## Excluded unrelated drift

- `tied-project/citdp/CITDP-REQ-TIED_DEFRAGMENT_*`
- `tied-project/working/DOC-*`
- `docs/comparisons/*` (untracked comparison stubs)
- Other REQ working folders

## Commit

- **SHA:** `b8d697633a39dc24b17b2cf6befca8d37a094718`
- **Subject:** `feat(mips): instruction-contract v1 opt-in checklist emit`