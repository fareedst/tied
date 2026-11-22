# Storytold Craft Anything × TIED — agent management lens

| Field | Value |
| --- | --- |
| **Purpose** | Map **Craft Anything**'s **study → build → check → ready** loop (evidence-backed inspection, coding-agent rebuild, similarity checks, approval-gated automation) to TIED as implemented in this repository—with emphasis on **external-target investigation** vs **REQ/ARCH/IMPL implement proof**—not adopting Craft as TIED's methodology store or default MCP. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners, security-minded reviewers |
| **Source URL** | [storytold/craft-anything](https://github.com/storytold/craft-anything) (**Craft-reported** / **Storytold-reported** for product behavior) |
| **Article capture (sibling)** | [craft-anything-study-rebuild.md](craft-anything-study-rebuild.md) — metadata + TL;DR only; **full README off-repo** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-21** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Record depth** | **`depth_tier: minimal`**, `gate_policy: advisory`, evidence-chain `profile_depth: not_measured` |
| **Executable follow-up** | Wave 3 **Defer** unless sponsor scopes dual-MCP operator doc or scoped **`add-feature`** |
| **Distinct from** | [Morluto REA × TIED](morluto-rea-reverse-engineering-vs-tied-agent-management.md); [RepoPact × TIED](repopact-core-repository-governance-vs-tied-agent-management.md); [Traefik harness/platform × TIED](traefik-harness-platform-vs-tied-agent-management.md); [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md); [Google agent skills × TIED](google-agent-skills-vs-tied-agent-management.md); [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md); [Open governance cannot sense × TIED](open-governance-cannot-sense-vs-tied-agent-management.md) |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist.md](../../tied-bundle/docs/agent-req-implementation-checklist.md), [harness-trace-observation-loop.md](../../tied-bundle/docs/harness-trace-observation-loop.md), [sponsor-agent-relationship.md](../../tied-project/vocab/sponsor-agent-relationship.md), [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md) |

---

## Executive summary

**Craft-reported** positioning centers on **executable understanding**: point at a website, app, or game; inspect it with real tools; have a **coding agent** build a **new** project; **check** resemblance; refine until close. The product unifies desktop UI, CLI, and **MCP** (hundreds of tools) over one Rust engine, with an **evidence ledger** and operator **approval cards** when automation would step outside policy (especially **clean room** refusals).

TIED's center of gravity is **methodology traceability and implement proof** in clients that inherit **`tied-bundle/`**: vocabulary **RESOLVE/RECORD**, CITDP-scoped change, REQ → ARCH → IMPL with **essence_pseudocode**, checklist **pre_implementation** gates, MCP-first **`tied-project/`** YAML, **`tied_validate_consistency`** / **`tied_verify`** when enrolled, LEAP on divergence, and the sponsor **consequence ladder**. TIED **AGENTS.md** loads methodology obligations; Craft **`AGENTS.md`** is a **craft-contrib** RFC 2119 contract for Rust app repos—both filenames collide in English but serve different authority planes.

**Compose-don't-replace:** Craft Anything is strong vocabulary for **black-box or deep inspection of external targets**, **evidence-shaped answers**, **human-in-the-loop approval before risky agent steps**, and **honest clean-room boundaries** (product policy, not OS confinement). Keep **token graph truth**, **MCP project YAML writes**, **`tied_checklist_gate_validate`**, and implement-complete proof on the TIED/checklist plane. A green **Check** step in Craft is not **`tied_verify`**.

| Center of gravity | Craft Anything | TIED (stdd) |
| --- | --- | --- |
| Primary artifact | Evidence records + rebuilt project workspace | `[REQ-*]` / `[ARCH-*]` / `[IMPL-*]` YAML + pseudo-code |
| "Done" signal | Similarity checks / operator Ready | Tests + gates + consistency / verify tools |
| Target scope | **External** sites, binaries, games | **This repo's** traced implement intent |
| Agent interface | Domain inspection MCP + coding-agent adapters | TIED YAML MCP + prompt-type skills |
| Policy mode | Clean room vs Deep (tool refusal) | Methodology read-only bundle + project write scope |
| Validation engine | Rust engine + product checks | MCP YAML tools + `lint_yaml` + checklist machinery |
| Effectiveness | Early alpha; badges are vendor CI | **`not_measured`** vs Craft unless cohort enrolled |

