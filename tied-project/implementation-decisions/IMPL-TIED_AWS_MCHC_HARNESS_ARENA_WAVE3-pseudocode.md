# [IMPL-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] [ARCH-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] [REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] — AWS MCHC harness arena doc compose.

## PUBLISH_MCHC_COMPOSE_GUIDE
<!-- [IMPL-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] [ARCH-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] [REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] — Compose guide with contract H2 markers. -->

- INPUT: guide_path, comparison_path, test_path
- OUTPUT: Green `aws-mchc-harness-arena-compose-doc.test.mjs` | { error: missing_marker }
- PRE: SC-MCHC-GUIDE on REQ
- POST: Guide contains all contract sections; AWS-reported labels; non-implication vs gates
- FAILURE_MODES: Arena metrics as TIED effectiveness → `not_measured`

## PUBLISH_HARNESS_ARENA_CHECKLIST
<!-- [IMPL-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] [ARCH-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] [REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] — Working-folder operator checklist. -->

- INPUT: checklist_path
- OUTPUT: Five operator rows with proof-class column | { error: missing_link }
- PRE: SC-MCHC-CHECKLIST
- POST: Links compose guide + comparison

## EXTEND_HARNESS_PLATFORM_TAXONOMY_ARENA
<!-- [IMPL-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] [ARCH-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] [REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] — External harness arena subsection + index. -->

- INPUT: taxonomy_path, guide_path
- OUTPUT: Subsection + index entries present | { error: missing_subsection }
- PRE: SC-MCHC-TAXONOMY
- POST: Sponsor review plane section unchanged except ordering

## EXTEND_HMEP_VOCAB_MCHC
<!-- [IMPL-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] [ARCH-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] [REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] — HMEP MCHC compose slice. -->

- INPUT: hmep_path, guide_path
- OUTPUT: Subsection + index row | { error: missing_subsection }
- PRE: SC-MCHC-HMEP
- EFFECTS: HMEP proof boundary preserved

## UPDATE_MCHC_COMPARISON_RECIPROCALS
<!-- [IMPL-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] [ARCH-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] [REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] — Wave 2 Phase 1 Implemented backlinks. -->

- INPUT: analysis_path, stub_path, req_token
- OUTPUT: Phase 1 Implemented; executable follow-up names REQ | { error: still_defer }
- PRE: SC-MCHC-COMPARE
- TERMINATION: No README paste

## INDEX_QUICK_READS_MCHC_ROW
<!-- [IMPL-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] [ARCH-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] [REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] — Client development index. -->

- INPUT: index_path
- OUTPUT: Quick reads row | { error: missing_row }
- PRE: SC-MCHC-INDEX

## REGISTER_REQ_ARCH_IMPL_VIA_MCP
<!-- [IMPL-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] [ARCH-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] [REQ-TIED_AWS_MCHC_HARNESS_ARENA_WAVE3] — Token mint + consistency. -->

- INPUT: mcp_base_path
- OUTPUT: R+A+I persisted; `tied_validate_consistency` on new tokens clean
- PRE: `tied_config_get_base_path` matches stdd tied-project
- POST: SC-MCHC-TRACE