# Test strategy: wf-trial-nl-nondeterminism-product-lexicon

No RED test files in plan mode. Verification applies at **`@non-tied-build`** against the research artifact (extractor + analysis doc), not product code.

| Check | Method | Pass condition |
| --- | --- | --- |
| Analysis spec frozen | `analysis-spec.md` exists before extractor run | Field rules and stability thresholds recorded; no threshold edits after first run |
| Corpus coverage | Script count readouts + catalog prompts | Count matches PLAN (223 readouts; 12 prompts); mismatches documented |
| Extractor determinism | Run `extract_wf_trial_lexicon.py` twice | `evidence/extract-*.json` and `readout-product-req-index.jsonl` byte-identical |
| Spot audit | Hand-verify 10 random readouts | Parsed **Product REQ** and PROMPT id match markdown table |
| Field inventory | Manual/MCP read-only quotes | Every Y/N/partial row cites schema or consistency scope |
| Document self-check | Analysis doc footer | [documentation-principles.md](../../../tied-bundle/docs/documentation-principles.md) checklist complete |
| No TIED pollution | `git status --short` after build | No changes under `tied-project/requirements*`, `architecture-decisions*`, `implementation-decisions*`, `semantic-tokens.yaml` |
| Harness vs product taxonomy | Reviewer read of analysis doc | Two-column REQ taxonomy present in synthesis |

**Security:** Read-only local repo paths; no external API for corpus mining (Jev shadow advisory only at refine).

**Optional (low priority):** Unit tests for parser helpers under slug folder if sponsor scopes hygiene — not required for plan approval.