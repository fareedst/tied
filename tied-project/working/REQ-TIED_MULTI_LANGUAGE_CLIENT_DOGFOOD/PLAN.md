# [REQ-TIED_MULTI_LANGUAGE_CLIENT_DOGFOOD] cln-zip tri-spine pilot → store methodology

**Status:** Implemented (2026-12-04, `@build-plan`). **Source:** add-feature → refine-plan → build-plan.

**Parent:** [REQ-TIED_MULTI_LANGUAGE_CLIENT](../../requirements/REQ-TIED_MULTI_LANGUAGE_CLIENT.yaml) (**Implemented** — guide shipped at `25a0db64`; worked example still says Go is “planned”).

**Pilot client (read-only evidence):** `cln-zip` at `/Users/fareed/Documents/dev/ruby/cln-zip` — **Ruby + Go + TypeScript** tri-spine, `scripts/verify-spines.sh`, Class C `testdata/archives/`.

**Primary deliverables:** Pilot synthesis + **Kaizen feedback receipts** + inherited methodology/checklist updates; mint new REQ/ARCH/IMPL on store.

**Runtime boundary:** **stdd store** ships docs, contracts, tokens, and store `feedback.yaml` / inbox rows from ingest. **No** cln-zip product code or client REQ YAML edits from this store REQ close-out.

**Composes with:** [REQ-TIED_CLIENT_FEEDBACK_CAPTURE](../../requirements/REQ-TIED_CLIENT_FEEDBACK_CAPTURE.yaml), [REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST](../../requirements/REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST.yaml), [REQ-FEEDBACK_TO_TIED](../../requirements/REQ-FEEDBACK_TO_TIED.yaml), [multi-language-client-implementation.md](../../../tied-bundle/docs/multi-language-client-implementation.md).

---

## Refine — RESOLVE and depth

| Field | Value |
| --- | --- |
| `profile_depth` / `depth_tier` | **minimal** |
| `gate_policy` | **advisory** |
| Adversarial inquiry | **not_applicable** — doc + feedback ingest + static contracts (same posture as parent REQ) |
| Sponsor intent | Close the loop from the **first serious polyglot TIED client**: mine cln-zip evidence, upstream formal feedback, update store processes to match tri-spine reality |
| **Locked arch model** | Reuse [ARCH-TIED_MULTI_LANGUAGE_CLIENT_LAYOUT](../../architecture-decisions/ARCH-TIED_MULTI_LANGUAGE_CLIENT_LAYOUT.yaml); dogfood ARCH describes **evidence + feedback linkage** only |
| **Locked feedback model** | Grouped observations → `tied_feedback_capture_observation` with `upstream_to_store: true` from **cln-zip** MCP base; store REQ ships methodology deltas proven by contracts |

### Costly choices — resolved (refine-plan pass 1)

| Choice | Decision | Rung |
| --- | --- | --- |
| New PROC token vs guide-only | **Extend guide + glossary + checklist notes**; add `[PROC-MULTI_LANGUAGE_CLIENT]` cross-ref sentence only if build needs a new processes.md bullet (no new PROC token unless RED test requires it) | Reversible |
| Wave B `*_RUBY` default | **Optional appendix** in guide (“brownfield rename when Go/TS already landed unsuffixed Ruby”) — not default for greenfield | Reversible |
| Pilot paths in fleet docs | **Neutral wording** in inherited bundle (“pilot client cln-zip” + GitHub URL); absolute local paths only in **store working** evidence manifests | Reversible |
| Feedback before or after doc GREEN | **Synthesis doc first** (build step 1), then **feedback bursts** (step 2), then **RED contracts** (step 3) so receipts reference stable cluster ids | Reversible |

### Costly choices — resolved (refine-plan pass 2)