TIED effectiveness vs Craft "checked, not guessed" rebuild narrative: **`not_measured`**.

---

## Source summary (Craft claims only)

From sibling [stub](craft-anything-study-rebuild.md) and [url-fetch receipt](../../tied-project/working/DOC-CRAFT-ANYTHING-COMPARISON/evidence/url-fetch-receipt.md) (**Craft-reported** / **target-repo-observed**; read README at source for wording).

- **Study anything:** Real inspection across websites, native apps, mobile stacks, games, firmware, captures, DBs, with evidence behind answers (**Craft-reported**).
- **Build your own:** Natural-language request drives a coding agent to create a **new** project in a named or default stack (**Craft-reported**).
- **Checked, not guessed:** Compare build to original (multi-width pages, game self-tests, app runs) and iterate (**Craft-reported**).
- **Agent-ready surface:** Tools available as CLI and MCP; whole rebuild from CLI; setup connects agent apps (**Craft-reported**).
- **Simple vs Advanced:** Guided four-step UI vs full workbench sharing one engine (**Craft-reported**).
- **Clean room default:** Refuse inner reads; Deep opts in to full tooling including optional Ghidra; still **not** OS sandbox (**Craft-reported**).
- **Evidence paging:** Summaries first; browse large evidence via dedicated tool (**Craft-reported**).
- **Host-neutral AI:** User's agent binaries and accounts; Craft does not hold credentials (**Craft-reported**).
- **Shared agent standards:** `AGENTS.md` from craft-contrib; MCP must not start without automation read/write roots (**target-repo-observed**).
- **Not claimed:** Craft is not a substitute for legal clean-room program review or agent OS permissions (**Craft-reported** honesty themes).

No README screenshots, tool catalog, or standards body reproduced in-repo.

---

## Relationship to sibling comparisons

| Sibling | What it owns | This document owns |
| --- | --- | --- |
| [Morluto REA × TIED](morluto-rea-reverse-engineering-vs-tied-agent-management.md) | REA MCP catalog, npm setup, Hopper/Ghidra seam | **End-to-end Study→Build→Check→Ready** product loop + clean-room **default** |
| [RepoPact × TIED](repopact-core-repository-governance-vs-tied-agent-management.md) | Work items, governance JSON, `validate` | **Target inspection + rebuild**, not in-repo work-item lifecycle |
| [Traefik × TIED](traefik-harness-platform-vs-tied-agent-management.md) | Harness vs platform three-layer model | **Craft MCP vs TIED YAML MCP** coexistence in one IDE |
| [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md) | Harness reliability / telemetry | Craft **approval cards** for agent commands (product UX) |
| [Google agent skills × TIED](google-agent-skills-vs-tied-agent-management.md) | Ship skills like products | Craft as **installed engine + MCP**, not stdd skill author |
| [Persante SDD × TIED](persante-sdd-skills-vs-tied-agent-management.md) | Wiki spec/tasks in **your** repo | Craft studies **third-party** targets and emits **new** trees |
| [Open governance × TIED](open-governance-cannot-sense-vs-tied-agent-management.md) | Repo governance without sensing | **Inspection tools** as sensing—outside TIED token graph |

Methodology composition matrix **§2 new row**: **Defer** (sponsor).

---

## Harness lessons → TIED agent management

### Evidence-first external investigation

| Craft pattern | TIED surface | Notes |
| --- | --- | --- |
| Evidence records + limitations | Proof boundary, claims-evidence review MCP | **Align** discipline |
| Evidence browse / paging | Working folders, envelope evidence | **Composable** |
| Advanced workbench ledger | CITDP honesty (`provisional` / `inferred`) | **Align** vocabulary |
| "Just look inside" without build | Question-only sponsor scope | **Composable** |

### Study → build → check loop vs TIED dev cycle

| Craft pattern | TIED surface | Notes |
| --- | --- | --- |
| Agent builds new project | TDD unit-first on **tied-project** intent | **Tension** — different "done" |
| Check vs original | Composition/E2E tests vs IMPL pseudo-code | **Tension** — similarity ≠ traceability |
| Refine until close | LEAP on stack drift | **Composable** operator habit |
| Approval before command | Sponsor costly choices, Smart Mode | **Align** human gate spirit |

