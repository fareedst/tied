---
name: Mode B fidelity spec id join
overview: "Amend [REQ-TIED_ADVERSARIAL_INQUIRY] so Mode B orchestrator and string-spec normalization emit S-nn statement ids when pseudo-code carries tags, joining adapter evidence to specification rows; unblock client feedback fb-mx0jr2s0-7jzzoy."
request_token: REQ-TIED_ADVERSARIAL_INQUIRY
working_slug: REQ-TIED_ADVERSARIAL_INQUIRY/mode-b-fidelity-spec-join
refine: "refine-plan pass 1"
plan_phase: post-build
depth_tier: integrated
gate_policy: advisory
feedback_id: fb-mx0jr2s0-7jzzoy
---

# PLAN — Mode B fidelity / specification id join (amendment)

**Primary REQ:** `[REQ-TIED_ADVERSARIAL_INQUIRY]` (amend-only)  
**Upstream feedback:** `fb-mx0jr2s0-7jzzoy` (store `tied-project/feedback.yaml`)  
**Predecessor:** [csharp-evidence-binding](../csharp-evidence-binding/PLAN.md) (statement tag binding shipped)  
**Client reference:** `clipboard-file-deployment` · `IMPL-CSHARP_PAYLOAD_PARSER` · `PayloadParserTests.cs`  
**Depth:** `integrated` · **gate_policy:** `advisory`  
**Build authority:** none until `@build-plan`

**Jev plan-skills adjunct:** skipped (orchestrator + fidelity join; no new plan-skill surface).  
**Plan process tools adjunct:** skipped.

---

## Refine pass 1 (Touchpoint 1 — RESOLVE)

### Sponsor decisions (recorded — handoff defaults accepted)

| Decision | Choice | Ladder |
| --- | --- | --- |
| TIED tracking | Amend `[REQ-TIED_ADVERSARIAL_INQUIRY]` / `[ARCH-TIED_ADVERSARIAL_INQUIRY]` / `[IMPL-TIED_ADVERSARIAL_INQUIRY]` only; no new REQ | **Costly** — methodology LEAP in `tied-bundle/` when pseudo-code blocks change |
| Structured IMPL `specification[]` | **Keep precedence** — valid YAML array continues to win in `extractSpecification` | Reversible |
| Pseudo-code / string fallback | **S-nn line extraction**: shared parser splits text by line; lines with `S-\d{2}` tags become `FidelityStatement` rows with that `id` (multi-tag → one row per id, same `value`); untagged lines keep `statement-{n}` for fixture backward compatibility | **Costly** — changes default spec id namespace for tagged pseudo-code |
| `normalizeFidelityEvidence` string path | Route string `specification` through the **same** parser as orchestrator (not raw `parseSpecification` only) | Reversible |
| `compareDirection` | **No value relaxation** — `kind` + `value` exact match retained (`semantic_fidelity` proof boundary) | Reversible |
| Residual value mismatch | **Document + operator diagnostic** — after id join, assertion `value` vs IMPL prose may still yield `UNRELIABLE`; full PASS requires structured IMPL rows with aligned `kind`/`value` or sponsor acceptance of advisory findings | Reversible |
| Adapter tag binding | **No regression** — untagged tests keep line-local ids; `statement-tag-binding.ts` unchanged unless shared tag regex reused | Reversible |
| Adoption doc | Add **diagnostic** when evidence ids are `S-nn` but normalized spec ids are `statement-*` (pre-fix smell) | Reversible |

### Canonical vocabulary (RECORD)

| Preferred term | Meaning |
| --- | --- |
| **Specification id join** | Orchestrator/normalizer behavior that emits specification `id` values matching adapter `statementId` (e.g. `S-05`), not only `statement-{lineIndex}` |
| **Tagged pseudo-code line** | IMPL essence or fallback string line containing at least one `S-\d{2}` token parsed by `extractStatementTagIds` |

See [`tied-project/vocab/fidelity-research.md`](../../../vocab/fidelity-research.md).

### Problem (current)

- After statement tag binding, C# evidence carries `statementId: S-nn`, but `extractSpecification` often returns raw pseudo-code → `parseSpecification` → `statement-1`, `statement-2`, …
- `compareDirection` joins on exact `id` ↔ `statementId` → completeness for all spec rows + reliability “not represented” / “does not match” for evidence.
- Client inlined rejection asserts (S-05) — **no improvement** (confirmed negative experiment).