| Choice | Decision | Rung |
| --- | --- | --- |
| Glossary edit surface | **`tied-project/vocab/multi-language-implementation.md`** is canonical; `tied-bundle/vocab/` stays a linked stub — merge pilot terms there; bootstrap copies on install | Reversible |
| Template schema | Add **TypeScript** spine row + **`metric` / witness id** column to [multi-language-test-strategy.v1.template.md](../../../tied-bundle/templates/multi-language-test-strategy.v1.template.md) | Reversible |
| Checklist vs YAML only | Edit **`tied-bundle/docs/agent-req-implementation-checklist.md`** impact-discovery (human-readable source); sync project checklist YAML only if build touches it | Reversible |
| Store ingest env | Feedback from cln-zip requires **`TIED_STORE_ROOT`** → stdd repo root (or documented store path) so upstream leg writes `tied-project/client-feedback/inbox` | Costly if wrong — verify in build step 2 |
| ZIP I/O ARCH sequencing | Document as **guide anti-pattern / slice order** (enroll `ARCH-*_ZIP_IO_{LANG}` before pruner RED); no new REQ token | Reversible |

### Jev / plan-process adjuncts

- **Jev plan-skills adjunct:** skipped — no credential surface; feedback uses existing MCP tools.
- **Plan process tools adjunct:** skipped — scope is docs, checklist hooks, feedback ingest receipts.

### RESOLVE charter (names only)

| Term | Meaning |
| --- | --- |
| **dogfood REQ** | Store-owned REQ that ingests **client pilot** evidence into methodology |
| **tri-spine** | Three active implementation spines (Ruby, Go, TypeScript) in one client repo |
| **verify-spines** | Fail-fast combined harness (`scripts/verify-spines.sh`) |
| **Wave A backfill** | Enroll all `*_GO` / `*_TS` ARCH/IMPL in TIED indexes before next spine RED |
| **metric-aligned witness** | Per-spine test documents Ruby `test_*` suffix via `// metric:` (Go/TS) |
| **Wave B** | Optional brownfield `*_RUBY` suffix rename after additional spines land |

---

## Guide edit map (frozen targets for build-plan)

File: [`tied-bundle/docs/multi-language-client-implementation.md`](../../../tied-bundle/docs/multi-language-client-implementation.md)

