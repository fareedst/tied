# Multi-language client implementation

**Audience:** Sponsors, maintainers, and agents on a **TIED client** that hosts **more than one implementation language** in the same repository (for example Ruby + Go + TypeScript).

**Purpose:** Preserve **one intent stack** (Voice, REQ, behavioral ARCH) while running **parallel implementation spines** (per-language ARCH, IMPL, tests, code, operator docs). Composes with [vocabulary-layer-tied-leap-citdp.md](vocabulary-layer-tied-leap-citdp.md) and [client-development-index.md](client-development-index.md) (**Core seven** unchanged).

**Tokens:** `[REQ-TIED_MULTI_LANGUAGE_CLIENT]`, `[ARCH-TIED_MULTI_LANGUAGE_CLIENT_LAYOUT]`, `[IMPL-TIED_MULTI_LANGUAGE_CLIENT_GUIDE]`, `[PROC-MULTI_LANGUAGE_CLIENT]`

**Glossary:** [multi-language-implementation.md](../vocab/multi-language-implementation.md)

---

## When to adopt

- A second (or third) **implementation language** lands in an existing client repo.
- You need **behavioral parity** across languages but **native layout** per runtime.
- You already use `tied-project/vocab/` and want **Voice** shared across languages.

**Not for:** splitting product intent into duplicate REQ tokens per language; methodology changes under read-only `tied-bundle/`; CLI features named “multi-target” (plural argv) — see glossary **multi-target disambiguation**.

---

## Ownership matrix

| Layer | Shared (language-independent) | Per language |
| --- | --- | --- |
| **Voice** | `tied-project/vocab/*.md`, [routing.md](../../tied-project/vocab/routing.md) | Harness/runtime terms in client glossaries only |
| **REQ** | One token per observable behavior | Class B criteria; never duplicate REQ per language |
| **ARCH** | **Behavioral** contract (CLI, I/O, invariants) — token **without** language suffix | Layout, modules, native APIs — suffix `_RUBY`, `_GO`, `_TS`, … |
| **IMPL** | — | Full `essence_pseudocode` sidecar per `IMPL-*_{LANG}` |
| **Tests / code / docs** | Class C shared fixtures (optional) | Paths, harness commands, `S-nn` tags, operator doc sections |
| **CITDP / working** | One `tied-project/working/{REQ}/` per feature | `test-strategy.md` lists **each** spine: harness + Mode B `test_path` |

Keep **one** `tied-project/` tree. Never fork project YAML per language.

---

## Implementation spine

An **implementation spine** is one language’s chain:

`ARCH (layout) → IMPL → tests → code`

All spines for a feature hang from the same **REQ** and, when needed, a shared **behavioral ARCH**.

```mermaid
flowchart TB
  subgraph shared [LanguageIndependent]
    Vocab[tied_project_vocab]
    REQ[REQ]
    BehARCH[ARCH_behavioral_contract]
  end
  subgraph ruby [Ruby_spine]
    AR[ARCH_RUBY]
    IR[IMPL_RUBY]
    TR[tests]
  end
  subgraph go [Go_spine]
    AG[ARCH_GO]
    IG[IMPL_GO]
    TG[go_test]
  end
  subgraph ts [TypeScript_spine]
    AT[ARCH_TS]
    IT[IMPL_TS]
    TT[node_test]
  end
  Vocab --> REQ
  REQ --> BehARCH
  BehARCH --> AR --> IR --> TR
  BehARCH --> AG --> IG --> TG
  BehARCH --> AT --> IT --> TT
```

---

## Token naming

| Pattern | Example |
| --- | --- |
| Behavioral ARCH | `ARCH-CLN_ZIP_LIBRARY_LAYOUT` (semantics all languages must honor) |
| Per-language ARCH | `ARCH-CLN_ZIP_LIBRARY_LAYOUT_GO`, `ARCH-CLN_ZIP_LIBRARY_LAYOUT_TS` |
| Per-language IMPL | `IMPL-CLN_ZIP_LIBRARY_LOAD_RUBY`, `IMPL-CLN_ZIP_LIBRARY_LOAD_GO`, `IMPL-CLN_ZIP_LIBRARY_LOAD_TS` |
| Link parallel IMPLs | `related_decisions.composed_with` between language IMPLs |

**Language suffix:** `_RUBY`, `_GO`, `_TS`, … — stable, uppercase, one suffix per active spine.

---

## Repository layout (recommended)

| Language | Typical roots |
| --- | --- |
| Ruby | `lib/`, `test/` |
| Go | `go.mod` at repo root or `go/` subtree; `cmd/`, `internal/` |
| TypeScript | `ts/` subtree; `package.json`; `node:test` or project runner |
| Shared fixtures | `test/fixtures/`, `testdata/` (Class C) |

Session bootstrap: confirm `tied_config_get_base_path` points at **this** repo’s `tied-project/` (multi-root IDEs — see AGENTS.md).

---

## TDD and module validation

Run `[PROC-TIED_DEV_CYCLE]` **once per active spine**:

1. IMPL pseudo-code (language-scoped blocks; behavioral contracts stay language-agnostic in REQ / behavioral ARCH).
2. RED tests in that language only.
3. Code in that language only.
4. Composition tests **within** the spine (no cross-language unit binary).

**Parity** across languages uses **Class A** REQ criteria + optional **Class C** fixtures — not a single mixed test executable.

For **tri-spine** repos, run a **combined harness** (for example `scripts/verify-spines.sh`) that executes each spine’s suite sequentially and fails fast — still one test binary per language, not one mixed executable.

