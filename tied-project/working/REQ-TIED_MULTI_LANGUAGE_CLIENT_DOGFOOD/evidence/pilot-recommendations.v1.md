# Pilot recommendations — cln-zip tri-spine (draft for build-plan)

**Source:** Read-only synthesis from cln-zip (2026-12-04). **Maps to:** PLAN feedback clusters FB-C01–C06.

**Pilot repo:** `github.com/fareedst/cln-zip` (local: `/Users/fareed/Documents/dev/ruby/cln-zip`).

---

## Summary

cln-zip is the first TIED client to implement **one REQ intent stack** across **three implementation spines** (Ruby, Go, TypeScript) using inherited `[REQ-TIED_MULTI_LANGUAGE_CLIENT]`. The store guide is **behind** the pilot: it still describes Go as planned. The pilot validated harness, metric, sequencing, and brownfield pseudo-code patterns that should become **store-default guidance**, with Kaizen receipts per cluster.

---

## FB-C01 — Guide staleness (tri-spine worked example)

**Observation:** Store `multi-language-client-implementation.md` § worked example (lines ~154–158) says Ruby primary and Go planned. Client README and `docs/PROJECT_OVERVIEW.md` document `go/`, `ts/`, and tri-spine harness.

**Recommendation:** Replace worked example with neutral **pilot client** tri-spine layout (`lib/` + `test/`, `go/`, `ts/`), link GitHub repo, cite `verify-spines` without local `file://` paths in bundle.

**Evidence:**

- `cln-zip/README.md` — Multi-language experiment section
- Store guide stale section — `tied-bundle/docs/multi-language-client-implementation.md`

---

## FB-C02 — Harness and Class C

**Observation:** `scripts/verify-spines.sh` runs Ruby minitest files then `go test ./...` then `npm test` under `ts/` fail-fast. Class C archives live under `testdata/archives/` shared across spines.

**Recommendation:** Guide + `multi-language-test-strategy.v1.template.md` mandate a **combined harness script** pattern and Class C path table per language.

**Evidence:**

- `cln-zip/scripts/verify-spines.sh`
- `cln-zip/testdata/archives/`
- `REQ-CLN_ZIP_TS_SPINE/PLAN.md` verification battery

---

## FB-C03 — Metric-aligned witnesses

**Observation:** Go and TypeScript spines document Ruby `def test_*` parity using `// metric: <suffix>` comments and derived `Test*` / `test()` names (see GO/TS PLANS).

**Recommendation:** Add guide subsection **metric-aligned witnesses** with Ruby ↔ Go ↔ TS naming rules.

**Evidence:**

- `cln-zip/tied-project/working/REQ-CLN_ZIP_GO_SPINE/PLAN.md` (metric alignment)
- `cln-zip/tied-project/working/REQ-CLN_ZIP_TS_SPINE/PLAN.md` § Lessons

---

## FB-C04 — Spine sequencing and Wave A backfill

**Observation:** TypeScript spine was blocked until **Go Wave A** enrolled all `*_GO` ARCH/IMPL in TIED indexes (partial `*_GO` existed only in code comments). Slice order: vocab → ZIP I/O ARCH → scaffold → domain → Class C → docs.

**Recommendation:** Add checklist **impact-discovery** bullet: list active spines; require full language token enrollment before next spine RED; document slice order in guide § checklist hooks.

**Evidence:**

- `cln-zip/tied-project/working/REQ-CLN_ZIP_TS_SPINE/PLAN.md` § Lessons (partial Go TIED)
- `go-tied-wave-a-backfill` slug in TS PLAN build sequencing

---

## FB-C05 — Brownfield pseudo-code per spine

**Observation:** `REQ-CLN_ZIP_TS_IMPL_PSEUDOCODE_BACKFILL` LEAP’d shipped TypeScript into full `essence_pseudocode` sidecars with three-way test block-leads; product RED skipped for logic already green.

**Recommendation:** Add polyglot pointer under pseudocode guide **Track C** — per-language IMPL sidecars; brownfield checklist may skip product unit-test-red when scope is pseudo-code + comment alignment only.

**Evidence:**

- `cln-zip/tied-project/working/REQ-CLN_ZIP_TS_IMPL_PSEUDOCODE_BACKFILL/PLAN.md`

---

## FB-C07 — ZIP I/O ARCH before pruner (slice order)

**Observation:** Go and TypeScript spines added dedicated `ARCH-CLN_ZIP_ZIP_IO_{GO,TS}` before pruner RED because default ZIP writers recompress; Ruby uses raw entry copy.

**Recommendation:** Guide lists **I/O parity ARCH** early in polyglot slice order (after vocab, before domain pruner tests).

**Evidence:**

- `cln-zip/tied-project/working/REQ-CLN_ZIP_GO_SPINE/PLAN.md` (ZIP I/O ARCH)
- `cln-zip/tied-project/working/REQ-CLN_ZIP_TS_SPINE/PLAN.md`

*(May be merged into FB-C04 feedback body; guide must still mention explicitly.)*

---

## FB-C06 — Wave B optional `*_RUBY` rename

**Observation:** `REQ-CLN_ZIP_RUBY_SUFFIX_WAVE_B` migrates unsuffixed Ruby IMPL → `*_RUBY` after Go landed; behavioral ARCH stays unsuffixed.

**Recommendation:** Guide appendix — Wave B is **optional** brownfield hygiene, not required for tri-spine success.

**Evidence:**

- `cln-zip/tied-project/working/REQ-CLN_ZIP_RUBY_SUFFIX_WAVE_B/PLAN.md`
- Client vocab **Wave B** row

---

## Store actions checklist (build-plan)

| Cluster | Methodology file(s) | Feedback upstream |
| --- | --- | --- |
| C01 | `multi-language-client-implementation.md` | Yes |
| C02 | guide + test-strategy template | Yes |
| C03 | guide | Yes |
| C04 | guide + agent checklist / impact-discovery | Yes |
| C05 | `pseudocode-writing-and-validation.md` | Yes |
| C06 | guide appendix | Optional |
| C07 | guide slice order / anti-pattern | Optional (or merged into C04) |

## Glossary note (pass 2)

Store **`tied-project/vocab/multi-language-implementation.md`** currently lacks tri-spine / `_TS` rows that exist on the cln-zip client vocab. Build-plan merges pilot terms into **project vocab**; linked `tied-bundle/vocab/` stub unchanged in behavior.