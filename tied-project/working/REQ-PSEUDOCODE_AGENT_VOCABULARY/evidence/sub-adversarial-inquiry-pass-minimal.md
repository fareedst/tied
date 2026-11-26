# Adversarial inquiry pass (manual, minimal depth)

**REQ:** REQ-PSEUDOCODE_AGENT_VOCABULARY
**phase:** pre_implementation
**depth_tier:** minimal
**gate_policy:** advisory
**blocking:** false

This is a manual structural pass. The integrated runner `tied_adversarial_inquiry_run` is not required at `minimal` depth. The pass checks the plan and CITDP against the proof boundaries the tracker names. It makes no runtime claim.

## Scope examined

- `PLAN.md`, `test-strategy.md`, and the draft CITDP in this working folder.
- The REQ record `REQ-PSEUDOCODE_AGENT_VOCABULARY` in `requirements.yaml` and `requirements/REQ-PSEUDOCODE_AGENT_VOCABULARY.yaml`.
- The change target, `tied-project/vocab/pseudocode-and-citdp.md`.

## Proof boundary: traceability_structure

- The REQ token is in the TIED index, its detail file exists, and the tracker `request` field matches it.
- The CITDP cites `REQ-PSEUDOCODE_AGENT_VOCABULARY` as new and the three existing tokens as touched. No token is cited that is absent from the indexes.
- Finding: none open.

## Proof boundary: pseudo_code_structure

- No pseudocode is changed by this plan. The sidecars are out of scope (non-goal in the CITDP).
- The plan's layout rule (canonical column-0, non-canonical flat-bulleted and comment-headed) does not require any sidecar to change in this REQ.
- Finding: none open.

## Proof boundary: semantic_fidelity

Counterexamples considered:

1. **Vocabulary raises coverage and is mistaken for better sidecars.** Handled: the plan and CITDP state that any rerun gain is attributable to the vocabulary change. Residual risk: recorded in `PLAN.md` Risks.
2. **A green `validate_vocab_index.rb` is read as proof of sidecar structure.** Handled: the index validator checks index and body parity only. `PLAN.md` says so explicitly.
3. **Non-canonical layouts keep passing `pseudocode_validate` after documentation.** Handled: stated as a known gap, with a follow-on REQ for fail-closed validation. Not closed by this REQ.
4. **An adopted verb is defined in the catalog but missing from the alphabetical index or preferred terms.** Handled: `test-strategy.md` requires all three places, checked by grep.
5. **The plan edits methodology-owned text (`tied-bundle/`).** Handled: `PLAN.md` ownership section and the `test-strategy.md` "No upstream edit" check.

Finding: none open. All five are handled by the plan or test strategy. Residual risks 1 and 3 are accepted and recorded.

## Proof boundary: executable_behavior

- No runtime behavior changes. The tests are the index validator and grep and `git status` checks in `test-strategy.md`.
- Finding: none. Not executed in this pass; they run at the build step.

## Proof boundary: human_decision

Decisions taken by the sponsor and recorded in `PLAN.md`: scope is glossary only (S1), adopt EMIT/SET/ASSERT/WRITE/LOG (S2), column-0 is canonical (S3).

Not decided, and carried as follow-ups: the validator REQ, the upstream LEAP proposal, and sidecar migration.

## Result

- Open findings: 0 blocking, 0 warn.
- Accepted residual risks: 2 (vocabulary-driven coverage rise; vacuous validate pass until the validator REQ lands).
- Recommendation: the pre_implementation gate may allow progression once the CITDP cites this file. Build-plan then proceeds to the vocabulary edits.
