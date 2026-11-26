# Test strategy: REQ-PSEUDOCODE_AGENT_VOCABULARY

No RED test files in plan mode. Documentation-only change, so verification is structural and read-based.

| Check | Method | Pass condition |
| --- | --- | --- |
| Index validity | `ruby scripts/validate_vocab_index.rb` | Exit 0 |
| Verb rows present | grep `EMIT`, `SET`, `ASSERT`, `WRITE`, `LOG` in `tied-project/vocab/pseudocode-and-citdp.md` | Each appears in the keyword catalog, preferred terms, and alphabetical index |
| Layout rows present | grep the canonical and non-canonical layout terms | Both documented; canonical marked canonical |
| `PROCEDURE` status | grep the `PROCEDURE` row | Still marked unsupported; no change in meaning |
| Scope held | `git status --short` | Only `tied-project/vocab/pseudocode-and-citdp.md` and `tied-project/working/REQ-PSEUDOCODE_AGENT_VOCABULARY/` change |
| No upstream edit | `git diff --stat -- tied-bundle/` | Empty |
| No validator change | `git diff --stat -- mcp-server/ tools/` | Empty |
| Analysis untouched | `git diff --stat -- tied-project/non-tied-plans/` | Empty |

Security note: documentation only. Nothing is pushed or sent to an external service.
