# Securing the Agentic AI Era: Practical Lessons from Our Security Team

| Field | Value |
| --- | --- |
| **Source** | [XY.AI Labs — Securing the Agentic AI Era](https://www.xy.ai/tech-behind-xyai/securing-the-agentic-ai-era) — full article text is **not** stored in this repository |
| **Authors** | XY.AI Labs Security Team (**XY-reported**) |
| **Published** | 2026-11-19 (**XY-reported**, page metadata) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the article body. |
| **Captured** | 2026-11-23 (summary for analysis) |
| **Analysis (sibling)** | [xy-ai-securing-agentic-ai-era-vs-tied-agent-management.md](xy-ai-securing-agentic-ai-era-vs-tied-agent-management.md) |
| **Related capture (sibling)** | [xy-developer-mcp.md](xy-developer-mcp.md) (same vendor; different topic — developer MCP) |

---

## Why this file has no article body

An off-repo read was used to author the sibling analysis, but the **full post is not kept in-repo**. This stub retains metadata, **TL;DR**, and pointers. Read the post at the **Source** link; do not paste article prose back into this repository.

---

## TL;DR

Summarizes themes used in the sibling analysis (**XY-reported**; not independently verified here).

- **Probability framing:** Security is presented as reducing viable attack paths and payoff, not eliminating attacks (**XY-reported** position).
- **Attacker capability gap:** Agentic AI is said to narrow the gap between unsophisticated automated attackers and skilled ones (patch analysis, dependency discovery, chaining weaknesses) (**XY-reported**).
- **Supply-chain example:** A malicious package install script in a coding-assignment repo harvesting env vars, credentials, and deployment secrets; cites a major exchange incident as an illustration (**XY-reported**).
- **Immutable minimal containers:** `FROM scratch`-style images with one binary, a strictly read-only root filesystem, and no shell or package manager, to block living-off-the-land and persistence (**XY-reported**). Trade-off acknowledged: no production shell; rely on telemetry and local reproduction.
- **Short-lived secrets:** Automated, continuously validated rotation of infrastructure credentials, API keys, and tokens, modeled on automated TLS certificate renewal; services accept refreshed credentials without downtime (**XY-reported**).
- **One-button credential reset:** Any technical staff member can roll credentials during and after a suspected compromise (**XY-reported**). Vendors without rotation APIs may factor into vendor selection (**XY-reported** stance).
- **Maturity:** Author states the architecture is "still evolving"; no metrics, intervals, or tooling named (**XY-reported**).

---

## Notes for stdd readers

- Claims above are **summary-only** for comparison traceability. They are **not** independently verified and must not be treated as TIED methodology proof.
- This post is **vendor security positioning** for a healthcare agent product, not a TIED product spec. Wave 2 maps its mechanisms to TIED **agent-management** surfaces only — **not** adoption of read-only container images or credential-rotation tooling as TIED core.
- Effectiveness of XY's controls is **`not_measured`** in stdd.
- **Wave 3 compose:** [agent-credential-scope-compose.md](../../tied-bundle/docs/agent-credential-scope-compose.md) — names-in-scope and short-lived token literacy ([REQ-TIED_XY_AI_AGENT_CREDENTIAL_SCOPE_WAVE3](../../tied-project/requirements/REQ-TIED_XY_AI_AGENT_CREDENTIAL_SCOPE_WAVE3.yaml)).
- **Wave 2:** [xy-ai-securing-agentic-ai-era-vs-tied-agent-management.md](xy-ai-securing-agentic-ai-era-vs-tied-agent-management.md) — agentic security posture × TIED agent management (**reference only**).