| Section | Action |
| --- | --- |
| Token naming | Add `_TS` to suffix examples |
| Repository layout | Row: TypeScript → `ts/` subtree, `package.json`, `node:test` or project harness |
| TDD / module validation | One sentence: **tri-spine harness** runs each spine sequentially (no mixed binary) |
| **New:** Metric-aligned witnesses | Ruby `test_*` suffix ↔ Go `// metric:` ↔ TS `// metric:`; link parity class A |
| Checklist hooks | Extend table: polyglot **impact-discovery** lists active spines + tokens per language; **Wave A backfill** before next spine RED |
| Anti-patterns | Add: language ARCH/IMPL only in **code comments** without TIED indexes; starting spine N+1 before spine N tokens enrolled |
| Anti-patterns | Add: ZIP/pruner parity work before **language-scoped ZIP I/O ARCH** exists (pilot lesson) |
| Worked example | Replace “Go planned” with **tri-spine pilot** ([cln-zip](https://github.com/fareedst/cln-zip)): `lib/`+`test/`, `go/`, `ts/`, `verify-spines`, shared `testdata/` |
| **New appendix:** Wave B | Optional `*_RUBY` rename when brownfield Ruby tokens predate Go/TS |
| Self-check | Add item: combined harness documented in feature `test-strategy.md` |

File: [`tied-project/vocab/multi-language-implementation.md`](../../vocab/multi-language-implementation.md) — merge pilot rows from cln-zip client vocab: **tri-spine**, **verify-spines**, **_TS**, **Wave A / Wave B**, update behavioral ARCH note to include `_TS`.

File: [`tied-bundle/docs/pseudocode-writing-and-validation.md`](../../../tied-bundle/docs/pseudocode-writing-and-validation.md) — after Track C § evidence order, add **Polyglot clients:** one `IMPL-*_{LANG}` sidecar per active spine; brownfield TS/Ruby/Go backfill may skip product unit-test-red when scope is pseudo-code + three-way comment alignment only (witness: cln-zip `REQ-CLN_ZIP_TS_IMPL_PSEUDOCODE_BACKFILL`).

File: [`tied-bundle/docs/agent-req-implementation-checklist.md`](../../../tied-bundle/docs/agent-req-implementation-checklist.md) — under impact-discovery **Tasks**, new item after IMPL inventory (A3): when `[PROC-MULTI_LANGUAGE_CLIENT]` applies, list **active spines**, language suffixes, per-spine harness commands, and confirm prior-spine ARCH/IMPL indexes are complete before RED on the next spine.

---

## Intent

```mermaid
flowchart TB
  subgraph pilot [cln_zip_read_only]
    Plans[GO_TS_WaveB_PLANS]
    Vocab[vocab_README]
    Harness[verify_spines]
  end
  subgraph store [stdd_REQ_DOGFOOD]
    Synth[pilot_recommendations_v1]
    FB[tied_feedback_upstream]
    Guide[multi_language_guide_v2]
    Hook[checklist_pseudocode_hooks]
    Tests[bootstrap_doc_contracts]
  end
  Plans --> Synth
  Vocab --> Synth
  Harness --> Synth
  Synth --> FB
  Synth --> Guide
  Synth --> Hook
  FB --> Guide
  Guide --> Tests
```

---

## Feedback clusters (upstream from cln-zip at build-plan)

Map each cluster to one `tied_feedback_capture_observation` (witness body = cluster summary + evidence paths). Store working folder records **feedback ids** in [evidence/feedback-receipt-manifest.v1.json](evidence/feedback-receipt-manifest.v1.json).

| ID | Cluster | cln-zip evidence anchors | Store methodology action |
| --- | --- | --- | --- |
| **FB-C01** | Guide staleness | Store guide § worked example “Go planned”; client README tri-spine | Rewrite worked example: Ruby primary + **Go `go/`** + **TS `ts/`**; mention `verify-spines` |
| **FB-C02** | Harness + Class C | `scripts/verify-spines.sh`; `testdata/archives/`; GO/TS PLAN verification blocks | Guide + template: tri-spine harness section; Class C placement |
| **FB-C03** | Metric parity | GO/TS PLANS § metric naming | Guide subsection: **metric-aligned witnesses** |
| **FB-C04** | Spine sequencing + index hygiene | TS PLAN “Lessons from Ruby → Go”; `go-tied-wave-a-backfill` | Guide checklist hooks + anti-pattern “comments-only `*_GO`”; impact-discovery slice order |
| **FB-C05** | Brownfield pseudo-code per spine | `REQ-CLN_ZIP_TS_IMPL_PSEUDOCODE_BACKFILL` PLAN | Short polyglot pointer in [pseudocode-writing-and-validation.md](../../../tied-bundle/docs/pseudocode-writing-and-validation.md) Track C + checklist `impact-discovery` note |
| **FB-C06** | Wave B optional | `REQ-CLN_ZIP_RUBY_SUFFIX_WAVE_B` | Guide appendix: when to run `*_RUBY` rename vs greenfield suffixes |
| **FB-C07** | ZIP I/O before pruner | GO/TS PLANS (`ARCH-CLN_ZIP_ZIP_IO_*`) | Guide slice order + anti-pattern (optional feedback row; may fold into C04 body) |

**Gate:** Close-out requires ≥ **5** store-ingested feedback rows (FB-C01–C05 minimum; C06–C07 optional) with linked `source_feedback_id` in dogfood REQ satisfaction criteria.

### Feedback capture shape (build-plan, from cln-zip MCP)

Per cluster, one `tied_feedback_capture_observation` with at minimum:

| Field | Value |
| --- | --- |
| `title` | `MLC-DOGFOOD FB-C0n: <short cluster name>` |
| `description` | Witness paragraph + relative cln-zip paths + desired store doc target |
| `idempotency_key` | `mlc-dogfood-fb-c0n-2026-12` (stable per cluster) |
| `upstream_to_store` | `true` |
| `client.project` | `cln-zip` |
| Env | `TIED_STORE_ROOT=/Users/fareed/Documents/dev/chatgpt/stdd` (sponsor machine) |

Record `receipt.feedback_id` and `receipt.upstream.store_feedback_id` in [evidence/feedback-receipt-manifest.v1.json](evidence/feedback-receipt-manifest.v1.json). Do **not** claim store post without receipt ([REQ-TIED_CLIENT_FEEDBACK_CAPTURE](../../requirements/REQ-TIED_CLIENT_FEEDBACK_CAPTURE.yaml)).

---

## TIED stack (mint at `@build-plan`)

| Layer | Token | Notes |
| --- | --- | --- |
| REQ | `REQ-TIED_MULTI_LANGUAGE_CLIENT_DOGFOOD` | `depends_on`: parent multi-language REQ + feedback capture + ingest |
| ARCH | `ARCH-TIED_MULTI_LANGUAGE_CLIENT_DOGFOOD` | Pilot evidence manifest + feedback provenance |
| IMPL | `IMPL-TIED_MULTI_LANGUAGE_CLIENT_DOGFOOD` | Doc edits, contract test deltas, feedback compose pseudo-code |

### Draft satisfaction criteria (author at build-plan)

| id | Text |
| --- | --- |
| SC-PILOT-SYNTH | `pilot-recommendations.v1.md` + manifest under working evidence |
| SC-GUIDE-TRISPINE | Guide names tri-spine, `_TS`, `verify-spines`; removes “Go planned-only” worked example |
| SC-GLOSSARY-TS | **`tied-project/vocab/multi-language-implementation.md`** includes `tri-spine`, `_TS`, `verify-spines`, Wave A/B rows |
| SC-CHECKLIST-HOOK | ≥1 edit in agent checklist source or pseudocode guide referencing polyglot brownfield / Wave A backfill |
| SC-FEEDBACK-RECEIPT | Feedback receipt manifest lists ≥5 `upstream_to_store` ids |
| SC-CONTRACTS | Extended `multi-language-client-methodology-doc.test.mjs` (or sibling) passes tri-spine assertions |
| SC-TIED-CONSISTENCY | `tied_validate_consistency` after mint |

---

## Build-plan execution order

1. **Audit** (read-only cln-zip) — finalize [evidence/pilot-recommendations.v1.md](evidence/pilot-recommendations.v1.md) and [evidence/pilot-evidence-manifest.v1.json](evidence/pilot-evidence-manifest.v1.json).
2. **Feedback** — from cln-zip workspace (`TIED_BASE_PATH` → `cln-zip/tied-project`): capture FB-C01–C05 (+ optional C06); dual-write per ingest REQ.
3. **RED** — extend bootstrap/e2e doc contracts (see [test-strategy.md](test-strategy.md)).
4. **GREEN** — guide, **project vocab**, template (TS row + metric column), client-development-index blurb, pseudocode/checklist hooks; dogfood REQ/ARCH/IMPL detail files promoted to `tied-bundle/` only if manifest list grows (expect **no** manifest change).
5. **Mint** REQ/ARCH/IMPL + pseudo-code sidecar; `semantic-tokens.yaml`.
6. **Validate** — `tied_validate_consistency`; persist CITDP under `tied-project/citdp/`.
7. **Optional manual** — `tied-install --refresh` on cln-zip; confirm inherited guide matches store.

---

## Out of scope

- MCP `tied_source_graph` multi-language matrix; unified `tied_verify` across harnesses.
- Changing cln-zip product behavior or closing client REQs (`REQ-CLN_ZIP_*`) from stdd.
- Re-opening **parent** `REQ-TIED_MULTI_LANGUAGE_CLIENT` status (dogfood **extends** content via LEAP/content edit + new REQ).
- Overwriting [REQ-TIED_MULTI_LANGUAGE_CLIENT working folder](../REQ-TIED_MULTI_LANGUAGE_CLIENT/).

---

## Risks

| ID | Risk | Mitigation |
| --- | --- | --- |
| R-001 | Pilot paths drift | Manifest uses commit SHA + relative paths inside cln-zip repo |
| R-002 | Feedback without doc follow-through | SC-FEEDBACK-RECEIPT paired with SC-GUIDE-TRISPINE in same close-out |
| R-003 | Fleet clients see sponsor-local paths | Neutral pilot naming in `tied-bundle/` |
| R-004 | Checklist scope creep | One focused hook + pseudocode pointer; defer full checklist rewrite |

---

## Handoff

**plan_phase:** `post-build`

**Do next:** optional `@close-out` for traceable commit.

**MCP:** Store edits → `.../stdd/tied-project`. Feedback capture → `.../cln-zip/tied-project`.