### Clean room, Deep, and security honesty

| Craft pattern | TIED surface | Notes |
| --- | --- | --- |
| Tool refusal in clean room | Jev tool safety, explicit scope | **Composable** |
| Deep mode explicit opt-in | Costly choice on consequence ladder | **Align** |
| Not an OS sandbox | AGENTS.md honesty; **Defer** host sandbox | **Align** with RepoPact admission honesty |
| GPL read prohibition in AGENTS.md | Methodology license policy in clients | **Defer** legal review |

### MCP, CLI, and dual-server IDE risk

| Craft pattern | TIED surface | Notes |
| --- | --- | --- |
| `craft-anything-cli mcp` + roots | TIED YAML MCP + `TIED_BASE_PATH` | **Tension** — install order, wrong-tree writes |
| 320-tool catalog | Smaller TIED MCP surface | **Gap** each direction |
| Setup wires coding agents | `tied-install.sh` skills | **Composable** if documented |
| craft-contrib AGENTS.md | AGENTS.md methodology loader | **Tension** (filename) |

### Product UI vs headless harness

| Craft pattern | TIED surface | Notes |
| --- | --- | --- |
| Simple project page | Cursor chat + checklist tracker | **Defer** UX choice |
| Similarity score display | Test reports, verify output | **Tension** — metrics differ |
| SonarCloud / CodeRabbit badges | CI in stdd; not TIED proof | **not_measured** |

---

## Touchpoint 1 — RESOLVE

| Craft term | TIED preferred term / surface | Disposition |
| --- | --- | --- |
| **Study** | Impact discovery, source graph read (when enabled) | **Tension** |
| **Build** (agent output) | Implement via TDD + LEAP | **Tension** |
| **Check** | Tests + `tied_verify` when enrolled | **Tension** |
| **Evidence record** | Gate receipts, working evidence | **Composable** |
| **Clean room** | Sponsored scope + tool policy | **Composable** |
| **Deep mode** | Costly choice | **Align** |
| **ToolSpec / MCP tool** | TIED MCP tools, skills | **Tension** |
| **IMPL essence_pseudocode** | — | **Gap** in Craft story |
| **ROADMAP / STATUS** | REQ/IMPL status, checklist tracker | **Tension** |
| **craft-contrib AGENTS.md** | AGENTS.md + skills | **Tension** |

### Disposition key

| Disposition | Meaning |
| --- | --- |
| **Align** | TIED already encodes similar handoff or proof intent (different mechanics). |
| **Composable** | Side-by-side in operator workflow without equivalence claims. |
| **Tension** | Both claim "authority" or "done"; operator must pick order. |
| **Gap** | Craft ships machinery TIED core does not. |
| **Defer** | Install paths, legal clean room, matrix row — sponsor-owned. |

### Claim labeling

- Craft claims: **Craft-reported** / **target-repo-observed** / **Storytold-reported**
- TIED behavior cited: **TIED-existing**
- Suggestions below: **Recommendation-only**
- Unscoped experiments: **`not_measured`**

---

## Primary capability matrix

| Concern | Craft COG | TIED COG | Disposition | Rationale |
| --- | --- | --- | --- | --- |
| External target inspection | Rust engine + 320 tools | Optional REA/Open Ontologies MCP (**Defer**) | **Gap** / **Composable** |
| Rebuild new project | Coding-agent loop in workspace | Client code via CITDP + TDD | **Tension** |
| Similarity / check | Product comparators | Test pyramid + verify | **Tension** |
| Evidence discipline | Ledger + confidence fields | Envelope / claims review | **Align** |
| Operator approval UX | Approval cards | Sponsor ladder, gate validate | **Composable** |
| Clean room policy | Engine tool refusal | Scope + tool safety narrative | **Composable** |
| MCP catalog size | Domain inspection | Project YAML + validate | **Tension** |
| AGENTS.md contract | craft-contrib RFC 2119 | Methodology loader | **Tension** |
| Automation FS roots | MCP read/write roots required | `TIED_BASE_PATH` for YAML | **Align** intent |
| Methodology inheritance | App repo standards | Read-only `tied-bundle/` | **Gap** each direction |
| REQ graph truth | — | `tied-project/` MCP writes | **Gap** Craft |
| Implement-complete gates | Ready / operator | **`tied_checklist_gate_validate`** | **Tension** |
| LEAP on drift | Refine loop | IMPL→ARCH→REQ | **Composable** |
| Dual MCP in Cursor | Craft + agent MCPs | TIED YAML MCP | **Tension** |
| Formal conformance corpus | craft-common-actions CI | Token graph + consistency tool | **Composable** |
| Effectiveness proof | Early alpha + vendor CI badges | Evaluation charter | **not_measured** |
| Token mint from comparison | — | **`add-feature`** only | **Align** policy |

