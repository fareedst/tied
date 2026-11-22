# DeFragment provenance labels — harness claim compose

**Audience:** Sponsors, harness authors, and agents implementing or reviewing TIED-tracked changes after reading [DeFragment × TIED](../../docs/comparisons/defragment-genai-safety-whole-endeavor-vs-tied-agent-management.md).

**Traceability:** [REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3](../../tied-project/requirements/REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3.yaml) · [ARCH-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3](../../tied-project/architecture-decisions/ARCH-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3.yaml) · [IMPL-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3](../../tied-project/implementation-decisions/IMPL-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3.yaml)

**Compose-don’t-replace:** This guide adds **RIG Tier A/B analog** literacy for the **software-delivery slice**. It does **not** adopt RGEM tooling, DeFragment Workbook authority, HolisticMeta services, or MCP auto-label injection. DeFragment/RGEM effectiveness **`not_measured`** unless a sponsor runs a scoped evaluation charter.

---

## Proof boundary

| In scope | Out of scope |
| --- | --- |
| Label discipline for **harness output**, **MCP-read** citations, and **comparison prose** | Enterprise whole-endeavor workbook as REQ graph |
| Pair-read with OGS, provable/attributed, harness-trace loop | **`tied_checklist_gate_validate`** or **`tied_verify`** waivers |
| CITDP literacy for Tier B vs Tier A claims | LinkedIn pulse or RIG prompt text in-repo |
| **Reported vs observed** lite mapping to LEAP and gates | DeFragment trial metrics as TIED effectiveness |

Pattern: mirror [external-service-three-wave-comparison-template.md](external-service-three-wave-comparison-template.md) claim labels — separate **source class** from **proof surface**.

---

## Tier partition table

| Class | RGEM literacy (paraphrase) | TIED delivery analog | Default label |
| --- | --- | --- | --- |
| **Tier A analog** | Human-refined, reproducible knowledge | Gate JSON, **`tied_verify`**, executed test logs, **`tied_validate_consistency`** when tool ran | **TIED-existing** (scoped) |
| **Tier B analog** | Probabilistic GenAI assistance | Agent session summary, skill output, comparison TL;DR paraphrase | Unlabeled synthesis → treat as **Tier B** until promoted |
| **MCP-read** | Tool-returned facts cited in prose | Name tool + cite path; distinguish from agent paraphrase | **MCP-read** beside quoted outcome |
| **Vendor outreach** | DeFragment/RGEM/HolisticMeta claims | Wave 1–2 comparisons, off-repo receipts | **DeFragment-reported** / **{Vendor}-reported** |
| **Sponsor judgment** | Authority role (not GenAI) | Costly choices, implement-complete | Sponsor / gate receipts |
| **Effectiveness** | Proposed frozen-scenario trial | Methodology outcomes | **`not_measured`** |

**Cardinal rule:** **RIG Tier B = Tier A** — do not promote Tier B harness prose into IMPL YAML or implement-complete claims without **`pseudocode_validate`**, tests, and gate receipts.

---

## Label catalog

| Label | Use when | Does not imply |
| --- | --- | --- |
| **TIED-existing** | Describing behavior enforced in this repo (docs, gates, MCP tools) | DeFragment trial success |
| **DeFragment-reported** / **RGEM-reported** | Paraphrasing pulse, workbook, or methodology outreach | **`tied_verify`** pass |
| **MCP-read** | Summarizing a specific MCP tool result in handoff | Agent synthesis accuracy |
| **target-repo-observed** | Read-only API/git metadata from external repo compare | Independent verification in stdd |
| **Recommendation-only** | Bounded operator suggestions in comparison docs | Adopted policy |
| **`not_measured`** | Effectiveness, enterprise assurance, vendor metrics | Failure — honest scope limit |

In session: prefix uncertain sentences (**Recommendation-only**) or vendor themes (**DeFragment-reported**) before they mix with gate narrative.

---

## Reported vs observed

DeFragment **variance** literacy (lite) for delivery handoffs:

