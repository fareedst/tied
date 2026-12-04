# Multi-language implementation (canonical)

**Scope:** TIED methodology terms for **polyglot client repositories** (multiple implementation languages in one repo). Canonical source lives in `tied-project/vocab/`; clients receive a read-only snapshot under `tied-bundle/vocab/` via `tied-install.sh`. Not for CLI **multi-target** argv features.

**Traceability:** [REQ-TIED_MULTI_LANGUAGE_CLIENT](../requirements/REQ-TIED_MULTI_LANGUAGE_CLIENT.yaml) · [REQ-TIED_MULTI_LANGUAGE_CLIENT_DOGFOOD](../requirements/REQ-TIED_MULTI_LANGUAGE_CLIENT_DOGFOOD.yaml) · [ARCH-TIED_MULTI_LANGUAGE_CLIENT_LAYOUT](../architecture-decisions/ARCH-TIED_MULTI_LANGUAGE_CLIENT_LAYOUT.yaml) · [IMPL-TIED_MULTI_LANGUAGE_CLIENT_GUIDE](../implementation-decisions/IMPL-TIED_MULTI_LANGUAGE_CLIENT_GUIDE.yaml)

**See also:** [`routing.md`](routing.md) · [`domain-references.md`](domain-references.md) · [`pseudocode-and-citdp.md`](pseudocode-and-citdp.md) · [`../../tied-bundle/docs/multi-language-client-implementation.md`](../../tied-bundle/docs/multi-language-client-implementation.md)

---

## Preferred terms vs synonyms

| Preferred | Avoid | Notes |
| --- | --- | --- |
| **implementation spine** | language fork, duplicate REQ | One language’s ARCH (layout) → IMPL → tests → code chain for a feature |
| **behavioral ARCH** | layout ARCH (alone) | Language-agnostic contract ARCH (CLI, I/O, invariants); **no** `_RUBY` / `_GO` / `_TS` suffix |
| **language suffix** | language tag | `_RUBY`, `_GO`, `_TS`, … on per-language ARCH/IMPL tokens |
| **_TS** | TypeScript tag | TypeScript implementation spine suffix on ARCH/IMPL tokens |
| **Wave A backfill** | comments-only tokens | Enroll all `*_{LANG}` ARCH/IMPL in TIED indexes before RED on the next spine |
| **Wave B** | ruby rename | Optional brownfield unsuffixed Ruby IMPL → `*_RUBY`; behavioral ARCH often **unsuffixed** |
| **verify-spines** | verify-both | Combined harness script (for example `scripts/verify-spines.sh`) running each spine sequentially |
| **tri-spine** | triple stack | Three active implementation spines in one client repo (pilot: Ruby + Go + TypeScript) |
| **metric-aligned witness** | ad hoc test name | Per-spine test cites Ruby `test_*` suffix via `// metric:` (Go/TypeScript) or equivalent |
| **Voice** | per-language vocab | Shared domain vocabulary under `tied-project/vocab/` |
| **parity class A** | mandatory parity | REQ criterion every active language must test |
| **parity class B** | optional parity | Optional language-only criterion |
| **parity class C** | shared fixture parity | Shared fixtures for cross-language equivalence |
| **multi-target disambiguation** | polyglot multi-target | `REQ-*_MULTI_TARGET_*` = plural **CLI argv** targets, not polyglot repos |

---

## Relations

- **LEAP:** behavioral drift → REQ / behavioral ARCH first; language-only → language IMPL.
- **CITDP:** one working folder per feature; test strategy lists each spine.
- **Mode B:** per-language `test_path` ([adversarial-inquiry-client-checklist.md](../../docs/adversarial-inquiry-client-checklist.md)).

## Alphabetical index

| Term | Section |
| --- | --- |
| behavioral ARCH | Preferred terms vs synonyms |
| implementation spine | Preferred terms vs synonyms |
| language suffix | Preferred terms vs synonyms |
| metric-aligned witness | Preferred terms vs synonyms |
| multi-target disambiguation | Preferred terms vs synonyms |
| parity class A | Preferred terms vs synonyms |
| parity class B | Preferred terms vs synonyms |
| parity class C | Preferred terms vs synonyms |
| tri-spine | Preferred terms vs synonyms |
| verify-spines | Preferred terms vs synonyms |
| Voice | Preferred terms vs synonyms |
| Wave A backfill | Preferred terms vs synonyms |
| Wave B | Preferred terms vs synonyms |