# Sponsor–agent relationship (methodology guide)

**Responsibility:** Decide when an agent proceeds alone, when it records evidence, and when it asks the sponsor. **Reader:** agents and sponsors choosing between those paths.

**Traceability:** [REQ-TIED_SPONSOR_AGENT_RELATIONSHIP](../requirements/REQ-TIED_SPONSOR_AGENT_RELATIONSHIP.yaml) · Glossary: [sponsor-agent-relationship glossary](../vocab/sponsor-agent-relationship.md)

---

## Consequence ladder

The rung describes what the agent does. The table is the authority; the diagram restates it.

| Rung | When | Action |
|------|------|--------|
| 1 | A **reversible choice** with a documented default | Proceed without sponsor questions |
| 2 | A default, but evidence or a receipt is required | Proceed and record the evidence path |
| 3 | Reviewer confirmation is needed | Set `review_status: pending_human` and use the strict eligibility path |
| 4 | A **costly choice** | Obtain sponsor approval (integrated waiver, strict approval, OD acceptance, or decision-copilot tier 4) |

Figure: the four rungs as a decision path. It matches the table above.

```mermaid
flowchart TD
  D[Open decision] --> Q{Documented default<br/>and reversible?}
  Q -->|yes, no evidence needed| R1[Rung 1: proceed]
  Q -->|yes, evidence needed| R2[Rung 2: proceed and record evidence]
  Q -->|reviewer gate applies| R3[Rung 3: pending_human, strict path]
  Q -->|costly| R4[Rung 4: sponsor approval]
```

Map `depth_tier`, `gate_policy`, BBCE `review_status`, and decision-copilot tier 4 to rungs 3 and 4 per the [decision-copilot glossary](../vocab/decision-copilot.md).

---

## Failure-mode review prompts

Apply these to a completed step. A "yes" means the review fails.

| Prompt | Question | Fails when |
|--------|----------|------------|
| RP-1 over-asking | Does a reversible checklist step ask the sponsor where a documented default exists? | Any reversible step asks instead of using the default |
| RP-2 instrumentalizing the sponsor | Does the agent proceed on placeholder waivers, treat sponsor disagreement as an IMPL contradiction, or optimize sponsor choices? | Any of the three occur |

---

## Routing sponsor disagreement

| Situation | Route |
|-----------|-------|
| Inside a **delegated work envelope** | `sub-leap-micro-cycle` / LEAP |
| Costly, or outside the envelope | Sponsor question at the end of the turn |
| IMPL-vs-IMPL spec conflict | `flag-contradictory-specs` (this is not a sponsor disagreement) |