---

## Metric-aligned witnesses

When multiple spines must prove the same Class A behavior, align test **names** across languages:

| Spine | Convention |
| --- | --- |
| Ruby | `def test_<suffix>` in minitest |
| Go | `Test` + CamelCase derived from suffix; `// metric: <suffix>` |
| TypeScript | `test()` name derived from suffix; `// metric: <suffix>` |

Record the mapping in the feature `test-strategy.md` and IMPL `traceability.tests` per language.

---

## Parity classes

| Class | Meaning | Authoring |
| --- | --- | --- |
| **A (mandatory)** | Every active language must witness the criterion | REQ `satisfaction_criteria` with shared `metric` / `criterion_id`; each spine lists owning tests in IMPL `traceability` |
| **B (optional)** | Language-specific behavior | Extra criteria on REQ (tagged) or child REQ with `depends_on` |
| **C (equivalence)** | Shared inputs/outputs for cross-checks | Fixture paths in CITDP `test_plan` and working `test-strategy.md` |

Copy [multi-language-test-strategy.v1.template.md](../templates/multi-language-test-strategy.v1.template.md) into `tied-project/working/{REQ}/test-strategy.md` when a feature spans multiple spines.

---

## Polyglot slice order (recommended)

When adding spine *N+1* to an existing repo:

1. **Voice** — RECORD harness terms in client vocab.
2. **Language-scoped I/O ARCH** — when raw-byte or runtime-specific I/O parity matters (enroll `ARCH-*_ZIP_IO_{LANG}` before pruner RED).
3. **Scaffold** — layout ARCH/IMPL for the new suffix.
4. **Domain modules** — RED per spine.
5. **Class C fixtures** — shared bytes under `testdata/` or `test/fixtures/`.
6. **Operator docs** — README harness section.

**Wave A backfill:** before starting spine *N+1*, enroll **all** `*_{LANG}` tokens for spine *N* in TIED indexes (not only code comments).

---

## LEAP rules

| Drift kind | Elevate first |
| --- | --- |
| Observable behavior (all languages) | **REQ**, then **behavioral ARCH** if structural |
| Language-specific optimization | Language-scoped **IMPL** only |
| Renamed product concept | **Vocabulary** RECORD, then REQ criterion text if user-visible |

Do not LEAP in code without updating the **language-scoped IMPL** (and shared layers when behavior changed).

---

## Checklist hooks

| Step | Polyglot action |
| --- | --- |
| `impact-discovery` | List **active spines**, suffixes, and tokens touched per language; confirm prior-spine indexes complete before RED on the next spine |
| `sub-discover-related-impls` | Shared REQ pulls in **all** language IMPLs |
| Mode B inquiry | One run per language `test_path` — see [adversarial-inquiry-client-checklist.md](../../docs/adversarial-inquiry-client-checklist.md) § C |
| `tied_verify` | Document per-spine commands or combined harness in working evidence |

---

## Anti-patterns

- Duplicate REQ per language for the same behavior.
- Language-specific jargon in shared behavioral ARCH decision text.
- One IMPL with `traceability.tests` mixing Ruby and Go paths without suffix tokens.
- Language ARCH/IMPL documented only in **source comments** without TIED index enrollment.
- Starting spine *N+1* RED before spine *N* `*_{LANG}` tokens are enrolled (**Wave A** gap).
- ZIP or pruner parity work before a **language-scoped ZIP I/O ARCH** exists when runtimes differ on compression.
- Editing methodology YAML under `tied-bundle/` (read-only in clients).
- Confusing **multi-target CLI options** (`REQ-*_MULTI_TARGET_*`) with **polyglot repo** posture.

---

## Worked example (tri-spine pilot — cln-zip)

The pilot client [cln-zip](https://github.com/fareedst/cln-zip) hosts a **tri-spine** posture under `[REQ-TIED_MULTI_LANGUAGE_CLIENT]`:

| Spine | Roots | Harness |
| --- | --- | --- |
| Ruby (primary) | `lib/`, `test/` | `ruby test/*_test.rb` |
| Go | `go/` module | `(cd go && go test ./...)` |
| TypeScript | `ts/` | `(cd ts && npm test)` |

Shared Class C fixtures live under `testdata/archives/`. Operators run **`scripts/verify-spines.sh`** (fail-fast across spines) before merge on macOS.

Product intent stays in shared `REQ-CLN_ZIP_*` tokens; per-language layout uses `*_RUBY`, `*_GO`, `*_TS` ARCH/IMPL. CLI plural argv is `REQ-CLN_ZIP_MULTI_TARGET_OPTIONS` — unrelated to polyglot layout.

Client vocabulary: `tied-project/vocab/multi-language-implementation.md` after `tied-install --refresh`.

---

## Appendix — Wave B (optional `*_RUBY` rename)

Brownfield clients may have shipped **unsuffixed** Ruby ARCH/IMPL before Go or TypeScript landed. **Wave B** is an optional LEAP rename to `*_RUBY` while keeping behavioral ARCH unsuffixed. It is **not** required for tri-spine success and should not block a new spine.

---

## Self-check

- [ ] Exactly one REQ per behavior; suffixes only on ARCH/IMPL where layout differs.
- [ ] Class A criteria named in every active spine’s test strategy.
- [ ] `composed_with` links parallel IMPLs witnessing the same REQ.
- [ ] Combined harness documented in feature `test-strategy.md` when multiple spines are active.
- [ ] PRELOAD [multi-language-implementation.md](../vocab/multi-language-implementation.md) before editing polyglot TIED or source.