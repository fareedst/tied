# P1 shipped audit — Sponsor and skills

**Track:** `@build-plan` P1b · **Baseline:** `aa31f817` · **Verdict:** **COMPLETE**

**Gate:** All Sponsor and skills rows with `priority=P1` must be `shipped` (harness catalogs + workflow hub + EDPC exemplars + P1 perspective rows).

**Enforcement:** `assertSponsorSkillsP1Shipped` · `assertP1PerspectiveHeadings` · tests **P1-S2**, **P1-S3** in `visualization-report-backlog-validate.test.mjs`

---

## Summary

| Metric | Value |
| --- | --- |
| P1 rows (Sponsor/skills) | 26 |
| `shipped` | 26 |
| `partial` | 0 |

---

## EDPC exemplar refresh (VRB-P1-03)

| Artifact | Baseline | Notes |
| --- | --- | --- |
| `tied-project-corpus-map.md` | `aa31f817` | Evidence tier header |
| `code-to-token-map.md` | `aa31f817` | VRB validator row |
| `docs/stdd-workflows.md` | `aa31f817` | Hub baseline aligned |

**Result:** `node --test tools/bootstrap/lib/visualization-report-backlog-validate.test.mjs` pass (includes P1-S3).