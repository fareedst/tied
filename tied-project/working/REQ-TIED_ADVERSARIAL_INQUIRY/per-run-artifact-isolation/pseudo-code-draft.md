# Pseudo-code draft — Slice Q per-run artifact paths

**Tokens:** [IMPL-TIED_ADVERSARIAL_INQUIRY_CHECKLIST] [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY]

## SANITIZE_RUN_ID

```
PROCEDURE SANITIZE_RUN_ID(run_id: string) -> string
  PRE: run_id is non-empty after trim
  POST: returned segment has no path separators or ".."
  EFFECTS: none
  FAILURE_MODES: INVALID_SCOPE on empty or unsafe run_id
  # [IMPL-TIED_ADVERSARIAL_INQUIRY_CHECKLIST] How: filesystem-safe folder name under phase-{phase}/run-*/
  TRIM run_id
  IF empty THEN FAIL INVALID_SCOPE
  IF contains ".." OR path separator THEN FAIL INVALID_SCOPE
  RETURN sanitized segment
```

## RESOLVE_ARTIFACT_PATHS (amend)

```
PROCEDURE RESOLVE_ARTIFACT_PATHS(repository_root, request_token, phase?, run_id?, artifact_root?) -> ArtifactPaths
  PRE: valid request_token
  POST: directory within working/{REQ}/adversarial-inquiry/
  # [IMPL-TIED_ADVERSARIAL_INQUIRY_CHECKLIST] [REQ-TIED_CHECKLIST_GATE_ENFORCEMENT] How: phase isolation (Slice P) plus run isolation (Slice Q) when run_id bound
  inquiry_root := working/{request_token}/adversarial-inquiry
  IF artifact_root SET THEN directory := bounded resolve(artifact_root)
  ELIF phase AND run_id THEN
    segment := SANITIZE_RUN_ID(run_id)
    directory := inquiry_root/phase-{phase}/run-{segment}
  ELIF phase THEN directory := inquiry_root/phase-{phase}
  ELSE directory := inquiry_root
  ASSERT within inquiry tree
  RETURN four artifact paths under directory
```

## COLLECT_CHECKLIST_ACTIVATION (amend call site)

```
PROCEDURE COLLECT_CHECKLIST_ACTIVATION(request_token, phase, run_id, project_root) -> result
  # [IMPL-TIED_CHECKLIST_GATE_ENFORCEMENT] How: read the same nested path persist wrote
  paths := RESOLVE_ARTIFACT_PATHS(project_root, request_token, phase, run_id)
  READ four artifacts; VERIFY provenance.run_id matches run_id
```