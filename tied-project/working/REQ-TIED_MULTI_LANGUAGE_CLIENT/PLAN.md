# [REQ-TIED_MULTI_LANGUAGE_CLIENT] Multi-language client implementation — refined plan

**Status:** Refined (2026-12-03, pass 2). **Source:** add-feature intake → `@refine-plan` (×2).

**Primary deliverable (target):** [`tied-bundle/docs/multi-language-client-implementation.md`](../../../tied-bundle/docs/multi-language-client-implementation.md)

**Pilot client (consumer, post-refresh):** [cln-zip](file:///Users/fareed/Documents/dev/ruby/cln-zip) — Ruby primary; Go cohabitation planned (no `go.mod` yet).

**Composes with:** [vocabulary-layer-tied-leap-citdp.md](../../../tied-bundle/docs/vocabulary-layer-tied-leap-citdp.md), [client-development-index.md](../../../tied-bundle/docs/client-development-index.md), [adversarial-inquiry-client-checklist.md](../../../docs/adversarial-inquiry-client-checklist.md).

**Runtime boundary (store feature):** Methodology docs, vocab, PROC, manifest gate, contract tests — **no** cln-zip product code in this REQ close-out. Pilot enrollment is a **follow-on** after `tied-install --refresh` on cln-zip.

---

## Refine — RESOLVE and depth

| Field | Value |
| --- | --- |
| `profile_depth` / `depth_tier` | **minimal** |
| `gate_policy` | **advisory** |
| Adversarial inquiry | **not_applicable** at store build — inherited guide + bootstrap contracts (parity with doc-only methodology features) |
| Sponsor intent | Extend single-implementation TIED posture to **polyglot repos**: share Voice (vocab) and REQ; parallel per-language ARCH/IMPL/tests/code/docs; **explicit parity classes** |
| **Locked arch model** | Shared REQ + shared **behavioral** ARCH (language-agnostic semantics); per-language ARCH/IMPL with `_RUBY`, `_GO`, … suffixes |
| **Locked parity policy** | Class A mandatory shared criteria; Class B optional per-language; Class C shared fixtures for equivalence |
| **Reversible defaults** | Language suffix `_RUBY` / `_GO`; behavioral ARCH token pattern `ARCH-{PRODUCT}_{FEATURE}_CONTRACT` |
| **Costly choice (defer)** | MCP multi-language source graph; unified `tied_verify` matrix across harnesses; mandatory checklist slug blocking verification |

### Jev / plan-process adjuncts

- **Jev plan-skills adjunct:** skipped — no credential or high-risk MCP surface in store build.
- **Plan process tools adjunct:** skipped — scope is bundle docs, PROC, manifest verify, static contracts.

### RESOLVE charter (names only)

| Term | Meaning |
| --- | --- |
| **implementation spine** | One language’s ARCH → IMPL → tests → code chain for a feature |
| **behavioral ARCH** | Language-agnostic contract ARCH (CLI, I/O, invariants) — no suffix |
| **language suffix** | Token suffix `_RUBY`, `_GO`, … on per-language ARCH/IMPL |
| **parity class A** | REQ `satisfaction_criteria` witnessed by **every** active language test owner |
| **parity class B** | Language-only criteria (child REQ or tagged criterion) |
| **parity class C** | Shared fixtures (`test/fixtures/`, `testdata/`) for cross-language equivalence |
| **Voice** | Client domain vocabulary under `tied-project/vocab/` — shared across languages |

---

## Intent

Ship an **inherited client guide** and glossary so TIED agents and sponsors can cohabit multiple implementation languages in **one repo** and **one** `tied-project/` tree without forking REQ intent or vocabulary.

```mermaid
flowchart TB
  subgraph shared [LanguageIndependent]
    Vocab[tied_project_vocab]
    REQ[REQ_tokens]
    BehARCH[ARCH_behavioral_contract]
    CITDP[CITDP_per_feature]
  end
  subgraph ruby [Ruby_spine]
    AR[ARCH_RUBY]
    IR[IMPL_RUBY]
    TR[test_rb]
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
  REQ -->|"parity A"| TR
  REQ -->|"parity A"| TG
```

---

## TIED stack (mint at build-plan)

| Layer | Token |
| --- | --- |
| REQ | **REQ-TIED_MULTI_LANGUAGE_CLIENT** |
| ARCH | **ARCH-TIED_MULTI_LANGUAGE_CLIENT_LAYOUT** — shared vs per-language ownership, single `tied-project/` |
| IMPL | **IMPL-TIED_MULTI_LANGUAGE_CLIENT_GUIDE** — bundle paths, manifest enrollment, verify hook, tests |
| PROC | **[PROC-MULTI_LANGUAGE_CLIENT]** — subsection in `tied-bundle/docs/processes.md` |

**Cross-refs:** [REQ-TIED_QMM_METHODOLOGY_CLIENT_RESOURCES], [REQ-MODULE_VALIDATION], [REQ-TIED_SETUP], [PROC-VOCABULARY_INDEX], [PROC-LEAP], [PROC-AGENT_REQ_CHECKLIST].

---

## Ownership matrix (frozen for guide)

| Layer | Shared | Per language |
| --- | --- | --- |
| Voice / vocab | `tied-project/vocab/*.md`, routing | Runtime harness terms in client glossaries only |
| REQ | One token per observable behavior | Class B criteria; never duplicate REQ per language |
| ARCH | Behavioral contract (no suffix) | Layout, native modules, hooks |
| IMPL | — | Full pseudo-code sidecar per `IMPL-*_{LANG}` |
| Tests / code / operator docs | Class C fixtures (optional) | Paths, harness, `S-nn` tags |
| CITDP / working | One `working/{REQ}/` per feature | `test-strategy.md` lists each harness + inquiry `test_path` |

---

## Guide sections (target `multi-language-client-implementation.md`)

1. Purpose, audience, relation to Core seven
2. When to adopt (second language landing, polyglot brownfield)
3. Ownership matrix (above)
4. Token naming and `composed_with` between language IMPLs
5. Repository layout patterns (Ruby `lib/` + `test/`; Go module at root or subtree)
6. TDD and module validation per spine; parity via fixtures not mixed binaries
7. LEAP elevation rules (behavior → REQ/behavioral ARCH; optimization → language IMPL)
8. Parity classes A / B / C with REQ authoring examples
9. Checklist hooks: impact-discovery spines, Mode B per language, `tied_verify` documentation
10. Anti-patterns
11. cln-zip worked example (reference only — paths in pilot vocab)

---

## Supporting artifacts

| Artifact | Role |
| --- | --- |
| `tied-bundle/vocab/multi-language-implementation.md` | Glossary |
| `tied-project/vocab/routing.md` + `tied-bundle/vocab/routing.md` | PRELOAD keywords |
| `client-development-index.md` | Scenario: **Polyglot repo / second implementation language** |
| `tied-bundle/templates/multi-language-test-strategy.v1.template.md` | Per-feature test-strategy template (shipped in manifest) |
| `tools/bootstrap/manifest.json` | `DOCS_TO_COPY` + `MULTI_LANGUAGE_CLIENT_METHODOLOGY_REQUIRED_FILES` |
| `tools/bootstrap/lib/verify.mjs` | `verifyMultiLanguageClientMethodology` (mirror QMM pattern) |

### Frozen manifest rows (build-plan)

**`DOCS_TO_COPY`** — add:

```text
multi-language-client-implementation.md
```

**`MULTI_LANGUAGE_CLIENT_METHODOLOGY_REQUIRED_FILES`** — initial fleet list:

```json
[
  "docs/multi-language-client-implementation.md",
  "vocab/multi-language-implementation.md",
  "requirements/REQ-TIED_MULTI_LANGUAGE_CLIENT.yaml",
  "architecture-decisions/ARCH-TIED_MULTI_LANGUAGE_CLIENT_LAYOUT.yaml",
  "implementation-decisions/IMPL-TIED_MULTI_LANGUAGE_CLIENT_GUIDE.yaml",
  "implementation-decisions/IMPL-TIED_MULTI_LANGUAGE_CLIENT_GUIDE-pseudocode.md"
]
```

Promotion: copy store `tied-project/{requirements,architecture-decisions,implementation-decisions}/` detail files into `tied-bundle/` on build (same pattern as [promote-qmm-phase1-bundle.mjs](../../../tools/bootstrap/scripts/promote-qmm-phase1-bundle.mjs) or inline in build-plan if scope stays small).

**Out of scope (phase 1):** MCP `tied_source_graph` multi-language; schema fields beyond existing `traceability.tests`; cln-zip Go implementation REQ.

---

## Worked example — cln-zip + Go (illustrative, not minted in store REQ)

When Go lands for an existing Ruby feature, **do not** fork REQ. Illustration for [REQ-CLN_ZIP_LIBRARY_API](file:///Users/fareed/Documents/dev/ruby/cln-zip/tied-project/requirements/REQ-CLN_ZIP_LIBRARY_API.yaml):

| Layer | Ruby (exists) | Go (future) |
| --- | --- | --- |
| REQ | `REQ-CLN_ZIP_LIBRARY_API` | *(same)* |
| Behavioral ARCH | `ARCH-CLN_ZIP_LIBRARY_LAYOUT` (contract) | *(same)* |
| Layout ARCH | `ARCH-CLN_ZIP_LIBRARY_LAYOUT` | `ARCH-CLN_ZIP_LIBRARY_LAYOUT_GO` |
| IMPL | `IMPL-CLN_ZIP_LIBRARY_LOAD`, … | `IMPL-CLN_ZIP_LIBRARY_LOAD_GO`, … |
| Tests | `test/library_load_test.rb` | `internal/clnzip/library_load_test.go` |
| Pseudo-code | Language-agnostic blocks in Ruby IMPL sidecars for **behavior**; Go IMPL sidecars for **native layout** |

`related_decisions.composed_with` links `IMPL-CLN_ZIP_LIBRARY_LOAD` ↔ `IMPL-CLN_ZIP_LIBRARY_LOAD_GO`.

**Parity class A** criteria (example): public load order exposes `EntryClassifier`, `RewritePlan.build`, hook contract — both harnesses must witness the same REQ `satisfaction_criteria` ids.

**Glossary disambiguation:** `REQ-CLN_ZIP_MULTI_TARGET_OPTIONS` = plural **CLI argv** targets, not polyglot repo posture.

---

## cln-zip pilot (follow-on, not this close-out)

After store refresh on cln-zip:

1. `tied-project/vocab/multi-language-implementation.md` — repo paths, harness commands
2. `docs/PROJECT_OVERVIEW.md` — polyglot row in TIED mirror table
3. `REQ-CLN_ZIP_GO_COHABITATION` only when Go code lands — **not** `REQ-CLN_ZIP_MULTI_TARGET_OPTIONS` (CLI plural argv)

---

## Build-plan execution order

1. **RED:** `verify.test.mjs` + `brownfield-client-doc-stack-contract.test.ts` (+ `documentation-principles-doc.test.mjs` pattern for `DOCS_TO_COPY` if separate test added)
2. **GREEN docs:** guide, glossary, template, PROC paragraph, index + routing rows
3. **Mint store** REQ/ARCH/IMPL + pseudocode; promote copies under `tied-bundle/` per manifest list
4. **GREEN manifest:** `DOCS_TO_COPY`, `MULTI_LANGUAGE_CLIENT_METHODOLOGY_REQUIRED_FILES`; `verifyMultiLanguageClientMethodology`; wire `bootstrap.mjs` / `verify-store.mjs`
5. **Validate:** `tied_validate_consistency`; dogfood optional `tied-install --refresh` on temp client
6. **Close-out:** persist `tied-project/citdp/CITDP-REQ-TIED_MULTI_LANGUAGE_CLIENT.yaml`

---

## Risks

| ID | Risk | Tier | Mitigation |
| --- | --- | --- | --- |
| R-001 | Token proliferation / wrong-language IMPL edits | Reversible | Suffix convention; impact-discovery spine list |
| R-002 | Parity drift without Class C fixtures | Costly | Guide mandates Class A criteria + optional Class C in CITDP |
| R-003 | Agents confuse multi-target CLI REQ with polyglot | Reversible | Glossary disambiguation; cln-zip example |
| R-004 | Wrong `TIED_BASE_PATH` in multi-root IDE | Costly | Existing AGENTS.md warning; guide § session bootstrap |
| R-005 | Fleet clients missing guide after partial install | Reversible | Manifest gate like QMM |

---

## Handoff

**plan_phase:** `pre-implementation`

**Do next:** `@build-plan` on `tied-project/working/REQ-TIED_MULTI_LANGUAGE_CLIENT/`.