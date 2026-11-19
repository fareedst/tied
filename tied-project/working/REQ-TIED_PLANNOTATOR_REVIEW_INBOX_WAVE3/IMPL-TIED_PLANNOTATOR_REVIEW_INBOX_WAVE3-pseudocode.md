# [IMPL-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] [ARCH-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] [REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] — Plannotator sponsor review plane doc compose.

## PUBLISH_PLANNOTATOR_COMPOSE_GUIDE
<!-- [IMPL-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] [ARCH-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] [REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] — Compose guide with contract H2 markers. -->

- INPUT: guide_path, comparison_path, test_path
- OUTPUT: Green `plannotator-sponsor-review-plane-compose-doc.test.mjs` | { error: missing_marker }
- PRE: SC-PRI-GUIDE on REQ
- POST: Guide contains all contract sections; Plannotator-reported labels; non-implication vs gates
- FAILURE_MODES: UX metrics as TIED effectiveness → `not_measured`

## PUBLISH_SPONSOR_REVIEW_CHECKLIST
<!-- [IMPL-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] [ARCH-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] [REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] — Working-folder operator checklist. -->

- INPUT: checklist_path
- OUTPUT: Five operator rows with proof-class column | { error: missing_link }
- PRE: SC-PRI-CHECKLIST
- POST: Links compose guide + comparison

## EXTEND_HARNESS_PLATFORM_TAXONOMY
<!-- [IMPL-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] [ARCH-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] [REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] — Sponsor review plane subsection + index. -->

- INPUT: taxonomy_path, guide_path
- OUTPUT: Subsection + index entries present | { error: missing_subsection }
- PRE: SC-PRI-TAXONOMY
- POST: DS agent plane section unchanged except placement order

## UPDATE_PLANNOTATOR_COMPARISON_RECIPROCALS
<!-- [IMPL-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] [ARCH-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] [REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] — Wave 2 Phase 1 Implemented backlinks. -->

- INPUT: analysis_path, stub_path, req_token
- OUTPUT: Phase 1 Implemented; executable follow-up names REQ | { error: still_defer }
- PRE: SC-PRI-COMPARE
- TERMINATION: No README paste

## INDEX_QUICK_READS_PLANNOTATOR_ROW
<!-- [IMPL-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] [ARCH-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] [REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] — Client development index. -->

- INPUT: index_path
- OUTPUT: Quick reads row | { error: missing_row }
- PRE: SC-PRI-INDEX

## REGISTER_REQ_ARCH_IMPL_VIA_MCP
<!-- [IMPL-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] [ARCH-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] [REQ-TIED_PLANNOTATOR_REVIEW_INBOX_WAVE3] — Token mint + consistency. -->

- INPUT: mcp_base_path
- OUTPUT: R+A+I persisted; `tied_validate_consistency` on new tokens clean
- PRE: `tied_config_get_base_path` matches stdd tied-project
- POST: SC-PRI-TRACE