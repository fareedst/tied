# PLAN — Lamport TLA+ Tools × TIED (refine pass 1)

| Field | Value |
| --- | --- |
| **Slug** | `lamport-tla-tools` |
| **Source (fetched)** | https://lamport.azurewebsites.net/tla/tools.html (Leslie Lamport, page last modified 2022-03-18) |
| **Source (blocked)** | https://asd-ste100.org/about_STE.html — HTTP 403 on fetch; not analysed (see evidence receipt) |
| **Change class** | comparisons_doc_only (Waves 1–2 + git allowlist; no project YAML, no REQ mint) |

## Scope

- Wave 1: `docs/comparisons/lamport-tla-tools.md` (link + summary stub).
- Wave 2: `docs/comparisons/lamport-tla-tools-vs-tied-agent-management.md` (14 template sections).
- Git: root `.gitignore` `!docs/comparisons/…` allowlist entries for both files.

## Distinct from

| Sibling | Overlap risk | Ownership split |
| --- | --- | --- |
| [Anthropic LLM formal verification × TIED](../../../docs/comparisons/anthropic-llm-formal-verification-vs-tied-agent-management.md) | Both concern machine-checked proofs | Anthropic: LLM-driven proof engineering at scale. This doc: the TLA+ toolchain as a specification/verification tool family. |
| [Dave Farley executable spec × TIED](../../../docs/comparisons/dave-farley-spec-must-be-executable-vs-tied-agent-management.md) | Both concern executable specifications | Farley: spec-as-test practice. This doc: model checking and proof tools for TLA+ specs. |
| [Juxt Allium specification language × TIED](../../../docs/comparisons/juxt-allium-specification-language-vs-tied-agent-management.md) | Spec language vs TIED vocabulary | Allium: a spec language for agents. This doc: TLA+ tool chain (SANY, TLC, Apalache, TLAPS). |

## Step notes

- The STE page (ASD-STE100) returned HTTP 403 from the fetch agent. Per the skill's error recovery, it is recorded as a failure and not analysed. Owner must supply a saved copy or an alternate URL.
- The TLA+ page is a short tool index. It makes no adoption or effectiveness claims, so all metrics are author-reported and no TIED effectiveness is claimed.
- Fit with TIED is weak: TIED does not ship TLA+ tooling as a gate. Dispositions are therefore mostly Composable or Defer.
