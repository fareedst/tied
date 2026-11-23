# URL fetch receipt — themes only

| Field | Value |
| --- | --- |
| **URL** | https://modelcontextprotocol.io/specification/2026-07-28 |
| **Fetched** | 2026-11-22 |
| **Related** | https://modelcontextprotocol.io/specification/2026-07-28/changelog.md, https://modelcontextprotocol.io/docs/2026-07-28/learn/versioning.md, https://modelcontextprotocol.io/llms.txt (index only) |

## Observed themes (paraphrase; **Vendor-reported**)

- Open JSON-RPC protocol linking **hosts**, **clients**, and **servers**; LSP-inspired ecosystem standardization.
- Server features: **resources**, **prompts**, **tools**; client feature **elicitation**; utilities: config, progress, cancellation, errors.
- Opt-in **extensions**: **Tasks**, **Skills over MCP**, **MCP Apps**; negotiated via capabilities and `server/discover`.
- Security principles: user consent, data privacy, tool safety (untrusted tool annotations); protocol cannot enforce—implementors SHOULD build consent flows.
- **2026-07-28** revision: **stateless** requests with `_meta` protocol version; remove session id and `initialize` handshake; mandatory **`server/discover`**; **subscriptions/listen** replaces prior subscribe/SSE patterns; **MRTR** (`InputRequiredResult` / `inputResponses`); deprecate Roots/Sampling/Logging features; HTTP+SSE transport deprecated; feature lifecycle policy (12-month deprecation window).
- Version id format `YYYY-MM-DD`; per-request negotiation; `UnsupportedProtocolVersionError` when mismatch.

## Not copied

No specification prose, schema excerpts, or llms.txt body in this receipt.