# Session handoff: readme-documentation-principles

## Plan execution steps

- [x] Release highlights cut to a CHANGELOG 4.3.0 link
- [x] Duplicate "Store workspace build" subsection removed; zsh note folded into TIED source repository setup
- [x] Broken `#manual-mcp-acceptance` anchors repointed to `#2-optionally-enable-the-mcp-server`
- [x] H4 headings under Getting started and Primary implementation repository demoted to H3
- [x] Stray blank-line gaps removed
- [x] Figure captions added before both Mermaid blocks and the Claude approval-menu block
- [x] Historical Phase 4b note dropped from Tooling and scripts
- [x] `[tied-install.sh](...)` path-text link made a code-styled link
- [ ] Path-only link text for `tools/bootstrap/README.md` (8 occurrences) not changed
- [ ] Section "Context" openers: TIED source, Getting started and Primary sections already open with a purpose sentence; no change made

## Verification

- Anchor check (node, one-off): no broken `#anchor` links in README.md.
- `lintStaleLayoutReferences('.', {roots:['README.md']})`: no findings.
- `git diff --stat -- README.md`: 21 insertions, 40 deletions.
- Not run: the full six-question self-check and any commit. Nothing committed.
