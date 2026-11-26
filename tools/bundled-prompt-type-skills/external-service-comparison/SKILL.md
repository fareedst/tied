---
name: external-service-comparison
description: "Explicit-only three-wave external repository or article comparison. Produces a Wave 1 stub index and a Wave 2 TIED analysis under docs/comparisons/, with no in-repo vendor source copy (Wave 3 is handoff-only). Use when the caller names external-service-comparison or @external-service-comparison with an HTTPS URL and/or absolute local path. Do not use for add-feature, build-plan on REQ behavior, or substituting tied_checklist_gate_validate."
disable-model-invocation: true
---

# external-service-comparison

Explicit invocation only (`@external-service-comparison` or `prompt-type: external-service-comparison`).
`tied-install.sh` installs it under `.cursor/skills/external-service-comparison/`.
[REQ-TIED_EXTERNAL_SERVICE_COMPARISON] [ARCH-TIED_EXTERNAL_SERVICE_COMPARISON]
[IMPL-TIED_EXTERNAL_SERVICE_COMPARISON]

This skill standardizes read-only **external service comparison** for TIED operators.

## Inputs

- **Source:** HTTPS URL and/or absolute local filesystem path (required unless sponsor supplies in remainder).
- **Invocation remainder:** optional topic slug hint, scope notes, or Wave 3 deferrals.

## TIED applicability

**Minimal** on each invocation — outreach documents only. Not a substitute for
`add-feature`, `refine-plan`, `build-plan`, or `close-out`.

**Canonical template:** `tied-bundle/docs/external-service-three-wave-comparison-template.md`
(clients: same path after `tied-install` refresh).

**No-source-copy (Waves 1–3):** Read vendor material off-repo; committed artifacts are **link + metadata + paraphrased TL;DR** only. They **do not reproduce** article bodies, README dumps, HTML extracts, or vendored source trees.

## Procedure

1. **RESOLVE** vendor/topic; derive kebab-case `{SLUG}`; ask when source or slug is ambiguous.
   Verify: the source is an HTTPS URL or an absolute path, and `{SLUG}` is kebab-case.
2. **Session bootstrap:** acknowledge AI principles; PRELOAD routed glossaries per `tied-project/vocab/routing.md`; read the comparison template.
   Check: `tied-bundle/docs/external-service-three-wave-comparison-template.md` exists and was read.
3. **Working folder:** create `tied-project/working/DOC-{SLUG}-COMPARISON/` with `PLAN-refine-pass1.md`, `checklist-tracker-refine.yaml`, and `evidence/` **before** writing comparison markdown.
   Check: all three entries exist under the DOC folder.
4. **Distinct from:** record sibling comparisons (Traefik, LangChain, Cursor, Open Ontologies, AI-SDLC, etc.) in the working plan — no scope duplication.
   Verify: the working plan has a "Distinct from" table.
5. **Evidence (read-only):** inspect README, architecture, workflows, CI, bundled skills for repos; fetch URLs; use read-only GitHub API or ephemeral local checkout **outside** committed paths when needed. Record **target-repo-observed** identity in paraphrase only. Write `evidence/url-fetch-receipt.md` (themes, URL, date — **no pasted body**). Do **not** run target tests, vendor MCP servers, or untrusted scripts unless separately scoped.
   Check: `evidence/url-fetch-receipt.md` exists and contains no pasted body text.
6. **Wave 1 (stub):** `docs/comparisons/{vendor}-{topic}.md` — metadata table whose **Purpose** states link + summary only and **does not reproduce** the article body; required section **Why this file has no article body**; **TL;DR** paraphrase only; label vendor claims **{Vendor}-reported**; optional **Notes for stdd readers** with Wave 2 sibling link.
   Verify: `grep -c "Why this file has no article body" docs/comparisons/{vendor}-{topic}.md` returns 1.
