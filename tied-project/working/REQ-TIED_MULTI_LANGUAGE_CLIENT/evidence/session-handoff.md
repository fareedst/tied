---
handoff_kind: session
request_token: REQ-TIED_MULTI_LANGUAGE_CLIENT
prompt_type: handoff
plan_phase: close-out
date: 2026-12-03
handoff_to: debug
---

# Session handoff: REQ-TIED_MULTI_LANGUAGE_CLIENT → `@debug`

## Plan spine

| Item | Path / note |
| --- | --- |
| Store feature | **Closed** — commit `25a0db64` |
| PLAN | [../PLAN.md](../PLAN.md) § cln-zip pilot (follow-on) |
| Methodology guide | [tied-bundle/docs/multi-language-client-implementation.md](../../../../tied-bundle/docs/multi-language-client-implementation.md) |
| Pilot client | `/Users/fareed/Documents/dev/ruby/cln-zip` (Ruby primary; Go not landed) |

## Authoritative refs

| Ref | Path |
| --- | --- |
| CITDP | [tied-project/citdp/CITDP-REQ-TIED_MULTI_LANGUAGE_CLIENT.yaml](../../../citdp/CITDP-REQ-TIED_MULTI_LANGUAGE_CLIENT.yaml) |
| Close-out gate | `tied-bundle/working/REQ-TIED_MULTI_LANGUAGE_CLIENT/gates/close_out-2026-12-03T17-01-16-605Z.json` (regenerable) |
| Tracker | [../checklist-tracker.yaml](../checklist-tracker.yaml) |
| NA adversarial | [not-applicable-receipt.v1.json](./not-applicable-receipt.v1.json) |

## Plan execution steps

**Last updated:** 2026-12-03 · **handoff_to:** debug

### Finished (store)

- [x] Guide, glossary, template, PROC, manifest gate, tokens — `25a0db64`
- [x] `close_out` allowed; envelope blocking gaps 0

### Required (debug / pilot)

- [ ] **cln-zip-refresh** — `tied-install.sh --refresh` from store `main` ≥ `25a0db64`; confirm inherited guide under client `tied-bundle/docs/`
- [ ] **verify-inherit** — `verifyMultiLanguageClientMethodology` or bootstrap doctor on cln-zip `tied-bundle/` after refresh
- [ ] **client-vocab** — add `tied-project/vocab/multi-language-implementation.md` (paths, harness commands; no Go code yet)
- [ ] **project-overview** — polyglot row in `docs/PROJECT_OVERVIEW.md` TIED mirror table

### Deferred until Go lands

- [ ] `REQ-CLN_ZIP_GO_COHABITATION` (client REQ; not `REQ-CLN_ZIP_MULTI_TARGET_OPTIONS`)

### Changelog (this REQ)

- 2026-12-03 close-out: `25a0db64`
- 2026-12-03 handoff: pivot to `@debug` on cln-zip pilot enrollment

## Environment

| Key | Value |
| --- | --- |
| Store root | `/Users/fareed/Documents/dev/chatgpt/stdd` |
| Store commit | `25a0db64` |
| Pilot client | `/Users/fareed/Documents/dev/ruby/cln-zip` |
| Store `TIED_BASE_PATH` (when editing store) | `.../stdd/tied-project` |
| Client `TIED_BASE_PATH` (when editing cln-zip) | `.../cln-zip/tied-project` |

**Git:** Store feature committed. Debug work may touch **cln-zip** only unless install/bootstrap regression is found.

## Requirements and dependencies

| Token | Role |
| --- | --- |
| `REQ-TIED_MULTI_LANGUAGE_CLIENT` | Closed (methodology) |
| `REQ-CLN_ZIP_*` | Existing Ruby features; do not confuse with polyglot |
| Future | `REQ-CLN_ZIP_GO_COHABITATION` when `go.mod` exists |

**Locked posture (from guide):** shared REQ + behavioral ARCH; `_RUBY` / `_GO` suffix on layout ARCH/IMPL; parity classes A/B/C.

## Related and pending prior requests

| Thread | Status |
| --- | --- |
| Store polyglot guide | **Done** (`25a0db64`) |
| cln-zip `REQ-CLN_ZIP_MULTI_TARGET_OPTIONS` | Separate CLI work; unrelated tokens |
| cln-zip library API | Example in guide; Ruby only today |

## Finished this session

- Inherited multi-language client methodology shipped on TIED store.
- Bootstrap gate `MULTI_LANGUAGE_CLIENT_METHODOLOGY_REQUIRED_FILES` + contract tests.

## Completion signals (store REQ)

| Signal | Status |
| --- | --- |
| Machine (`close_out`) | `allowed: true` |
| Process | Tests + bundle verify |
| Ledger | CITDP persisted |

## Do next — `@debug`

1. **Open workspace:** cln-zip (`/Users/fareed/Documents/dev/ruby/cln-zip`) or multi-root with correct `TIED_BASE_PATH` per repo.
2. **Invoke:** `@debug` with remainder, for example: *"After `tied-install --refresh`, confirm `multi-language-client-implementation.md` is present and routing row 5poly resolves; fix refresh/bootstrap if missing."*
3. **PRELOAD:** `tied-bundle/vocab/multi-language-implementation.md` (after refresh) + [multi-language-client-implementation.md](../../../../tied-bundle/docs/multi-language-client-implementation.md).
4. **Success:** Guide discoverable from client-development-index; client vocab + PROJECT_OVERVIEW updated; no duplicate REQ per language.

## Constraints

- Do **not** re-open store close-out unless bootstrap gate regresses.
- Do **not** mint `REQ-CLN_ZIP_GO_COHABITATION` until Go tree exists.
- Methodology `tied-bundle/` is **read-only** in cln-zip — client edits only under `tied-project/` and product docs/code.

## Repeatable verification

```bash
# Store (already green at close-out)
node --test tools/bootstrap/lib/multi-language-client-methodology-doc.test.mjs

# After cln-zip refresh (client)
test -f tied-bundle/docs/multi-language-client-implementation.md && echo OK
```