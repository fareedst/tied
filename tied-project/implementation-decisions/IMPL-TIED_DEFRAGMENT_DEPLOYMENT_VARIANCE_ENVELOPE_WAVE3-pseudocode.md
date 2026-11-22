# [IMPL-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] [ARCH-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] [REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] — DeFragment deployment variance envelope extension.

## EXTEND_ENVELOPE_TYPES_DEPLOYMENT_VARIANCE
<!-- [IMPL-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] [ARCH-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] [REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] — Add optional deployment_context_variances[] to request-evidence-envelope.v1 types. -->

- INPUT: types_module, envelope_schema_version
- OUTPUT: DeploymentContextVarianceRecord type exported | { error: schema_bump }
- DATA: context_class enum; variance_status enum; observed_locator shape
- PRE: SC-DDV-VALIDATE; REQ-REQUEST_EVIDENCE_ENVELOPE v1 unchanged for absent field
- POST: RequestEvidenceEnvelope includes optional deployment_context_variances array
- EFFECTS: Validate and normalize accept envelopes with or without array
- FAILURE_MODES: Bumping to request-evidence-envelope.v2 → abort; LEAP parent only if required

## COLLECT_DEPLOYMENT_VARIANCE_ADVISORY_GAPS
<!-- [IMPL-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] [ARCH-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] [REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] — Advisory warn gaps for reported-vs-observed discipline. -->

- INPUT: variance_records, outreach_label_heuristics
- OUTPUT: EnvelopeGap[] with severity warn | []
- DATA: codes deployment_variance_missing_observed_locator, deployment_variance_drift_without_locator, deployment_variance_missing_proof_boundary
- PRE: Records optional or empty → return []
- POST: No error-severity gaps in v1 default path
- EFFECTS: validate.ts merges gaps after independent_proofs collector
- FAILURE_MODES: Treating warn gaps as tied_verify pass → document in compose anti-patterns

## PATCH_DEPLOYMENT_VARIANCE_RECORD
<!-- [IMPL-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] [ARCH-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] [REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] — MCP patch upsert by record_id with revision contract. -->

- INPUT: PatchDeploymentVarianceInput { request_token, project_root, record, expected_revision? }
- OUTPUT: PatchDeploymentVarianceResult ok with path + revision | { ok: false, error }
- PRE: SC-DDV-PATCH; project_root contains tied-project layout
- POST: envelope_meta.revision increments; records sorted stable by record_id
- EFFECTS: MCP tool request_evidence_envelope_deployment_variance_patch registered
- DATA_TRANSITION: Bootstrap via buildRequestEvidenceEnvelope when envelope missing
- TERMINATION: Revision conflict without merge when expected_revision mismatch

## INTEGRATE_VALIDATE_DEPLOYMENT_VARIANCE
<!-- [IMPL-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] [ARCH-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] [REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] — Wire collector into validateRequestEvidenceEnvelope. -->

- INPUT: validate_module, envelope_json
- OUTPUT: ValidateResult with merged gaps | schema_invalid
- PRE: Shape validation passes
- POST: fail_on_variance_gaps input absent or false in v1
- EFFECTS: Tests assert outreach label without locator produces warn
- FAILURE_MODES: fail_on_variance_gaps default true → OutOfScope v1

## COMPOSE_DEPLOYMENT_VARIANCE_GUIDE
<!-- [IMPL-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] [ARCH-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] [REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] — Bundle operator compose doc + contract markers. -->

- INPUT: compose_path, test_path, deployment_comparison_path
- OUTPUT: Green defragment-deployment-variance-envelope-compose-doc.test.mjs | { error: missing_marker }
- PRE: SC-DDV-GUIDE
- POST: Proof boundary, record shape, pair-read, anti-patterns present
- EFFECTS: client-development-index Quick reads row
- FAILURE_MODES: DeFragment pilot metrics as TIED proof → not_measured

## PUBLISH_DEPLOYMENT_VARIANCE_CHECKLIST
<!-- [IMPL-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] [ARCH-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] [REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] — Working-folder operator checklist. -->

- INPUT: checklist_path, session_handoff_skill_ref, pre_handoff_charter_ref
- OUTPUT: Checklist with patch + validate rows | { error: missing_link }
- PRE: Slice E in PLAN
- POST: Links deployment comparison and provenance compose
- EFFECTS: CITDP may reference operator checklist path

## UPDATE_DEFRAGMENT_DEPLOYMENT_RECIPROCALS
<!-- [IMPL-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] [ARCH-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] [REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3] — Wave 2 comparison + provenance pair-read backlinks. -->

- INPUT: analysis_path, provenance_compose_path, req_token
- OUTPUT: Phased table marks envelope REQ; provenance pair-read includes deployment compose | { error: still_defer }
- PRE: SC-DDV-RECIPROCAL
- POST: Executable follow-up names REQ token in comparison metadata
- EFFECTS: Outreach traceability only