| Situation | Reported (chat / doc) | Observed (TIED smell) | Action |
| --- | --- | --- | --- |
| “Tests passed” without log | Agent calm | Missing command evidence | Require executable evidence; pair [HackerNoon compose](hackernoon-observability-contract-compose.md) |
| IMPL matches sponsor story; code diverges | Narrative alignment | Failing tests | LEAP stack |
| Comparison says “aligns with TIED” | **Vendor-reported** map | No gate receipt | **`tied_checklist_gate_validate`** |
| MCP merged view quoted from memory | **Tier B** paraphrase | Re-call tool; label **MCP-read** | **`tied_config_get_base_path`** |
| Workbook / evaluator access narrative | Organizational story | No checklist phase JSON | Scope CITDP; gates unchanged |

This section is **not** a substitute for full variance essay in client vocab (**Defer** unless sponsor scopes `non-tied-plan`).

---

## Pair-read

Read in this order when scoping a harness or comparison session:

1. [DeFragment GenAI safety × TIED](../../docs/comparisons/defragment-genai-safety-whole-endeavor-vs-tied-agent-management.md) — whole endeavor vs scoped REQ proof (**DeFragment-reported**).
2. [Open Governance sensing compose](governance-sensing-proof-boundary-compose.md) — green chat vs gate receipts.
3. [Provable vs attributed compose](provable-attributed-proof-boundary-compose.md) — provable checks vs sponsor judgment.
4. [Harness trace observation loop](harness-trace-observation-loop.md) — observations ≠ gates.
5. [HPS authority-boundary operator checklist](../../tied-project/working/REQ-TIED_HARNESS_PLATFORM_SEAM/authority-boundary-operator-checklist.md) — harness vs platform.
6. [Pre-handoff verification charter](pre-handoff-verification-charter.md) — executable checks before handoff.
7. [External service three-wave comparison template](external-service-three-wave-comparison-template.md) — Wave 1–2 label discipline.
8. [Deployment variance envelope compose](defragment-deployment-variance-envelope-compose.md) — FDE sustainment × `deployment_context_variances[]` literacy ([REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3](../../tied-project/requirements/REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3.yaml)).

**Operator checklist:** [provenance labels operator checklist](../../tied-project/working/REQ-TIED_DEFRAGMENT_PROVENANCE_LABELS_WAVE3/provenance-labels-operator-checklist.md).

---

## CITDP prompt

Sponsor-facing bullets (paraphrase; DeFragment pulse **off-repo**):

- Which claims in this change are **MCP-read** (tool output) vs **Tier B** (agent synthesis)?
- Which statements are **TIED-existing** (gates, tests, consistency) vs **DeFragment-reported** outreach?
- Did we avoid **RIG Tier B = Tier A** when editing IMPL or claiming implement-complete?
- Is **reported vs observed** variance named beside green chat or comparison confidence?
- Did we run **`tied_config_get_base_path`** before project YAML writes?
- Are DeFragment/RGEM effectiveness ideas labeled **`not_measured`**?

Policy pointer: [citdp-policy.md](citdp-policy.md) (harness claim provenance paragraph).

---

## Anti-patterns

| Anti-pattern | Why it fails | Remedy |
| --- | --- | --- |
| **RIG Tier B = Tier A** | Chat prose becomes IMPL truth | Pseudo-code validation + sponsor; gates |
| **Workbook = REQ graph** | Enterprise frame overwrites `tied-project/` | Authority order costly choice |
| **Evaluator access = gate pass** | Badge narrative ≠ checklist | **`tied_checklist_gate_validate`** |
| **MCP paraphrase = MCP-read** | Misquotes tool JSON | Cite tool name + re-fetch |
| **Comparison TL;DR = TIED-existing** | Vendor map mistaken for policy | Label **DeFragment-reported** |
| **Paste vendor article into repo** | Wave 1 stub violation | Receipt themes only |
| **DeFragment trial → TIED proof** | Outreach effectiveness | **`not_measured`** |

---

## Related documents

- [Client development index](client-development-index.md) — Quick reads row
- [DeFragment stub capture](../../docs/comparisons/defragment-genai-safety-whole-endeavor.md)
- [Tests vs checker-backed claims](tests-vs-checker-backed-claims.md)
- [AGENTS.md](../../AGENTS.md) — MCP write path and checklist mandate