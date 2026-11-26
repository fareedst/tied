# PLAN — DOC-GOOGLE-EGM-ELEPHANT-GOLDFISH-COMPARISON (refine pass 1)

**Prompt type:** external-service-comparison (outreach only; no TIED REQ/ARCH/IMPL minted)
**Source (this pass):** https://egm.dev/ (landing page, read-only fetch, HTTP 200, 2026-11-26)
**Prior source:** https://github.com/google/elephant-goldfish-model (already analysed 2026-11-07)
**Decision (user, 2026-11-26):** update the existing EGM comparison rather than create a parallel doc.

## Distinct from

| Sibling | Scope relationship |
| --- | --- |
| [Google Agent Skills](../../../docs/comparisons/google-agent-skills-vs-tied-agent-management.md) | Skill release engineering at Google; not the EGM plugin |
| [Persante SDD × TIED](../../../docs/comparisons/persante-sdd-skills-vs-tied-agent-management.md) | Wiki `spec.md` contract; different SDD surface |
| [Traefik harness/platform × TIED](../../../docs/comparisons/traefik-harness-platform-vs-tied-agent-management.md) | Fleet seam; not EGM |

No scope duplication: this pass only adds the egm.dev landing-page claims (install hosts, drift skill, method credit) to the existing EGM analysis. Repo-level architecture claims stay as they were.

## Steps

1. Create DOC folder with PLAN, tracker, evidence receipt.
2. Wave 1 stub: `docs/comparisons/google-egm-elephant-goldfish.md` (link + TL;DR paraphrase; "Why this file has no article body" section).
3. Wave 2: refresh `docs/comparisons/google-egm-elephant-goldfish-vs-tied-agent-management.md` (source URL row, date, site-level claims, link to Wave 1 stub).
4. `.gitignore` allowlist for the new Wave 1 stub (done).
5. Verify: stub marker, `## ` section count, relative links resolve, no pasted vendor prose.

## Limits

- egm.dev sub-pages (`/guide`, `/skills`, `/install`, `/getting-started`, skill pages) were **not** read in this pass. Site claims are from the landing page only.
- No target-repo tests run; no vendor code executed.
