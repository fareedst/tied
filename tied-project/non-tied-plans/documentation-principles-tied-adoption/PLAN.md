# PLAN: Adopt and trim "Principles for agent-authored project documentation"

**Slug:** `documentation-principles-tied-adoption`
**Source:** [docs/design/principles-for-documentation.md](../../../docs/design/principles-for-documentation.md) (generic advice, 15 sections)
**Draft output:** [proposed-principles-for-documentation.md](proposed-principles-for-documentation.md) (trimmed, TIED-aligned rewrite; not yet promoted)
**Mode:** plan only. No product code, no project REQ/ARCH/IMPL YAML, no vocab RECORD beyond what the plan track allows.

## Goal

Turn the generic documentation advice into a version that TIED document-generation processes can adopt without duplicating what TIED or the agent already does. Keep what agents do not do by default. Remove what restates TIED machinery or general agent habit.

## Reading applied (refine step)

No open ambiguity blocks the plan. The reading taken:

- **"Adopted into TIED document-generation processes"** means the output is a guide that TIED-aware agents read when generating project docs. It is not a human-only essay.
- **"Redundant to what agents do"** means a principle is cut when either (a) a TIED mechanism already enforces it (validator, token system, pseudo-code grammar, checklist gate), or (b) current agents follow it without being told (plain prose, sensible headings, Markdown basics).
- **Kept** principles are those TIED does not enforce and agents tend to get wrong: information-type separation, proposed vs. implemented vs. verified, unresolved questions stated rather than invented, section independence, removal of obsolete text.

## Disposition by section

| § | Original section | Disposition | Reason |
|---|---|---|---|
| 1 | Technical writing | **Trim to 5 rules** | Plain-prose rules agents already follow. Keep: one concept per paragraph, define terms, state conditions and exceptions, facts vs. assumptions. |
| 2 | Information architecture | **Trim to 4 rules** | Keep: single primary responsibility per document, single authoritative source, explicit cross-document links. Drop the generic "progress general to specific" (natural agent behavior). |
| 3 | Progressive disclosure | **Keep, shorten** | Not enforced by TIED. Replace the five-tier graphic with a one-line rule: each section stands alone. |
| 4 | Markdown/formatting table | **Replace with TIED pointer** | TIED already fixes conventions: **bold** for concepts, backticks for literal identifiers and keys, `[TOKEN]` for semantic tokens (vocabulary-index-analysis-and-standards.md). Keep only "no decorative emphasis; no deep nesting". |
| 5 | Diagrams | **Trim** | Mermaid safety is already documented in `tied-bundle/docs/methodology-diagrams.md`. Keep: caption/purpose per visual, diagram is never the only carrier of essential information, source kept with the doc. |
| 6 | Cognitive load | **Drop** | Mostly restates §2 and §8. Keep the one rule "do not require memory of distant sections", which moves to §8. |
| 7 | Semantic precision | **Keep, compress** | TIED has REQ/ARCH/IMPL and MUST/SHOULD/MAY in requirements, so the 12-row taxonomy is cut to the distinctions TIED does not make: assumption, observation, unknown, open question, deferred decision. |
| 8 | Agent-oriented design | **Keep, merge with §2/§6** | Stable IDs, explicit references, and section independence are real agent needs. "Minimize context loaded" is the reason for progressive disclosure, so it is kept once here. |
| 9 | Operational precision | **Replace with pointer** | Pseudo-code INPUT/OUTPUT/PRE/POST/EFFECTS already gives this precision for IMPL. Keep only "separate proposed behavior from demonstrated behavior" (moved to §10). |
| 10 | Perspective and temporal clarity | **Keep** | Not enforced by TIED. This is the highest-value section for agents, which routinely present planned work as done. |
| 11 | Integrity and traceability | **Trim** | `tied_validate_consistency`, `tied_verify`, and traceability tokens already cover links, IDs, and consistency. Keep: contradictions visible, verified vs. unverified claims, changes attributable (git). |
| 12 | Maintainability | **Trim to 3 rules** | Keep: remove obsolete content instead of appending corrections; prefer references over copies; preserve stable IDs when reorganizing. Drop "generate derived docs" as a general rule (keep as a per-profile note). |
| 13 | Accessibility | **Trim to 3 rules** | Keep: alt text, don't rely on color alone, raw-text readability. Drop contrast and small-screen guidance, which does not apply to agent-authored Markdown. |
| 14 | Quality assessment (16 attributes) | **Compress to a 6-question self-check** | Sixteen overlapping attributes are not usable as a checklist. Keep: correct, precise, verifiable, consistent, scannable, actionable. Cut the rest into those. |
| 15 | Document profiles | **Keep, map to TIED artifacts** | Most valuable change. Each profile is bound to an existing TIED artifact type (see draft table). Profiles without a TIED artifact are marked as generic. |
| — | Governing principles | **Keep, shorten** | Keep the one-sentence directive and the measure of quality. Drop the restated five complementary objectives. |

## Changes to the adoption process (not yet applied)

1. Promote the draft to `docs/design/principles-for-documentation.md` only after the sponsor approves the trimmed version. Do not overwrite the current file in plan mode.
2. Add a pointer from the TIED document-generation guidance to the promoted file. Do not copy its content into `tied-bundle/docs/` (single authoritative source).
3. Any new profile-to-artifact mapping that changes a TIED artifact contract needs its own REQ under the TIED lane. It is out of scope for this non-TIED plan.

## Steps

1. **Sponsor review of the draft.** Approve or cut each kept section. Open question: should the "Document profiles" table live in the shared doc, or in each generator skill?
2. **Build step (non-tied-build):** replace the source file with the approved draft, then check that every link target exists (`tied-bundle/docs/methodology-diagrams.md`, `tied-bundle/docs/vocabulary-index-analysis-and-standards.md`, and the pseudo-code docs). Link checks are a build step, not a plan-mode step.
3. **Close (non-tied-close):** record the result in the session handoff.

## Out of scope

- Editing TIED YAML, IMPL pseudo-code sidecars, or checklist trackers.
- Changing any generator skill or prompt-shared file.
- Rewriting the other comparison docs under `docs/comparisons/`.

## Evidence trail

- Sections and disposition derived from reading the source file in full.
- TIED overlap checked against: `tied-bundle/docs/methodology-diagrams.md`, `tied-bundle/docs/vocabulary-index-analysis-and-standards.md`, `tied-bundle/docs/agent-req-implementation-checklist.md`, `tied-bundle/docs/processes.md`.
- No validators were run. The claim "TIED already enforces X" is based on the docs above, not on a live check of each validator.

## Handoff

- **Plan artifacts:** `tied-project/non-tied-plans/documentation-principles-tied-adoption/PLAN.md` and `proposed-principles-for-documentation.md` in the same folder.
- **Next skill:** `@non-tied-refine` (sponsor review of the draft), then `@non-tied-build` (promotion).
