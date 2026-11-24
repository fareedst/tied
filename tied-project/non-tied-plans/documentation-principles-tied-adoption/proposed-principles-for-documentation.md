# Principles for agent-authored project documentation

**Status:** Proposed draft. Not yet promoted to `docs/design/`.
**Scope:** Guidance for TIED document-generation processes. TIED mechanisms (validators, tokens, pseudo-code grammar, checklist gates) are authoritative where they exist; this file covers what they do not enforce.

**Goal:** Documents that are easy to scan, hard to misread, and cheap to change.

## 1. Writing

- One primary concept per paragraph.
- Define a term before relying on it. Use the preferred term from `tied-project/vocab/`.
- State conditions, constraints, exceptions, and consequences explicitly.
- Separate facts, assumptions, and recommendations. Mark each as such.

## 2. Structure

- Each document has one primary responsibility, stated in its opening lines.
- Each document has a single authoritative source for each fact. Other documents link to it and do not copy it.
- Each section stands alone. A reader or agent that loads only one section must understand what it says.
- Use predictable section names for recurring information types (for example `Requirements`, `Decision`, `Verification`).

## 3. Conventions

Follow the TIED conventions in `tied-bundle/docs/vocabulary-index-analysis-and-standards.md`:

- **Bold** for canonical prose concepts.
- `Backticks` for literal identifiers, keys, paths, and enum values.
- `[TOKEN]` for semantic tokens.

Otherwise: no decorative emphasis, no nesting deeper than two levels, and no table wider than the content needs.

## 4. Visuals

- Every visual states its purpose in a caption or nearby sentence.
- A diagram is never the only carrier of essential information. Restate it in text.
- Mermaid syntax follows `tied-bundle/docs/methodology-diagrams.md`.
- Keep the source (Mermaid or SVG) in the repository next to the document.
- Provide alt text for raster images.

## 5. Information types

Do not mix these in one paragraph without labels. Where an agent must act on the difference, label them:

| Type | Meaning |
|---|---|
| Assumption | Accepted, not established |
| Observation | Recorded or measured |
| Unknown | Not yet established |
| Open question | Needs investigation, with an owner or next step |
| Deferred decision | Intentionally postponed, with a trigger for revisiting |

Requirements, decisions, and constraints use their TIED artifact types (REQ, ARCH, IMPL). Do not restate them in prose.

## 6. Time and perspective

Say which state a statement describes. Do not switch between them silently:

- Existing behavior
- Intended behavior
- Proposed change
- Approved change
- Verified result
- Deprecated or historical behavior

Name the perspective when it matters: user, operator, developer, external system, or agent.

**Rule for agents:** Never describe planned or proposed work as done. Cite the evidence for any result, or label the result unverified.

## 7. Integrity

- Make contradictions visible. Do not resolve them silently.
- Remove obsolete content. Do not append corrections under it.
- Record the rationale for a consequential decision in the decision record.
- Keep a link to the verifying test, command, or evidence for each verified claim.
- Changes are attributable: commit messages and handoffs say what changed and why.

Link, identifier, and consistency checks run through the TIED validators (`tied_validate_consistency`, `tied_project_lint`). Do not duplicate them as prose rules.

## 8. Accessibility

- Do not convey meaning by color alone.
- Use descriptive link text. Never "click here" or a bare URL.
- Keep the Markdown readable as raw text.
- Essential information must survive if a diagram or image does not render.

## 9. Document profiles

Each profile has its own required sections. The profile maps to an existing TIED artifact where one exists.

| Profile | Purpose | TIED artifact |
|---|---|---|
| Requirements | Obligations and outcomes | `requirements.yaml`, REQ detail files |
| Architecture | Structure and relationships | `architecture-decisions.yaml`, ARCH detail files |
| Behavioral specification | Expected behavior | IMPL pseudo-code blocks |
| Decision record | Choice and rationale | ARCH/IMPL decision entries |
| Plan | Coordinated future work | `PLAN.md` in the working or non-TIED plan folder |
| Procedure or runbook | Repeatable execution | Checklist trackers, `tied-bundle/docs/` process docs |
| Verification record | Demonstrated correctness | Evidence envelopes, close-out notes |
| Report | Findings with evidence | Report in the working folder |
| Glossary | Shared term meanings | `tied-project/vocab/*.md` |
| Conceptual overview | Mental model | Generic (no TIED artifact) |
| Troubleshooting guide | Diagnosis and recovery | Generic (no TIED artifact) |

Profiles without a TIED artifact follow sections 1 to 8 and nothing else.

## 10. Self-check before a document is complete

Answer each question for the document as written:

1. **Correct:** Does every claim match the code, the tests, or the cited evidence?
2. **Precise:** Can each instruction be read in only one way?
3. **Verifiable:** Can a reader check each significant claim or outcome?
4. **Consistent:** Does it agree with the documents it links to?
5. **Scannable:** Can the reader find the answer from the headings alone?
6. **Actionable:** Can the reader tell what to do next, and how to confirm it worked?

Fix any "no" before finishing. Do not repeat the list in the document itself.

## Governing principle

> Write for comprehension, structure for retrieval, label what is known versus assumed, and remove what is no longer true.

The measure of a document is whether its reader can understand, decide, act, and verify with the least unnecessary effort.