7. **Wave 2:** `docs/comparisons/{vendor}-{topic}-vs-tied-agent-management.md` (or `-vs-tied.md`) — all **14 template sections**, capability matrix, authority boundary, anti-patterns (include "Pasting vendor article into repository paths"), bounded **Recommendation-only** items, phased Wave 3 candidates, explicit non-adoptions, proof boundary. **Source summary** is TIED paraphrase — do not re-paste the Wave 1 stub or vendor prose.
   Verify: `grep -c "^## " docs/comparisons/{vendor}-{topic}-vs-tied-agent-management.md` shows the 14 template sections.
8. **Git allowlist:** add root `.gitignore` `!docs/comparisons/…` entries for new files.
   Check: `git check-ignore -v docs/comparisons/{file}` names the `!` negation rule, not a plain ignore rule.
9. **Verify:** claim labels (`target-repo-observed`, `{Vendor}-reported`, `TIED-existing`, `Recommendation-only`, `Defer`, `not_measured`); stub marker on Wave 1 article captures; relative links; section parity; no token mint in prose. Skip `tied_validate_consistency` when no project YAML changed.
   Check: each relative link in the new files resolves to an existing path.
10. **Wave 3 handoff:** doc/skill compose may be proposed with **TIED-owned prose** only (cite URLs; **no source copy** into `tied-bundle/docs/`, skills, or working evidence). Enforced behavior, YAML, gates, or requirements route to **`add-feature`** / **`build-plan`** only.
    Verify: the handoff block lists a change class and a route, and no REQ token is minted.

## Gates

- This skill **does not** call **`tied_checklist_gate_validate`** on behalf of implement-complete claims.
- **`tied_verify`**, **`pseudocode_validate`**, and checklist gates remain authoritative for TIED-tracked implement and close-out.
- If a later Wave 3 REQ mutates project YAML: **`tied_config_get_base_path`** then TIED MCP / **`tied-cli.sh`** only.

## Forbidden

- Committing vendor **article body**, scraped sections, companion `.txt`/`.html` extracts, or vendor **source trees** under repo paths (Waves **1–3**)
- Pasting vendor README or post prose into Wave 2 analysis, Wave 3 compose docs, or skills
- Vendor metrics, badges, certificates, or self-verify as **TIED effectiveness** proof
- Project REQ/ARCH/IMPL YAML writes from comparison prose or this skill's Wave 1–2 outputs
- Language that **`tied_checklist_gate_validate`** outcomes are waived or replaced
- Automatic LEAP or `[REQ-*]` / `[ARCH-*]` / `[IMPL-*]` mint from comparison text
- **`pbpaste`** / **`pbcopy`**; automatic git stage, commit, or push

## Documentation

Comparison documents follow [documentation-principles.md](../prompt-shared/documentation-principles.md) (self-check before handoff).

## Outputs

- Wave 1 stub index and Wave 2 analysis under `docs/comparisons/`
- DOC working folder plan, tracker, and evidence paths (themes-only receipts)
- Wave 3 handoff listing promotion path (doc-only vs scoped REQ)

## Error recovery

| Failure | Fix |
| --- | --- |
| Source is paywalled, blocked, or returns an error | Stop, record the failure in `evidence/url-fetch-receipt.md`, and ask the caller for a local copy or another URL. |
| Source repository is private | Use read-only `gh api` with the caller's access, or stop and ask. Do not guess content. |
| Slug is ambiguous or collides with an existing `DOC-{SLUG}` folder | Ask the caller for the slug. Do not overwrite the existing folder. |
| `tied-project/` folder or the template is missing | Re-run `tied-install.sh --refresh` from the TIED store, then retry step 2. |
| Wave 1 or Wave 2 file would contain pasted vendor prose | Remove the pasted text and rewrite it as a paraphrase in TL;DR or Source summary. |
| `.gitignore` already lists the file as allowed | Leave the existing line. Add only missing `!docs/comparisons/` entries. |
