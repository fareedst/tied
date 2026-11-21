# URL fetch receipt — themes only

| Field | Value |
| --- | --- |
| **URLs** | https://webmcp.dev/ · https://github.com/jasonjmcghee/WebMCP |
| **Fetched** | 2026-11-20 |
| **Method** | Read-only WebFetch + GitHub API + `npm view` — **no body paste** |

## Observed themes (paraphrase)

**target-repo-observed** unless noted **WebMCP-reported** / **maintainer-reported**.

- **Product framing:** Open JavaScript library so websites integrate with MCP; blue corner widget; users connect LLM/agent to the page (**webmcp.dev** themes).
- **MCP client path:** Configure desktop MCP client with `npx @jason.today/webmcp --mcp`; auto-install helpers for Claude, Cursor, Cline, Windsurf (**README themes**).
- **Connection ritual:** User asks model for registration token; paste into site widget; token discarded after registration (**README + demo site** themes).
- **Developer embed:** Include `webmcp.js` on page; register **tools**, **prompts**, **resources** via JS API; optional sampling shows human modal (**webmcp.dev** themes).
- **Bridge architecture:** Localhost-only WebSocket server between MCP client and browser; domain-scoped channels; tool names prefixed by domain to avoid collisions (**README sequence diagram themes**).
- **Security narrative:** Registration token exchange because browser may reach local bridge; ideally browser permission model like camera/mic (**maintainer-reported**).
- **Multi-site:** Multiple tabs/domains concurrently; unified tool list in client (**README themes**).
- **Package:** `@jason.today/webmcp` MIT, depends on `@modelcontextprotocol/sdk`, **target-repo-observed** npm **0.1.13** (published ~1y before fetch per registry).
- **Spec divergence:** README addendum (2026-02-12) points sponsors to W3C **webmachinelearning/webmcp**; this repo **not** W3C-compliant (**maintainer-reported**).
- **Config storage:** `~/.webmcp` directory (**README themes**).

## Not stored here

Full demo page HTML, README prose, mermaid diagrams, or release asset bytes.