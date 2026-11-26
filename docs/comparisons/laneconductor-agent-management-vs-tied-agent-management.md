# LaneConductor × TIED agent management

| Field | Value |
| --- | --- |
| **Purpose** | Map LaneConductor's **plan-as-git-files, lane pipeline, and post-run token attribution with sub-agent handoff** to TIED in this repository — emphasis on what TIED already records, what it does not measure, and where the vendor's cost lens could inform TIED's harness-adjacent work. |
| **Audience** | Sponsors, harness authors, prompt-type operators, methodology owners |
| **Source URL** | [LaneConductor article](https://laneconductor.com/posts/stop-guessing-what-your-agent-is-doing.html) (LaneConductor, 2026-11-22); [repository](https://github.com/meller/laneconductor) (last push 2026-11-25) |
| **Article capture (sibling)** | [laneconductor-stop-guessing-what-your-agent-is-doing.md](laneconductor-stop-guessing-what-your-agent-is-doing.md) — read-only; **reference only** |
| **Repository capture (sibling)** | [laneconductor-repository.md](laneconductor-repository.md) — read-only; **reference only** |
| **Status / date** | Outreach / analysis snapshot, **2026-11-26** — **reference only; this document does not mint REQ/ARCH/IMPL tokens** |
| **Executable follow-up** | None scoped. Phase 1+ items are Defer (see §11). |
| **Distinct from** | [markrussinovich-agent-session-insights](markrussinovich-agent-session-insights-vs-tied-agent-management.md) (session insight extraction — overlap only on cost attribution); [afurmanov-harness-profiler](afurmanov-harness-profiler-vs-tied-agent-management.md) (profiling method); [cursor-harness-engineering](cursor-harness-engineering-vs-tied-agent-management.md) and [langchain-harness-engineering](langchain-harness-engineering-vs-tied-agent-management.md) (telemetry and trace benches). This doc owns the **track/lane file model, the context-carry cost finding, and the sub-agent-default argument**. |
| **TIED anchors (reference only)** | [AGENTS.md](../../AGENTS.md), [agent-req-implementation-checklist](../../tied-bundle/docs/agent-req-implementation-checklist.md), [harness-trace-observation-loop](../../tied-bundle/docs/harness-trace-observation-loop.md), [feedback-to-tied](../../tied-bundle/vocab/feedback-to-tied.md), [tied-yaml-mcp](../../tied-bundle/vocab/tied-yaml-mcp.md), [quality-assurance](../../tied-bundle/vocab/quality-assurance.md) |

---

## 1. Executive summary

**LaneConductor's centre of gravity** is making a single unit of agent work legible: a track is a folder of Markdown files in git (plan, spec, test, state, conversation), worked through lanes, shown on a board, and measured after the run by joining session records to git history. Its most distinctive claim is cost-side: the author reports that per-reply cost is dominated by re-reading accumulated context, and that fresh-context sub-agents are cheaper than long main-session work. All figures are **LaneConductor-reported** and come from a single personal repository.

**TIED's centre of gravity** is traceable, gate-checked engineering: REQ/ARCH/IMPL YAML as project truth, checklist gates and `tied_verify` as completion authority, evidence envelopes, and a harness observation loop that captures observations without auto-minting records. TIED already has a plan-as-files surface (working folders, trackers, PLAN documents) and an observation surface (`feedback` and harness-trace observations). It does **not** currently attribute token or context cost per lane or phase.

**Compose, don't replace.** LaneConductor's file-based track model and board are a harness-adjacent presentation and workflow layer. TIED's authority (gates, MCP-only YAML writes, sponsor consequence ladder) stays where it is. The one area with real overlap and a possible composition is **measurement of context-carry cost and sub-agent handoff** as a non-authoritative observation. Any such addition would be Defer until a sponsor scopes it.

## 2. Source summary (LaneConductor claims only)

Every metric below is **LaneConductor-reported**.

- Track = folder of plain files in git; plan is a checkbox list; agent ticks boxes when task and check pass.
- Board reads git state; shows running phase, failed checks, parked items.
- Post-run analysis joins session records with track history; reports cost per lane and phase; no self-reporting by the agent.
- Main finding (author's sample): context carried per reply dominates cost. Example: a small track of about 20 minutes produced roughly 43,600 output tokens against roughly 15.8 million cache-read tokens (about 360×); a planning step began with about 958,000 tokens of history.
- Sub-agent starts cost about 13,000–16,000 tokens; the default was changed so lane work goes to a sub-agent unless the user says otherwise.
- Estimated about 2 billion cache-read tokens could be avoided across the author's sessions (about $200 at stated prices; extrapolated to about $90,000 per year for 100 developers — the article calls this "a multiplication, not a forecast").
- Limits stated by the author: one repository; 24 of 47 lane runs lacked recorded start times, so durations are inferred; time-window attribution can double-count overlapping work.
- Rule-based recommendations (High/Medium/Low) computed from token thresholds over the last ten tracks; the author reports a rule firing on all ten tracks.
- Privacy claim: analysis is local, reads session records, makes no network request, and counts tokens, times, and tool names rather than message content.

## 3. Relationship to sibling comparisons

- **Session insights** (Markrussinovich): both analyse session records. This doc does not re-analyse insight extraction. It only addresses the cost-per-lane and sub-agent-default angle.
- **Harness profiler** (Afurmanov): profiling method is owned there. Not repeated here.
- **Cursor and LangChain** analyses own telemetry and trace-bench territory. Cross-link only.
- **Uber agent skills** and **lazycodex** own skill optimisation and harness packaging. Not analysed here.

## 4. Harness lessons → TIED agent management

### 4a. Visible plan as files

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Track folder with plan, spec, test, state | Working folders under `tied-project/working/DOC-*` and `REQ-*`; `checklist-tracker-*.yaml`; PLAN documents | **TIED-existing.** TIED is stricter: state is validated through YAML and MCP, not only Markdown checkboxes. |
| Agent ticks a box when check passes | `tied_verify`, `tied_checklist_gate_validate` | **TIED-existing.** The gate is authoritative. A checkbox is not a gate receipt. |
| Board as view of git state | Project lint, backlog, and checklist views (`tied_backlog`, `tied_project_lint`) | **TIED-existing** in query form. A visual board is **Defer**. |

### 4b. Cost and context observability

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Per-lane token attribution from session records | No equivalent per-lane cost record in TIED core | **Gap** (observational). Harness-adjacent only. Must stay non-authoritative. |
| Context-carry cost as the dominant term | Harness-trace observation loop captures failure modes, not token economics | **Gap**, Recommendation-only to record as an observation dimension. |
| Local-only analysis, no network, no content | Feedback capture and privacy handling in `feedback-to-tied` | **Composable.** Same privacy stance is already a TIED expectation. |

### 4c. Sub-agent handoff

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Lane work defaults to a fresh-context sub-agent | Sponsor and prompt-type operating rules; no TIED default for sub-agent handoff of gated work | **Tension.** A default is a behaviour and sponsor-owned choice. Not adoptable as a doc change without scoping. |
| Sub-agent starts cheap relative to long main sessions | Not measured in TIED | **`not_measured`**. The vendor figure is one author's sample. |

### 4d. Rule-based recommendations

| External pattern | TIED surface | Notes |
| --- | --- | --- |
| Threshold rules ranked High/Medium/Low over recent runs | Observation and feedback capture; LEAP proposals | **Tension.** TIED routes improvement through LEAP proposals and sponsor approval. Rules must not auto-apply or mint records. |

## 5. Touchpoint 1 — RESOLVE

| Term | Disposition | Notes |
| --- | --- | --- |
| Track | Compose | TIED uses working folders and REQ tokens. A "track" is a vendor term. Do not add to vocabulary. |
| Lane / phase | Defer | Vendor pipeline names. TIED workflow vocabulary is owned elsewhere. |
| Board | Defer | Presentation layer. |
| Context-carry cost | Gap | Candidate observation dimension only. Not a vocab term yet. |
| Sub-agent handoff default | Defer | Sponsor-owned behaviour. |

**Claim labelling:** `LaneConductor-reported` for all numbers; `TIED-existing` for surfaces named in §4; `Recommendation-only` for §10; `Defer` for §11 phase 1+; `not_measured` for TIED effectiveness of any of these ideas.

## 6. Primary capability matrix

| # | Concern | TIED COG | Disposition | Rationale |
| --- | --- | --- | --- | --- |
| 1 | Plan visible before code | Working plans, `feature_plan`, `feature_tasks` | Align | Already present. |
| 2 | Progress visible without a chat | `tied_backlog`, `tied_project_lint`, trackers | Align (query), Defer (visual board) | Board is presentation. |
| 3 | Completion authority | `tied_verify`, checklist gates | Align | TIED keeps gate authority; vendor tick-box is not authoritative. |
| 4 | Per-lane token attribution | None | Gap | Observational; not a gate. |
| 5 | Context-carry as cost driver | None as measured term | Gap | `not_measured`. |
| 6 | Sub-agent fresh-context default | Not a TIED default | Tension | Sponsor-owned behaviour. |
| 7 | Rule-based recommendations | LEAP proposals, sponsor approval | Tension | Must not auto-apply. |
| 8 | Privacy: local, no content | Feedback privacy handling | Composable | Same stance. |
| 9 | Live board artifact | None | Defer | Vendor product surface. |
| 10 | Multi-plugin packaging | Bundle/install model | Defer | Packaging is not a TIED concern here. |
| 11 | Quality gates decide done | Gates | Align | Vendor agrees gates decide completion. |
| 12 | Self-application of analysis | Harness observation loop | Composable | Same pattern as TIED's own review. |

## 7. Authority boundary

```mermaid
flowchart LR
  ext[LaneConductor track files and board]
  obs[Session-record cost observation]
  harness[Harness-adjacent presentation]
  tied[TIED core: REQ/ARCH/IMPL YAML, gates, tied_verify, MCP writes]
  sponsor[Sponsor consequence ladder]
  ext --> harness
  obs -. observation only .-> harness
  harness -->|no direct write| tied
  sponsor --> tied
```

Observations never write YAML. Checkboxes and boards never stand in for gate receipts. Rules never auto-apply.

## 8. Anti-patterns

| Vendor lesson | TIED risk | Remedy |
| --- | --- | --- |
| A tick-box plan is the progress record | Treating a Markdown checkbox as completion | Keep `tied_verify` and gate receipts as completion authority. |
| Cost per lane is the headline metric | Optimising token spend over evidence quality | Keep cost as an observation; never a gate input. |
| Sub-agent default for all lane work | Losing context needed for gated decisions | Sponsor decides per consequence tier. |
| Rules ranked by counts over recent runs | Auto-acting on noisy small samples | Route through LEAP proposals with sponsor approval. |
| Pasting vendor article into repository paths | Source-copy violation | Link and paraphrase only (this doc set). |

## 9. Compose-don't-replace table

| Vendor element | TIED stance | Where it lives |
| --- | --- | --- |
| Track folder layout | Keep TIED's working folders and YAML authority | `tied-project/working/`, MCP |
| Board view | Defer | — |
| Cost attribution | Compose as observation if scoped | Harness observation path (`tied_feedback_capture_observation`), not gate |
| Sub-agent default | Keep sponsor-owned | Operator rules |
| Rule recommendations | Compose as candidate LEAP input | LEAP proposal queue |

## 10. Bounded operator recommendations (Recommendation-only)

1. Record context-carry cost as an **observation dimension** (not a gate) in the harness-trace observation loop, when next revised. Owner: harness-trace maintainers. Evidence: none yet; `not_measured`.
2. Before any sub-agent default is adopted for TIED work, have the sponsor decide per consequence tier. Do not change defaults from this doc.
3. Keep TIED's gate and MCP authority unchanged. Do not treat any vendor board or checkbox as completion evidence.
4. If cost attribution is ever scoped, reuse the privacy stance: tokens, times, and tool names only; no message content; no network.

## 11. Phased recommendations (doc-first)

| Phase | Item | Disposition | Owner |
| --- | --- | --- | --- |
| 0 | This comparison and the two captures | Done (reference only) | Operator |
| 1 | Context-carry observation dimension | Defer | Sponsor |
| 1 | Sub-agent handoff measurement study | Defer | Sponsor |
| 2 | Visual board | Defer (vendor-product surface) | — |
| 2 | Threshold rules as LEAP inputs | Defer | Sponsor |

Any phase 1+ item that changes enforced behaviour or YAML routes to `add-feature` → `build-plan` → `close-out`.

## 12. Explicit non-adoptions

- No adoption of the track folder as a replacement for REQ/ARCH/IMPL YAML.
- No adoption of a checkbox or board as gate evidence.
- No sub-agent default change from this document.
- No automatic rule application or LEAP minting from threshold rules.
- No cost figure from LaneConductor used as TIED evidence.
- No cloning of the repository into committed paths.

## 13. Proof boundary

- All LaneConductor figures are **LaneConductor-reported**, from one personal repository, with stated gaps (missing start times, possible double counting). They are not verified here.
- Repository review was limited to metadata and top-level layout. Skill bodies, `why-laneconductor.md`, and the explain command source were **not** read. No claim about them is made.
- TIED effectiveness of any idea above is **`not_measured`**.
- This document does not mint REQ/ARCH/IMPL tokens and does not call `tied_checklist_gate_validate`.

## 14. Related documents

- [laneconductor-stop-guessing-what-your-agent-is-doing.md](laneconductor-stop-guessing-what-your-agent-is-doing.md) (Wave 1 capture)
- [laneconductor-repository.md](laneconductor-repository.md) (Wave 1 capture)
- [external-service three-wave template](../../tied-bundle/docs/external-service-three-wave-comparison-template.md)
- [Markrussinovich session insights × TIED](markrussinovich-agent-session-insights-vs-tied-agent-management.md)
- [Afurmanov harness profiler × TIED](afurmanov-harness-profiler-vs-tied-agent-management.md)
- [Cursor harness × TIED](cursor-harness-engineering-vs-tied-agent-management.md)
- [LangChain harness × TIED](langchain-harness-engineering-vs-tied-agent-management.md)
- [Methodology composition matrix](methodology-composition-matrix.md)
