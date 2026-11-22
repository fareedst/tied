# DeFragment deployment variance envelope — compose guide

**Audience:** Sponsors, close-out operators, and agents patching **request-evidence-envelope.v1** after FDE-style or deployment-comparison handoffs.

**Traceability:** [REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3](../../tied-project/requirements/REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3.yaml) · [ARCH-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3](../../tied-project/architecture-decisions/ARCH-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3.yaml) · [IMPL-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3](../../tied-project/implementation-decisions/IMPL-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3.yaml)

**Compose-don't-replace:** Optional `deployment_context_variances[]` records **metadata and locators only**. They do not replace **`tied_checklist_gate_validate`**, **`tied_verify`**, or `independent_proofs[]`. DeFragment / HolisticMeta pilot effectiveness remains **`not_measured`**.

---

## Proof boundary

| In scope | Out of scope |
| --- | --- |
| Reported-vs-observed literacy on envelope | DeFW / RGEM workbook authority |
| Locators to gate receipts, tests, handoff markdown | Auto-ingest vendor URLs |
| MCP **`request_evidence_envelope_deployment_variance_patch`** upsert | `fail_on_variance_gaps` default (Defer v2) |
| Advisory **`warn`** gaps when outreach labels lack locators | Methodology matrix §2 row (Defer) |

---

## Record shape

| Field | Type | Notes |
| --- | --- | --- |
| `record_id` | string | Stable upsert key |
| `context_class` | `fde_sustainment` \| `reported_vs_observed` \| `deployment_economics` \| `handoff_context` | Deployment literacy class |
| `variance_status` | `aligned` \| `drift` \| `unresolved` | Reported vs observed posture |
| `reported_claim_label` | string | Pair with [provenance labels](defragment-provenance-labels-compose.md) |
| `observed_locator` | `{ path?, uri?, content_hash? }` | Executable or committed artifact pointer |
| `proof_boundary` | string | Metadata-only scope statement |
| `notes` | string (optional) | Operator commentary |

Root field: `deployment_context_variances?: DeploymentContextVarianceRecord[]` on `request-evidence-envelope.v1`.

---

## When to patch

- **Close-out** — name deployment-context variance before parent handoff when comparison or FDE sustainment themes appear in narrative.
- **Sponsor handoff** — pair committed `session-handoff.md` with locators when chat claims differ from gate receipts.
- **FDE-style session end** — embed engineer departure literacy: who owns `tied-project/working/{REQ}/` evidence after the agent leaves.

Use **`tied_config_get_base_path`** before any project YAML write; patch tool writes only under the declared `project_root`.

---

## Label mapping

| Provenance label | Typical `context_class` | Locator expectation |
| --- | --- | --- |
| **DeFragment-reported** / **HolisticMeta-reported** | `reported_vs_observed` | Comparison stub or off-repo receipt path |
| **TIED-existing** | `handoff_context` | Gate JSON or test log path |
| **MCP-read** | `reported_vs_observed` | Tool output path or hash |
| FDE sustainment themes | `fde_sustainment` | `session-handoff.md`, PLAN, tracker |

---

## Anti-patterns

| Anti-pattern | Why it fails | Remedy |
| --- | --- | --- |
| Variance record = gate pass | Metadata mistaken for **`tied_verify`** | Keep `proof_boundary` honest; run gates |
| Paste vendor article into record | Wave 1 stub violation | Receipt themes + locator only |
| Empty locator on outreach label | Reported without observed | Validate warns; add path |
| DeFragment pilot → TIED proof | Outreach effectiveness | **`not_measured`** |
| Patch auto-writes REQ YAML | Wrong authority plane | MCP YAML tools for `tied-project/` only |

---

## Pair-read

1. [DeFragment deployment × TIED](../../docs/comparisons/defragment-simplifying-genai-technology-deployment-vs-tied-agent-management.md) — FDE sustainment literacy (**DeFragment-reported**).
2. [defragment-provenance-labels-compose.md](defragment-provenance-labels-compose.md) — label catalog and reported vs observed lite table.
3. [pre-handoff-verification-charter.md](pre-handoff-verification-charter.md) — executable checks before handoff.
4. [session-handoff structure](../../tools/bundled-prompt-type-skills/prompt-shared/session-handoff-structure.md) — committed handoff sections.

**Operator checklist:** [deployment variance operator checklist](../../tied-project/working/REQ-TIED_DEFRAGMENT_DEPLOYMENT_VARIANCE_ENVELOPE_WAVE3/deployment-variance-operator-checklist.md).

---

## CITDP prompt

Sponsor-facing bullets (paraphrase; DeFragment pulse **off-repo**):

- Which deployment claims are **reported** (comparison / outreach) vs **observed** (gate, test, committed path)?
- Did each **DeFragment-reported** variance record include an **`observed_locator`** or accept an advisory warn?
- Does **`proof_boundary`** state metadata-only (no gate waiver)?
- Is FDE **sustainment** represented as working-folder locators, not chat-only knowledge?
- Did we run **`tied_checklist_gate_validate`** unchanged for implement-complete?
- Are HolisticMeta / DeFragment effectiveness ideas **`not_measured`**?

---

## Related documents

- [Client development index](client-development-index.md) — Quick reads row
- [REQ-REQUEST_EVIDENCE_ENVELOPE](../../tied-project/requirements/REQ-REQUEST_EVIDENCE_ENVELOPE.yaml)
- [defragment-simplifying-genai-technology-deployment.md](../../docs/comparisons/defragment-simplifying-genai-technology-deployment.md) — Wave 1 stub