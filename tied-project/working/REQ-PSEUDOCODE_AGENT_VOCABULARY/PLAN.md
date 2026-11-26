# Plan: agent-shared pseudocode vocabulary (REQ-PSEUDOCODE_AGENT_VOCABULARY)

plan_phase: pre-implementation · prompt_type: add-feature · depth_tier: minimal · gate_policy: advisory

## Context

The WF-trial vocabulary analysis (committed `a62043d2`, results in `tied-project/non-tied-plans/wf-vocab-structure-analysis{,-v2}/`) found two gaps in the project vocabulary:

1. **Step verbs agents use but the IMPL grammar does not define.** Out-of-vocab head tokens across 35 sidecars include `EMIT` (11), `SET` (7), `ASSERT` (6), `WRITE` (5), and `LOG` (3). Agents already use them consistently, but no shared definition exists.
2. **Sidecar layouts the grammar does not document.** Flat bulleted blocks (`## UPPER_SNAKE` with bare `- PRE:` lines) and comment-headed sidecars are both in use. `pseudocode_validate` accepts both without checking structure.

Intended outcome: one agreed definition for each adopted verb, and one canonical layout, recorded in project vocabulary so agents share them.

## Refined decisions (sponsor, from `/add-feature` questions)

| # | Decision |
| --- | --- |
| S1 | Scope is glossary and grammar rows only. No validator or parser change. |
| S2 | Adopt `EMIT`, `SET`, `ASSERT`, `WRITE`, `LOG` as documented step verbs. `PROCEDURE` stays unsupported. The bulleted `- Contract:` form is documented as non-canonical. |
| S3 | Canonical layout is column-0 `procedure` / `function` / `block` headings with an indented `Contract:` block. Flat-bulleted and comment-headed layouts are documented as non-canonical. |

Not adopted in this REQ: `ENDIF`, `AFTER`, `BUILD`, `EXTRACT`, `PARSE`, `Tier`. They stay in the gap table pending their own review.

## Ownership

- **Edit:** `tied-project/vocab/pseudocode-and-citdp.md`. This repo owns it. The IMPL keyword catalog is at lines 187–214, preferred terms at lines 22–60, block names at lines 227–242, and the alphabetical index near line 462.
- **Do not edit:** `tied-bundle/docs/implementation-decisions.md` (Preferred vocabulary, lines 101–135). It is methodology-owned and read-only in the client. Propose the change upstream (see Follow-ups).
- **No new glossary file,** so `routing.md` and `term-domain-glossary-defaults.yaml` stay unchanged.

## Changes

1. **Keyword catalog** (`pseudocode-and-citdp.md` lines 187–214): one row each for `EMIT`, `SET`, `ASSERT`, `WRITE`, `LOG`, with a one-line definition and expected form (for example `EMIT <value>`, `SET <target> := <value>`). Add a row marking the bulleted `- Contract:` form non-canonical, and a row for `PROCEDURE` pointing to its unsupported status.
2. **Layout subsection** next to the keyword table: state the canonical column-0 layout and list the two non-canonical layouts, citing the observed counts in `NOTES_v2.md`.
3. **Preferred-term and naming-bridge rows** for the five verbs and the two layout terms, following `pseudocode-and-citdp.md:56`.
4. **Alphabetical index:** add each new term.
5. **Validate:** `ruby scripts/validate_vocab_index.rb`.

## Verification

See `test-strategy.md`. In short: the index validator passes, each new term appears in all three places, and `git status` shows only the vocab file and this working folder.

## Follow-ups (out of scope here, to be opened separately)

- **REQ for validator enforcement:** reject zero-procedure sidecars and missing contract fields, fail-closed. Its own plan and tests.
- **LEAP proposal:** carry the vocabulary change into the methodology source at `tied-bundle/docs/implementation-decisions.md`.
- **Sidecar migration:** only after the validator rule exists, so the migration is checked.
- **Analysis rerun:** any re-score with the new vocabulary is a new analysis version with its own freeze. The v2 frozen vocabulary is not changed.

## Risks

- **Vacuous pass remains.** Until the validator REQ lands, `pseudocode_validate` still passes both non-canonical layouts. Documentation does not change that.
- **Coverage rises by vocabulary alone.** Adopting the five verbs will raise coverage in any rerun. Any write-up must attribute that to the vocabulary change, not to better sidecars.
- **Upstream split.** Project agents get the change; other clients do not, until the LEAP proposal lands.
- **Status drift.** `REQ-PSEUDOCODE_GRAMMAR_V2_DEFAULT` is Implemented in `requirements.yaml` and Draft in `semantic-tokens.yaml`, with the same drift on its ARCH and IMPL tokens. Reconcile before citing these tokens in a grammar change.

## Token records

- `tied_tokens_new`: `REQ-PSEUDOCODE_AGENT_VOCABULARY`. The REQ record itself is authored through `author-requirement` at build time, not during planning.
- `tied_tokens_touched`: none expected from the vocabulary edit. Cite `REQ-PSEUDOCODE_STATIC_ANALYSIS`, `REQ-PSEUDOCODE_PARSER_UNIFICATION`, and `PROC-VOCABULARY_INDEX` in the CITDP.
