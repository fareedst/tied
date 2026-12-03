# Multi-language client implementation

**Audience:** Sponsors, maintainers, and agents on a **TIED client** that hosts **more than one implementation language** in the same repository (for example Ruby + Go).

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
| **ARCH** | **Behavioral** contract (CLI, I/O, invariants) — token **without** language suffix | Layout, modules, native APIs — suffix `_RUBY`, `_GO`, … |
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
  Vocab --> REQ
  REQ --> BehARCH
  BehARCH --> AR --> IR --> TR
  BehARCH --> AG --> IG --> TG
```

---

## Token naming

| Pattern | Example |
| --- | --- |
| Behavioral ARCH | `ARCH-CLN_ZIP_LIBRARY_LAYOUT` (semantics all languages must honor) |
| Per-language ARCH | `ARCH-CLN_ZIP_LIBRARY_LAYOUT_GO` |
| Per-language IMPL | `IMPL-CLN_ZIP_LIBRARY_LOAD_RUBY`, `IMPL-CLN_ZIP_LIBRARY_LOAD_GO` |
| Link parallel IMPLs | `related_decisions.composed_with` between language IMPLs |

**Language suffix:** `_RUBY`, `_GO`, … — stable, uppercase, one suffix per active spine.

---

## Repository layout (recommended)

| Language | Typical roots |
| --- | --- |
| Ruby | `lib/`, `test/` |
| Go | `go.mod` at repo root or `go/` subtree; `cmd/`, `internal/` |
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

---

## Parity classes

| Class | Meaning | Authoring |
| --- | --- | --- |
| **A (mandatory)** | Every active language must witness the criterion | REQ `satisfaction_criteria` with shared `metric` / `criterion_id`; each spine lists owning tests in IMPL `traceability` |
| **B (optional)** | Language-specific behavior | Extra criteria on REQ (tagged) or child REQ with `depends_on` |
| **C (equivalence)** | Shared inputs/outputs for cross-checks | Fixture paths in CITDP `test_plan` and working `test-strategy.md` |

Copy [multi-language-test-strategy.v1.template.md](../templates/multi-language-test-strategy.v1.template.md) into `tied-project/working/{REQ}/test-strategy.md` when a feature spans multiple spines.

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
| `impact-discovery` | List **active spines** and tokens touched per language |
| `sub-discover-related-impls` | Shared REQ pulls in **all** language IMPLs |
| Mode B inquiry | One run per language `test_path` — see [adversarial-inquiry-client-checklist.md](../../docs/adversarial-inquiry-client-checklist.md) § C |
| `tied_verify` | Document per-spine commands or combined manifest in working evidence |

---

## Anti-patterns

- Duplicate REQ per language for the same behavior.
- Language-specific jargon in shared behavioral ARCH decision text.
- One IMPL with `traceability.tests` mixing Ruby and Go paths without suffix tokens.
- Editing methodology YAML under `tied-bundle/` (read-only in clients).
- Confusing **multi-target CLI options** (`REQ-*_MULTI_TARGET_*`) with **polyglot repo** posture.

---

## Worked example (cln-zip, illustrative)

Ruby is primary; Go is planned. For library API intent, see client `REQ-CLN_ZIP_LIBRARY_API`: shared REQ and behavioral layout ARCH; future Go adds `*_GO` ARCH/IMPL and `go test` paths. CLI plural argv is `REQ-CLN_ZIP_MULTI_TARGET_OPTIONS` — unrelated to polyglot layout.

Pilot enrollment: client `tied-project/vocab/multi-language-implementation.md` after `tied-install --refresh` (follow-on, not store close-out).

---

## Self-check

- [ ] Exactly one REQ per behavior; suffixes only on ARCH/IMPL where layout differs.
- [ ] Class A criteria named in every active spine’s test strategy.
- [ ] `composed_with` links parallel IMPLs witnessing the same REQ.
- [ ] PRELOAD [multi-language-implementation.md](../vocab/multi-language-implementation.md) before editing polyglot TIED or source.