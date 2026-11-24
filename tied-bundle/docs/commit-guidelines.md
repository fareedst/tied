# Commit message guidelines (TIED projects)

**Canonical source:** `tied-bundle/docs/commit-guidelines.md` in the TIED repository. `tied-install.sh` installs it into a project's `tied-bundle/docs/` when the file is missing.

**Full process:** [PROC-COMMIT_MESSAGES](processes.md) and [PROC-RELEASE](processes.md) in [processes.md](processes.md).

## Rules

- **Format:** `<type>(<scope>): <subject>`, a blank line, the body, a blank line, then the footer.
- **Subject:** 50 characters or fewer. Imperative, present tense. Lowercase first word. No trailing period.
- **Body and footer lines:** 100 characters or fewer.
- **Scope:** the area affected (for example `tied`, `docs`, `tests`, `ui`, `features`). Recommended, not required. Use `tied` for TIED work. Projects may define their own scopes; see § PROC-COMMIT_MESSAGES in processes.md.

## Types

| Type | Use for |
|------|--------|
| build | Build system or external dependencies |
| ci | CI configuration and scripts |
| chore | Repo maintenance, no code or docs change |
| docs | Documentation only |
| feat | A new feature |
| fix | A bug fix |
| perf | Performance improvement |
| refactor | Code change that neither fixes a bug nor adds a feature |
| style | Formatting or whitespace; no meaning change |
| test | Adding or correcting tests |

## Footer and special forms

- **Revert:** header `revert: ` plus the original header. Body: `This reverts commit <hash>.`
- **Breaking change:** `BREAKING CHANGE:` followed by the description of the break.
- **Issue link:** `Closes #123` or `Fixes #123`.
- **TIED traceability:** optionally cite `REQ-*`, `ARCH-*`, or `IMPL-*` tokens in the body or footer.

## Release versioning ([PROC-RELEASE](processes.md))

- **Major:** breaking changes.
- **Minor:** new features.
- **Patch:** bug fixes.
- **Build:** development builds.