### Desired (summary)

| Slice | Deliverable |
| --- | --- |
| 0 | `specification-from-pseudocode.ts` (+ unit tests): line split, tag ids, `statement-{n}` fallback |
| 1 | `extractSpecification` uses parser when returning pseudo-code string (materialize `FidelityStatement[]` before inquiry input) |
| 2 | `normalizeFidelityEvidence` string branch calls same parser |
| 3 | `project-orchestrator.test.ts` / csharp fixture: tagged pseudo + tagged test → id join (completeness reduced for `S-01`) |
| 4 | Update capture test in `core.test.ts` from symptom lock to **post-fix** expectations (or dedicated join success case) |
| 5 | `docs/adversarial-inquiry-adoption.md`: id-join diagnostic + value-alignment note |
| 6 | Client smoke on `PayloadParserTests` — record material completeness reduction; document residual value findings |

Detail: [test-strategy.md](test-strategy.md) · CITDP: [CITDP-Mode-B-Fidelity-Spec-Join.yaml](CITDP-Mode-B-Fidelity-Spec-Join.yaml)

### Architecture

```mermaid
flowchart TB
  impl[IMPL adversarial_inquiry.specification array]
  pseudo[implementation essence pseudo-code string]
  parse[specification-from-pseudocode]
  norm[normalizeFidelityEvidence]
  orch[project-orchestrator extractSpecification]
  core[compareDirection]
  ev[Adapter evidence statementId S-nn]
  impl -->|valid array| orch
  pseudo --> parse
  parse --> orch
  parse --> norm
  orch --> norm
  ev --> core
  norm --> core
```

### Parser rules (normative v1)

1. Trim/split lines; drop empty lines (same hygiene as `parseSpecification`).
2. Strip leading list markers (`1.`, `-`, `*`).
3. `extractStatementTagIds(line)`:
   - **Non-empty ids:** emit one `FidelityStatement` per id, `kind: behavior`, `value` = stripped line text (tags may remain in value for v1).
   - **Empty:** emit `id: statement-{sequentialUntaggedIndex}`, increment untagged counter only for untagged lines.
4. Sort output by `order` then `id` (consistent with `normalizeFidelityEvidence`).

### Unchanged behavior

- Valid structured `adversarial_inquiry.specification` arrays.
- Untagged pseudo-code-only fixtures (`statement-1` …) when no `S-nn` tokens appear.
- Statement tag binding on adapters.
- Mode A inquiry.

### Non-goals

- Relaxing `value` equality in `compareDirection`.
- Auto-mapping `statement-N` to `S-N` by numeric index.
- Client mass-rewrite of tests to inline asserts.
- IMPL `evidence_binding` map.

### Falsification (CITDP)

- Tagged pseudo-code `// S-05` + evidence `S-05` still reports completeness gap for `statement-1` only (no orphan `S-05` reliability “not in specification”).
- Untagged Go fixture spec ids unchanged vs baseline.
- Parser treats narrative `S-01` in non-tag context incorrectly (e.g. `version S-01 draft` without binding intent) — document false-positive guard: token grammar only, no sentence inference.

### Costly choices (surface at build)

| Choice | Consequence |
| --- | --- |
| Tagged pseudo-code changes default spec namespace | Existing studies using untagged pseudo-code + line-local evidence unchanged; mixed tagged/unagged pseudo-code gets hybrid id sets |
| Strict value match after id join | Client may still see `UNRELIABLE` until IMPL specification values align with assertion text |
| Shared parser in core + orchestrator | One grammar change affects direct API and project Mode B |

---

## Build slices (for `@build-plan`)

1. **RED** — `specification-from-pseudocode.test.ts` per [test-strategy.md](test-strategy.md) (J*).
2. **GREEN** — parser module + orchestrator + `core.ts` string path.
3. **Fixture** — extend `adversarial-inquiry-csharp-mode-b` pseudo with `S-01` line.
4. **Docs** — adoption diagnostic subsection.
5. **Smoke** — client Mode B input JSON under `evidence/client-smoke-evidence.md`.

---

## Do next

**`@build-plan`** — RED tests per [test-strategy.md](test-strategy.md), then implementation slices 0–6.

Do **not** start product code in refine-plan.