---

## Authority boundary

```mermaid
flowchart TB
  subgraph craftPlane [Craft Anything product Craft-reported]
    study[Study inspection tools]
    build[Build coding agent output]
    check[Check similarity]
    ev[Evidence records ledger]
    cr[clean room vs Deep policy]
    mcp[craft-anything-cli mcp]
  end
  subgraph harnessAdj [TIED harness adjacent]
    cursorSkills[Cursor skills tied-install]
    agentAg[AGENTS.md methodology loader]
    trackers[checklist trackers working folders]
    craftSetup[Optional Craft MCP setup]
  end
  subgraph tiedCore [TIED platform adjacent core]
    yamlMcp[TIED YAML MCP tied-project]
    bundle[tied-bundle read-only]
    gates[checklist gates tied_verify]
    pseudo[IMPL essence_pseudocode]
    sponsor[sponsor consequence ladder]
  end
  operator[Sponsor reviewer agent]
  operator --> study
  study --> ev
  build --> check
  cr --> study
  mcp --> study
  operator --> craftSetup
  operator --> cursorSkills
  operator --> agentAg
  operator --> yamlMcp
  check -.->|not REQ truth| yamlMcp
  yamlMcp --> gates
  bundle --> agentAg
  gates --> pseudo
  pseudo --> sponsor
```

**Craft Anything** governs **understanding and optionally recreating external targets** with evidence and product checks. TIED **REQ graph truth**, **MCP project writes**, and **checklist gates** remain authoritative for methodology implement-complete in this repository.

---

## Anti-patterns (Craft lessons → TIED risk)

| Risk | Symptom | TIED-oriented remedy |
| --- | --- | --- |
| Check = implement-complete | Similarity OK, YAML/tests stale | **`tied_validate_consistency`** on TIED changes |
| Craft MCP = YAML authority | Agent edits wrong tree | **`tied_config_get_base_path`** each session |
| Dual `AGENTS.md` confusion | Follow craft-contrib rules on TIED REQ work | Declare **authority plane** (costly choice) |
| Deep mode without sponsor | Full target reads on sensitive assets | **Consequence ladder** + legal **Defer** |
| Evidence = REQ proof | Paste ledger into REQ detail | LEAP only via **`add-feature`** |
| Pasting vendor README into repo | Full craft-anything in `docs/` | Wave 1 stub + TL;DR only |
| Comparison mints REQ | Tokens in markdown | **`add-feature`** only |
| Rebuild output in `tied-project/` | Unreviewed agent tree collides with tokens | Isolate output; trace via CITDP |
| SonarCloud green = TIED verify | Vendor badge mistaken for gates | **`tied_verify`** when enrolled |
| Clean room = security guarantee | Under-weight agent filesystem risk | Honest **Defer** for OS/tool permissions |

---

## Compose-don't-replace table

| Tune with Craft-inspired practice | Keep TIED authority |
| --- | --- |
| Use Craft MCP for **sponsored** external target study (Morluto/REA alternative) | **`tied-project/`** writes only via tied-yaml MCP |
| Mirror **approval-before-command** discipline in harness notes | Checklist gates unchanged |
| Label investigation evidence **provisional** in working folders | REQ status rules + verify when enrolled |
| Document **dual MCP** install order (Craft vs TIED) | No default bundling in `tied-install` |
| Pair **Check** narrative with test pyramid on **your** implement | IMPL **essence_pseudocode** remains logic contract |

