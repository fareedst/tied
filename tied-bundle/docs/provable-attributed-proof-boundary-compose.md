# Provable vs attributed — proof boundary compose

**Audience:** Sponsors, harness authors, and agents implementing or reviewing TIED-tracked changes after reading [Hide This × TIED](../../docs/comparisons/hide-this-content-addressed-trust-graph-vs-tied-agent-management.md).

**Traceability:** [REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3](../../tied-project/requirements/REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3.yaml) · [ARCH-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3](../../tied-project/architecture-decisions/ARCH-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3.yaml) · [IMPL-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3](../../tied-project/implementation-decisions/IMPL-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3.yaml)

**Compose-don’t-replace:** This guide adds **claim-class literacy** for the software-delivery slice. It does **not** adopt a universal content-addressed trust graph, Sigstore/Nix fleet, walker scores as gates, or Hide-This effectiveness proof (**`not_measured`**).

---

## Proof boundary

| In scope | Out of scope |
| --- | --- |
| **Provable** checks in implementation repos: lint_yaml, **`tied_validate_consistency`**, executed test output, gate JSON structure | Universal supply-chain graph, SBOM product, reviewer-count scores |
| **Attributed** judgments: REQ intent, sponsor sign-off, checklist adherence, scoped observations | Hide This essay body in-repo; Sigstore/in-toto adoption as TIED core |
| **Converter** literacy: re-run tests, LEAP when code diverges from IMPL | Walker coverage score as **`tied_verify`** substitute |
| Pair-read with odourless-zone and intent/verify siblings | Methodology-composition-matrix row without parent LEAP |

Pattern: [tests vs checker-backed claims](tests-vs-checker-backed-claims.md) — never render **attributed** metadata as if it were **proven**.

---

## Partition table

| Class | Hide-This literacy (paraphrase) | TIED delivery analog | Label |
| --- | --- | --- | --- |
| **Provable** | Hash/integrity/sig validity anyone can recompute | Graph consistency, schema lint, green test logs on executed examples | **TIED-existing** when tool ran |
| **Attributed** | Reviews, identity reputation, fitness claims | Sponsor approval, REQ semantics, Kaizen observations | Human or policy branch |
| **Converter** | Reproducibility turns testimony into re-run equality | TDD re-run, LEAP repair when stack diverges | **Composable** |

**Cardinal rule (essay):** attributed claims must **never** masquerade as proven facts. Same discipline applies to **`tied_validate_consistency` ≠ shipped behavior**.

---

## TIED delivery mapping

Silent gap (Hide-This-reported) → deliberate TIED **smell** for traceability:

| Essay / outreach theme | TIED smell (operator action) | Artifact |
| --- | --- | --- |
| Unreviewed looks reviewed | Require gate receipt before implement-complete | `tied_checklist_gate_validate` JSON |
| YAML consistent = safe | Run tests; **`tied_verify`** when enrolled | Test + verify logs |
| Unknown axiom root | Type brownfield baseline in CITDP; **`not_measured`** for vendor blobs | CITDP `change_definition` |
| Agent-only attestation | No chat calm without command output | Executable evidence in working folder |
| Walker score headline | Decompose blockers; no single % as done | Checklist tracker + gate phases |
| Wrong trust substrate | **`tied_config_get_base_path`** before MCP writes | Config receipt |

---

## Silent gap catalog

Gaps that may be real but are **not** proven by default TIED reporting — list beside in-scope proof:

- **Unreviewed transitive dependency** — not in project unit tests unless client REQ enrolls SBOM (**`Defer`** client; **`not_measured`** in methodology).
- **Unknown vendor model / blob** — harness model choice only; not weight provenance (**`not_measured`**).
- **Green `tied_validate_consistency`** — index coherence only; not product correctness.
- **Agent session calm** — not gate pass; pair [Open Governance compose](governance-sensing-proof-boundary-compose.md) odourless zones.
- **Hide-This-reported supply-chain metrics** — outreach only; **`not_measured`** for stdd effectiveness.

**Operator checklist:** [provable-attributed operator checklist](../../tied-project/working/REQ-TIED_PROVABLE_ATTRIBUTED_BOUNDARY_WAVE3/provable-attributed-operator-checklist.md).

---

## Axiom typing

Brownfield and outreach honesty (Hide-This **axiom root** literacy):

| Type | Meaning | TIED example |
| --- | --- | --- |
| **asserted-root** | Sponsor pins toolchain/baseline without full provenance chain | Pinned Node, enrolled verify policy |
| **unknown** | Honest “we do not know origin” | Vendor closure without SBOM |
| **enrolled proof** | Tests/gates/receipts scoped to change | REQ folder verification manifest |

Do **not** dress **asserted-root** or **unknown** as hash-grade proof in handoffs.

---

## Pair-read

Read in this order when scoping a Wave 3 literacy pass:

1. [Hide This × TIED](../../docs/comparisons/hide-this-content-addressed-trust-graph-vs-tied-agent-management.md) — provable vs attributed partition (**Hide-This-reported**).
2. [Open Governance sensing compose](governance-sensing-proof-boundary-compose.md) — odourless organizational harm.
3. [Ludanyi illusion of measurement × TIED](../../docs/comparisons/andras-ludanyi-illusion-of-measurement-judgment-cooperation-vs-tied-agent-management.md) — people metrics.
4. [HackerNoon observability contract compose](hackernoon-observability-contract-compose.md) — intent vs verify on delivery plane.
5. [HPS authority-boundary operator checklist](../../tied-project/working/REQ-TIED_HARNESS_PLATFORM_SEAM/authority-boundary-operator-checklist.md) — harness vs platform seam.
6. [Pre-handoff verification charter](pre-handoff-verification-charter.md) — executable checks before handoff.

---

## CITDP prompt

Sponsor-facing bullets (paraphrase; essay **off-repo**):

- Which claims in this change are **provable** (tool output anyone could re-run) vs **attributed** (judgment, policy, sponsor)?
- Did we list **silent gaps** (unreviewed deps, unknown vendor blobs) beside in-scope proof in `change_definition`?
- Are we treating **consistency checks** or **token coverage** as behavior proof without tests/gates?
- Did we type brownfield **axioms** (asserted-root vs unknown) without masquerading sponsor judgment as hash proof?
- Are Hide-This-reported or supply-chain ideas labeled **`not_measured`** unless a cohort is scoped?
- Did we run **`tied_config_get_base_path`** before project YAML mutations?

Policy pointer: [citdp-policy.md](citdp-policy.md) (provable vs attributed paragraph).

---

## Anti-patterns

| Anti-pattern | Why it fails | Remedy |
| --- | --- | --- |
| **Attributed as proven** | “Consistency passed” ⇒ shipped safe | Tests + gates; [tests-vs-checker-backed-claims](tests-vs-checker-backed-claims.md) |
| **Walker score / checklist %** as implement-complete | Coverage ≠ safety | Gate receipts per phase |
| **Paste vendor article** into repo paths | Violates external comparison policy | Stub + TL;DR only |
| **Graph score = gate pass** | Essay scoring ≠ TIED verify | `tied_checklist_gate_validate` |
| **Agent narration only** | No executable attestation artifact | Command output in evidence |
| **Trust graph adoption in prose** | Universal protocol out of scope | Client SBOM **Defer** |

---

## Related documents

- [Client development index](client-development-index.md) — Quick reads row
- [Hide This stub capture](../../docs/comparisons/hide-this-content-addressed-trust-graph.md)
- [Tests vs checker-backed claims](tests-vs-checker-backed-claims.md)
- [AGENTS.md](../../AGENTS.md) — MCP write path and checklist mandate