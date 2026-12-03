# multi-language implementation

Glossary for **polyglot TIED clients**: one repo, one `tied-project/`, multiple **implementation spines**.

**Guide:** [multi-language-client-implementation.md](../docs/multi-language-client-implementation.md) · **REQ:** `[REQ-TIED_MULTI_LANGUAGE_CLIENT]`

---

## Terms

| Preferred term | Meaning |
| --- | --- |
| **implementation spine** | One language’s ARCH (layout) → IMPL → tests → code chain for a feature |
| **behavioral ARCH** | Language-agnostic contract ARCH (CLI, I/O, invariants); **no** `_RUBY` / `_GO` suffix |
| **language suffix** | `_RUBY`, `_GO`, … on per-language ARCH/IMPL tokens |
| **Voice** | Shared domain vocabulary under `tied-project/vocab/` |
| **parity class A** | REQ criterion every active language must test |
| **parity class B** | Optional language-only criterion |
| **parity class C** | Shared fixtures for cross-language equivalence |
| **multi-target disambiguation** | `REQ-*_MULTI_TARGET_*` = plural **CLI argv** targets, not polyglot repos |

---

## Relations

- **LEAP:** behavioral drift → REQ / behavioral ARCH first; language-only → language IMPL.
- **CITDP:** one working folder per feature; test strategy lists each spine.
- **Mode B:** per-language `test_path` ([adversarial-inquiry-client-checklist.md](../../docs/adversarial-inquiry-client-checklist.md)).