---

## Bounded operator recommendations (Recommendation-only)

1. **Separate planes** — Craft optimizes **external target → new artifact**; TIED optimizes **REQ → tests → gates** in the traced repo; state which is active before edits.
2. **Do not waive gates** — Craft **Ready** does not replace **`tied_checklist_gate_validate`** or **`tied_validate_consistency`** on TIED-tracked work.
3. **MCP hygiene** — Register Craft MCP with automation roots; confirm **TIED_BASE_PATH** before any project YAML mutation (**TIED-existing**).
4. **Clean room is product policy** — Not a substitute for sponsor legal review or agent sandbox choices (**Defer** costly).
5. **Read REA sibling** — [Morluto × TIED](morluto-rea-reverse-engineering-vs-tied-agent-management.md) for alternate RE MCP setup patterns.
6. **Capture method** — Off-repo fetch only; store [receipt](../../tied-project/working/DOC-CRAFT-ANYTHING-COMPARISON/evidence/url-fetch-receipt.md) themes.

---

## Phased recommendations (doc-first)

| Phase | Action | Status |
| --- | --- | --- |
| **0** | Wave 1 stub + this analysis + git allowlist + DOC working folder | **Done** (2026-11-21) |
| **1** | Operator guide: Craft MCP + TIED YAML MCP in one Cursor window | **Defer** |
| **2** | [methodology-composition-matrix.md](methodology-composition-matrix.md) row: external rebuild engines | **Defer** |
| **3** | Pilot rebuild of **non-TIED** fixture with evaluation charter | **OutOfScope** unless sponsor scopes |
| **4** | Cross-link [harness-trace-observation-loop.md](../../tied-bundle/docs/harness-trace-observation-loop.md) to Craft approval-card pattern | **Defer** |

### Wave 3 handoff (no YAML from this skill)

| Initiative | Change class | Promotion path |
| --- | --- | --- |
| Dual-MCP operator guide | Doc compose | Doc PR / `non-tied-plan` |
| Matrix §2 row | Costly inventory | Sponsor approval → doc edit |
| Bundle Craft CLI in client install | Infrastructure | **Defer** |
| REQ for external-target study workflow | Behavior | **`add-feature`** scoped |

---

## Explicit non-adoptions

- **Craft Anything as TIED system of record** — does not replace **`tied-project/`** YAML (**Align** policy).
- **Similarity checks** substituting **`tied_verify`** — different contracts (**Tension**).
- **Default clean room** as legal clean-room program — sponsor/legal **Defer**.
- **craft-contrib AGENTS.md** overriding methodology **AGENTS.md** in this repo — **Tension**; operator must choose.
- **Minting REQ/ARCH/IMPL from this comparison** — forbidden; use **`add-feature`** only.
- **Vendor CI badges** as TIED effectiveness proof — **`not_measured`**.

---

## Proof boundary

- Wave 1–2 artifacts are **outreach / reference** only; they do not assert implement-complete for any TIED REQ.
- Craft alpha status, rebuild accuracy, and badge narratives are **Craft-reported**; stdd has **not** run Craft against this methodology repo (**not_measured**).
- TIED checklist gates, **`tied_verify`**, and adversarial inquiry (when enrolled) remain implement-complete authority for TIED-tracked changes (**TIED-existing**).
- Star counts and SonarCloud/CodeRabbit labels are **not** TIED effectiveness evidence.

---

## Related documents

- Wave 1 stub: [craft-anything-study-rebuild.md](craft-anything-study-rebuild.md)
- Working plan: [PLAN-refine-pass1.md](../../tied-project/working/DOC-CRAFT-ANYTHING-COMPARISON/PLAN-refine-pass1.md)
- Template: [external-service-three-wave-comparison-template.md](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- RE MCP sibling: [morluto-rea-reverse-engineering-vs-tied-agent-management.md](morluto-rea-reverse-engineering-vs-tied-agent-management.md)
- Repo governance sibling: [repopact-core-repository-governance-vs-tied-agent-management.md](repopact-core-repository-governance-vs-tied-agent-management.md)
- Seam reference: [traefik-harness-platform-vs-tied-agent-management.md](traefik-harness-platform-vs-tied-agent-management.md)