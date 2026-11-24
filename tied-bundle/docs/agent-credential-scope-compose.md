# Agent credential scope × TIED — compose guide

**Traceability:** [REQ-TIED_XY_AI_AGENT_CREDENTIAL_SCOPE_WAVE3](../../tied-project/requirements/REQ-TIED_XY_AI_AGENT_CREDENTIAL_SCOPE_WAVE3.yaml) · [ARCH-TIED_XY_AI_AGENT_CREDENTIAL_SCOPE_WAVE3](../../tied-project/architecture-decisions/ARCH-TIED_XY_AI_AGENT_CREDENTIAL_SCOPE_WAVE3.yaml) · [IMPL-TIED_XY_AI_AGENT_CREDENTIAL_SCOPE_WAVE3](../../tied-project/implementation-decisions/IMPL-TIED_XY_AI_AGENT_CREDENTIAL_SCOPE_WAVE3.yaml)

**Pair-read:** [XY.AI × TIED agent management](../../docs/comparisons/xy-ai-securing-agentic-ai-era-vs-tied-agent-management.md) (Wave 2) · [XY.AI capture stub](../../docs/comparisons/xy-ai-securing-agentic-ai-era.md) (Wave 1, metadata and TL;DR only)

---

## Proof boundary

- This guide is **doc-only compose**. It adds no gate, no MCP tool behavior, and no YAML semantics.
- Vendor claims stay **XY-reported**. TIED effectiveness of credential practices is **not_measured**.
- Credential storage, rotation, and token issuance belong to the **client platform**. TIED states the planning rules only.
- Checklist gates (`tied_checklist_gate_validate`, `tied_verify`) are not replaced by any credential practice here.

## Scope slice

Applies when an agent workflow (plan, refine, build, or close-out) touches **production credentials** or uses **agent-driven MCP or CLI** access that needs credentials.

Out of scope: where secrets are stored, how they rotate, and which vendor issues them.

## Rule 1 — names in scope, never values

When a plan touches production credentials, its `PLAN.md` (or the plan-mode handoff) must list the **credential names** in scope. Record names only.

- Good: `credential_names_in_scope: [CLIENT_DEPLOY_TOKEN, CLIENT_DB_READONLY_URL]`
- Bad: any line that contains the value, a partial value, a masked-but-recoverable value, or a copied `.env` line.

Values never go into the repository, YAML records, tracker files, prompts, evidence, or chat transcripts. Reference the secret store or environment variable by name only.

If no production credentials are touched, the field is `none`.

## Rule 2 — prefer short-lived, scoped tokens

For agent-driven MCP or CLI use, prefer tokens that are:

- **Short-lived:** lifetimes set by client platform policy.
- **Scoped:** only the permissions this plan needs.

TIED does not specify lifetimes, issuers, or tooling. Where the client has a written policy, follow it and cite it. The client-owned credential rules are in [client-hosted-git-extension-appendix.md](client-hosted-git-extension-appendix.md) (credentials, token handling). Link that appendix rather than restating it.

## Pair-read checklist (operator)

1. Does the plan touch production credentials? If yes, list names in scope (Rule 1).
2. Does the agent use MCP or CLI access? If yes, confirm the token is scoped and short-lived under client policy (Rule 2).
3. Is any value about to be written into a repo file, YAML, or prompt? If yes, stop and reference the name instead.

## CITDP prompt

When drafting CITDP `risk-assessment` for a plan in this scope:

- Record `credential_names_in_scope` (names only) in the plan.
- Record the client policy reference for token lifetime and scope.
- Mark any mitigation that depends on client infrastructure as **Defer** to that client, not as a TIED gate.

## Anti-patterns

| Anti-pattern | Why it is wrong | Remedy |
| --- | --- | --- |
| Pasting a token value into `PLAN.md`, a tracker, or evidence | Leaks the secret into version control | Name the variable only |
| Treating "names in scope" as proof that access is safe | It records scope, not safety | Pair with client policy reference |
| Using a long-lived admin token for agent MCP work | Widens blast radius | Use a scoped, short-lived token per client policy |
| Citing XY.AI rotation claims as TIED proof | Vendor-reported, unverified | Label **XY-reported** and **not_measured** |
| Adding a TIED gate for credential hygiene in this REQ | Out of scope (doc-only compose) | Route any enforced check through `add-feature` |
