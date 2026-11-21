# WebMCP (website MCP bridge)

| Field | Value |
| --- | --- |
| **Source** | [webmcp.dev](https://webmcp.dev/) · [@jason.today/webmcp](https://www.npmjs.com/package/@jason.today/webmcp) · [jasonjmcghee/WebMCP](https://github.com/jasonjmcghee/WebMCP) |
| **Authors** | **target-repo-observed** — Jason McGhee (`jason_today` on npm); W3C evolution credited to **webmachinelearning/webmcp** (**maintainer-reported**) |
| **Published** | Demo site live **2026-11-20** fetch; npm **0.1.13**; repo `pushed_at` 2026-02-15 per API (**target-repo-observed**) |
| **Purpose** | External reference index for Wave 2 comparison — **link + summary only**; does not mint REQ/ARCH/IMPL tokens and does **not** reproduce the demo site or README body. |
| **Captured** | 2026-11-20 |
| **Analysis (sibling)** | [webmcp-website-mcp-vs-tied-agent-management.md](webmcp-website-mcp-vs-tied-agent-management.md) |
| **Plan (working)** | [PLAN-refine-pass1.md](../../tied-project/working/DOC-WEBMCP-COMPARISON/PLAN-refine-pass1.md) |

---

## Why this file has no article body

The WebMCP demo page, README, and release `webmcp.js` are read **off-repo** at the **Source** links. This stub retains metadata, **TL;DR**, and pointers only. Do not paste demo HTML, README mermaid blocks, or npm tarball contents into repository paths.

**Off-repo read:** [webmcp.dev](https://webmcp.dev/) · [github.com/jasonjmcghee/WebMCP](https://github.com/jasonjmcghee/WebMCP)

**Standards track (separate):** [webmachinelearning/webmcp](https://github.com/webmachinelearning/webmcp) — **maintainer-reported** as the evolving W3C-oriented line; Jason’s implementation is **not** spec-compliant per upstream README addendum.

---

## TL;DR

Summarizes themes for the sibling analysis (**WebMCP-reported** / **target-repo-observed** / **maintainer-reported** where noted; not independently verified in stdd).

- **Framing:** Let any website behave as an **MCP server** for the user’s desktop MCP client—expose **tools**, **prompts**, and **resources** from the page without sharing site API keys with the model vendor (**WebMCP-reported**).
- **UX:** Embeddable **widget** (default bottom-right); user pastes a **registration token** from the MCP client to pair browser tab with local bridge (**webmcp.dev** / README themes).
- **Developer API:** `registerTool`, `registerPrompt`, `registerResource`; **sampling** can prompt the human in a modal before returning a completion to the page (**webmcp.dev** themes).
- **Local bridge:** MCP client ↔ Node MCP server ↔ **localhost WebSocket** ↔ browser page; domain-based channel scoping and prefixed tool names (**README architecture themes**).
- **Client setup:** `npx @jason.today/webmcp` with auto-config for Claude, Cursor, Cline, Windsurf, or raw `--mcp` JSON (**README themes**).
- **Security posture:** Registration tokens mitigate abuse of localhost bridge; maintainer notes ideal future is explicit browser permission (**maintainer-reported**).
- **Multi-tab:** Several sites may register simultaneously; client sees merged tool namespace (**README themes**).
- **License / stack:** MIT; uses `@modelcontextprotocol/sdk` (**target-repo-observed** npm metadata).
- **Spec fork:** Early proposal; sponsors evaluating standards should read **webmachinelearning/webmcp** — Jason repo labeled **non-compliant** (**maintainer-reported**).

---

## Notes for stdd readers

- Claims above are **summary-only** for comparison traceability. They are **not** TIED methodology proof unless labeled **TIED-existing** in Wave 2.
- WebMCP is a **harness-adjacent tool surface** for **consumer/web apps**, not TIED **project YAML** authority. Wave 2 maps **MCP plane separation**, **human sampling gates**, and **sponsor costly choices** on trusting arbitrary sites — not adoption as TIED core.
- Security effectiveness and spec convergence are **`not_measured`** in stdd.
- **Wave 2:** [webmcp-website-mcp-vs-tied-agent-management.md](webmcp-website-mcp-vs-tied-agent-management.md) — WebMCP × TIED agent management (**reference only**).
- **Wave 3:** **Defer** unless sponsor scopes doc compose or scoped **`add-feature`** for dual-MCP operator guidance.