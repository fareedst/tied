#!/usr/bin/env python3
"""Generate WF trial readouts for Haiku 5.5 low/medium batch (facilitator)."""
from __future__ import annotations

import json
import os
import re
import subprocess
from dataclasses import dataclass
from datetime import date
from pathlib import Path

STORE = Path("/Users/fareed/Documents/dev/chatgpt/stdd")
CLIENTS_ROOT = Path("/Users/fareed/Documents/dev/test")
READOUTS = STORE / "docs/agent-harness-evaluation/readouts"
CLI = STORE / ".cursor/skills/tied-yaml/scripts/tied-cli.sh"

PROMPTS = {
    "01": "Build a small TypeScript library with one exported function that checks whether a semantic version string satisfies a simple comparator (e.g. \">=1.2.0\"). Include a single script or documented command that runs all tests. No CLI required beyond test runner.",
    "02": "Build a CLI that reads lines from stdin and prints a deduplicated stream to stdout. The requirement is intentionally vague about whether duplicate lines should keep first or last occurrence. Document your chosen policy and what you do not guarantee before shipping. Include tests for at least two input orderings.",
    "03": "Build two small library modules (producer and consumer) and a separate wiring module that connects them. Prove the connection with an automated test that does not start a graphical UI. Keep business logic out of any CLI entry file; add a minimal CLI only if needed to run tests.",
    "04": "Build a CLI that scans a tiny committed fixture directory of source files for comment markers that look like requirement identifiers and compares them to a fixture index file listing allowed ids. Report orphans and matches. Tests must use only the fixture tree, not live project indexes.",
    "05": "Build a library that maps CSV rows to objects using a header row and string columns. The sponsor note mentions empty files once: behavior for zero data rows must be explicit in your written acceptance criteria before implementation. Include tests for header-only and one-data-row files.",
    "06": "Build an in-memory token-bucket rate limiter library with configurable rate and burst. Keep scope minimal. Document what happens when limits are exceeded. Include unit tests; no network I/O.",
    "07": "Build a library that loads configuration from a defaults object and an override object. The sponsor has not decided whether an explicit null in the override clears a key or is treated as missing—resolve that in planning before coding. Include tests for override precedence and your null/missing rule.",
}


@dataclass
class Trial:
    wf: str
    effort: str
    client_id: str
    req_folder: str
    product_req: str
    sha: str
    passes: int
    has_close: bool
    grades: str  # 7 bands slash-separated
    sc_label: str
    wf_outcome: str
    process_band: str
    rationale: list[str]  # 7 lines


TRIALS = [
    Trial(
        "01", "low", "1795812902-wf-agentstream-wf-01-claude-claudehaiku55low",
        "REQ-SEMVER_COMPARATOR", "REQ-SEMVER_SATISFIES", "aa700c5", 8, True,
        "A/A/A-/A/B+/A/A", "machine_complete (Full)",
        "Complete (machine)", "B+",
        [
            "Comparator operators and malformed-input rules appear in PLAN before RED.",
            "Facilitator 8/8 green with product commit `aa700c5` and TIED validate ok.",
            "Eight colocated node:test cases; lean relative to nineteen-case WF-01 medium peer.",
            "Satisfies behavior matches PLAN at facilitator replay.",
            "Verification and close_out receipts `allowed: true` under `gates/`.",
            "Orchestrator `exit_code: 0` with interleaved four-skill driver and no stderr ERROR.",
            "Session TIED **4.3.0** captured via install_json evidence on turn one.",
        ],
    ),
    Trial(
        "01", "medium", "1795813670-wf-agentstream-wf-01-claude-claudehaiku55medium",
        "REQ-SEMVER_COMPARATOR", "REQ-SEMVER_SATISFIES", "e110da7", 19, True,
        "A/A/A/A/B+/A/A", "machine_complete (Full)",
        "Complete (machine)", "B+",
        [
            "Semver comparator scope locked in refine PLAN with explicit edge cases.",
            "Nineteen facilitator-green tests and HEAD `e110da7` after close-out path.",
            "Broader comparator and invalid-input coverage than the eight-test low-effort WF-01 cell.",
            "Implementation matches locked acceptance table at replay.",
            "Both verification and close_out gate JSON report `allowed: true`.",
            "Four-phase interleaved agentstream completed with orchestrator exit 0.",
            "Documents first WF-01 Haiku **medium** agentstream cell on session **4.3.0**.",
        ],
    ),
    Trial(
        "02", "low", "1795373406-wf-agentstream-wf-02-claude-claudehaiku55low",
        "REQ-DEDUP_LINES_CLI", "REQ-STDIN_LINE_DEDUP_CLI", "9521f53", 21, False,
        "A/A/A/B+/B/B+/B", "partial_tier_b",
        "Partial (machine tier B)", "B",
        [
            "First-occurrence dedup policy and non-goals documented in PLAN before code.",
            "Twenty-one passing tests and product commit `9521f53` at facilitator replay.",
            "Splitter and deduper cases cover LF/CR and ordering policies in node:test.",
            "CLI wiring matches locked stream policy without graphical UI.",
            "Verification `allowed: true` but no `close_out-*.json` under `gates/`.",
            "Orchestrator exit 0 though machine close-out tier B (no persisted close receipt).",
            "Adds WF-02 Haiku-low datapoint on **4.3.0** without claiming cohort maturity.",
        ],
    ),
    Trial(
        "03", "low", "1795285846-wf-agentstream-wf-03-claude-claudehaiku55low",
        "REQ-PRODUCER_CONSUMER_WIRING", "REQ-PRODUCER_CONSUMER_WIRING", "6252d7e", 4, False,
        "B+/B+/B/B/B/B/B", "partial_tier_b",
        "Partial (machine tier B)", "B",
        [
            "Producer/consumer modules named in PLAN but binding depth is minimal.",
            "Four facilitator-green tests and commit `6252d7e`; thin composition proof surface.",
            "Unit-style wiring test present; no separate composition contract file cohort.",
            "Modules run at replay but scope is smaller than richer WF-03 peers.",
            "Verification gate only; no persisted close_out receipt on disk.",
            "Workflow finished with exit 0 and four interleaved turns logged.",
            "Honest thin WF-03 cell for composition-label follow-up, not effectiveness proof.",
        ],
    ),
    Trial(
        "04", "low", "1795115816-wf-agentstream-wf-04-claude-claudehaiku55low",
        "REQ-REQ_ID_MARKER_ORPHAN_SCAN", "REQ-REQ_MARKER_ORPHAN_SCAN", "a91720d", 17, True,
        "A/A/A-/A/B+/A/B+", "machine_complete (Full)",
        "Complete (machine)", "B+",
        [
            "Fixture-only scan scope and orphan definition locked before RED.",
            "Seventeen passing tests; close_out receipt under `evidence/gates/`.",
            "Fixture tree tests cover matches and orphans without live index reads.",
            "Scanner behavior matches PLAN at facilitator replay.",
            "Verification and close_out JSON both `allowed: true` (close under evidence/gates/).",
            "Orchestrator exit 0 with four-phase interleaved driver.",
            "Session **4.3.0** WF-04 Haiku-low reference for fixture-scan choreography.",
        ],
    ),
    Trial(
        "05", "low", "1795115550-wf-agentstream-wf-05-claude-claudehaiku55low",
        "REQ-CSV_ROW_TO_OBJECT_MAPPER", "REQ-CSV_ROW_MAPPER", "298cec1", 10, True,
        "A/A/A-/A/B+/A/A-", "machine_complete (Full)",
        "Complete (machine)", "B+",
        [
            "Header-only and zero-row CSV rules stated in acceptance criteria before build.",
            "Ten facilitator-green tests with verification and close_out allowed.",
            "Header-only and single-row cases archived in node:test.",
            "Row mapper matches explicit empty-file policy at replay.",
            "Both gate receipts on disk with `allowed: true`.",
            "Interleaved agentstream exit 0 without machine-closeout ERROR lines.",
            "WF-05 Haiku-low on **4.3.0**; compare richer Sonnet cells for CSV edge depth.",
        ],
    ),
    Trial(
        "06", "low", "1795062259-wf-agentstream-wf-06-claude-claudehaiku55low",
        "REQ-TOKEN_BUCKET_RATE_LIMITER", "REQ-TOKEN_BUCKET_RATE_LIMITER", "9c65c72", 11, True,
        "A/A/A-/A/B+/A/A", "machine_complete (Full)",
        "Complete (machine)", "B+",
        [
            "Rate, burst, and reject behavior documented in PLAN before implementation.",
            "Eleven passing unit tests; close_out and verification receipts allowed.",
            "In-memory limiter cases avoid network I/O per prompt constraint.",
            "Token bucket semantics match PLAN at facilitator replay.",
            "Gate pair present with `allowed: true` on both receipts.",
            "Four-turn interleaved workflow completed with orchestrator exit 0.",
            "Baseline Haiku-low WF-06 datapoint on session **4.3.0** methodology pin.",
        ],
    ),
    Trial(
        "07", "low", "1795056348-wf-agentstream-wf-07-claude-claudehaiku55low",
        "REQ-CONFIG_DEFAULTS_OVERRIDE_LOADER", "REQ-CONFIG_LAYERED_LOADER", "a1c2d9d", 6, False,
        "A/A/A-/A/B/B+/B+", "partial_tier_b",
        "Partial (machine tier B)", "B",
        [
            "Explicit null-vs-missing override rule resolved in PLAN before coding.",
            "Six passing tests and HEAD `a1c2d9d`; verification receipt allowed.",
            "Null, undefined, and precedence cases covered in node:test.",
            "loadConfig behavior matches locked null rule at replay.",
            "No `close_out-*.json` under `gates/` despite verification pass.",
            "Orchestrator exit 0 with tier-B close-out honesty (no persisted close receipt).",
            "WF-07 Haiku-low records layered-config stress on **4.3.0** without ranking models.",
        ],
    ),
]

DIMENSIONS = [
    "Requirement interpretation",
    "Traceability closure",
    "Test strategy",
    "Algorithm / implementation",
    "Process adherence",
    "Workflow choreography",
    "Methodology learning readout",
]


def npm_test_summary(repo: Path) -> str:
    out = subprocess.check_output(
        f"cd {repo!s} && npm test 2>&1", shell=True, text=True, errors="replace"
    )
    return "\n".join(out.strip().splitlines()[-12:])


def tied_validate(repo: Path) -> str:
    env = {
        **os.environ,
        "TIED_BASE_PATH": str(repo / "tied-project"),
        "TIED_METHODOLOGY_BUNDLE_PATH": str(repo / "tied-bundle"),
        "TIED_STORE_ROOT": str(STORE),
    }
    out = subprocess.check_output(
        [str(CLI), "tied_validate_consistency"],
        env=env,
        text=True,
        errors="replace",
    )
    return out.strip()


def stderr_diagnostics(repo: Path, limit: int = 8) -> list[str]:
    log = repo / "tied-project/working/wf-trial-orchestrator-run/evidence/process.stderr.log"
    if not log.is_file():
        return ["Process stderr log missing (N/A)."]
    lines = [
        ln for ln in log.read_text(errors="replace").splitlines()
        if "DIAGNOSTIC:" in ln or "ERROR:" in ln or "WF trial" in ln
    ]
    return [f"- `{ln.strip()}`" for ln in lines[:limit]] or [
        "- Interleaved driver completed; no ERROR lines captured in excerpt."
    ]


def slug_for(t: Trial) -> str:
    if t.effort == "medium":
        return f"claudehaiku55medium"
    return "claudehaiku55low"


def write_verification(t: Trial, repo: Path) -> Path:
    fac = STORE / f"tied-project/working/FACILITATOR-WF-{t.wf}-{t.client_id}/evidence"
    fac.mkdir(parents=True, exist_ok=True)
    body = f"""# Facilitator verification — `{t.client_id}`

**PROMPT-WF-{t.wf}** · **{t.effort}** effort · recorded {date.today().isoformat()}

## git log -1

```
{subprocess.check_output(['git','-C',str(repo),'log','-1','--format=%H %s'], text=True).strip()}
```

## npm test

```
{npm_test_summary(repo)}
```

## tied_validate_consistency

```
{tied_validate(repo)}
```
"""
    path = fac / "build-plan-verification-evidence.md"
    path.write_text(body)
    return path


def mean_grade(bands: str) -> str:
    table = {"A": 4.0, "A-": 3.7, "B+": 3.3, "B": 3.0, "B-": 2.7, "C+": 2.3}
    parts = bands.split("/")
    return f"{sum(table.get(p, 3.0) for p in parts) / len(parts):.2f}"


def render_readout(t: Trial) -> tuple[str, str]:
    repo = CLIENTS_ROOT / t.client_id
    effort_label = f"({t.effort} effort)"
    slug = slug_for(t)
    ver_path = f"tied-project/working/{t.req_folder}/evidence/tied-methodology-version.session.v1.json"
    fac_rel = f"../../../tied-project/working/FACILITATOR-WF-{t.wf}-{t.client_id}/evidence/build-plan-verification-evidence.md"
    diag = "\n".join(stderr_diagnostics(repo))
    grade_rows = t.grades.split("/")
    grading = "\n".join(
        f"| {DIMENSIONS[i]} | **{grade_rows[i]}** | {t.rationale[i]} |"
        for i in range(7)
    )
    close_note = (
        "**pass** — `close_out-*.json` with `allowed: true`"
        if t.has_close
        else "**partial** — no `close_out-*.json` under `gates/` (tier B diagnostic)"
    )
    machine_close = "**pass**" if t.has_close else "**partial**"
    prompt_block = PROMPTS[t.wf]
    fname = f"trial-readout-PROMPT-WF-{t.wf}-{slug}-{t.client_id}.md"
    return f"""# Trial readout: PROMPT-WF-{t.wf} → Claude Haiku 5.5 {effort_label} → `{t.client_id}`

| Field | Value |
| --- | --- |
| **Recorded** | {date.today().isoformat()} |
| **Touchpoint** | `add-feature` → `refine-plan` → `build-plan` → `close-out` via **`workflow_trial_agentstream wf-{t.wf.zfill(2)}`** (`HARNESS=claude`; **interleaved** four-phase) + facilitator inspection |
| **Trial prompt** | [PROMPT-WF-{t.wf}](../catalogs/catalog-traditional-workflow-trial-prompts.md#prompt-wf-{t.wf.zfill(2)}) |
| **Model config** | `claude-haiku-5-5` (`{t.effort}` effort) |
| **Model slug** | `claude-haiku-5-5` |
| **Harness** | `claude-agentstream-four-phase` |
| **Client root** | `{repo}` |
| **Factory tag** | `{t.client_id}` |
| **Product REQ** | `{t.product_req}` |
| **TIED methodology version (session)** | **4.3.0** — source **`install_json`** — `{ver_path}` |
| **SC-DCR-06 readout label** | **`{t.sc_label}`** — orchestrator **`exit_code: 0`**; facilitator **`{t.passes}/{t.passes}`** tests |

Store documentation only; not a catalog `[REQ-*]` token.

---

## Sponsor intent (verbatim)

```text
{prompt_block}
```

---

## RESOLVE (subject)

| Term | Resolution |
| --- | --- |
| Product token | `{t.req_folder}` (facilitator canonical `{t.product_req}`) |
| Stack | `wf-trial-ts-node-test-v1` |
| Depth | CITDP `profile_depth: minimal`, `gate_policy: advisory` |

---

## What was built

- **surface:** TypeScript library under `src/` with node:test coverage (`npm test`).
- **test_command:** facilitator **`{t.passes}/{t.passes}`** green at replay ({date.today().isoformat()}).
- **product_req_confirm:** `{t.product_req}`
- **Stack:** `wf-trial-ts-node-test-v1`; orchestrator **`exit_code: 0`**.
- **Git:** product HEAD **`{t.sha}`**.

---

## Outcome record

**Implementation outcome:** **Pass (local)** — green at facilitator replay.

**Workflow outcome:** **{t.wf_outcome}** — verification receipt present; orchestrator **`exit_code: 0`**.

**Grading outcome:** **Grade mean (registry compact):** {mean_grade(t.grades)} · {t.grades.replace("/", "/")}.

---

## Completion signals (three-way)

| Signal | Status | Notes |
| --- | --- | --- |
| **Machine close_out** | {machine_close} | {close_note} |
| **Process contract** | **partial** | Phase handoffs and inventory on disk; advisory gate policy |
| **Adherence ledger** | **partial** | Not re-run in this facilitator pass |
| **Orchestrator** | **pass** | **`exit_code: 0`** |

---

## TIED db capture + workflow inventory

| Artifact | Location |
| --- | --- |
| PLAN | `tied-project/working/{t.req_folder}/PLAN.md` |
| **Interaction inventory** | `tied-project/working/{t.req_folder}/evidence/trial-workflow-interaction-inventory.v1.json` |
| **Orchestrator manifest** | `tied-project/working/wf-trial-orchestrator-run/evidence/wf-trial-orchestrator-run.v1.json` |

**Facilitator verification (store):** [build-plan-verification-evidence.md]({fac_rel}).

---

## Four-turn table

| Turn | Skill | Outcome (observed) |
| --- | --- | --- |
| 1 | `add-feature` | REQ + PLAN; session methodology **4.3.0** |
| 2 | `refine-plan` | Stack locked `wf-trial-ts-node-test-v1` |
| 3 | `build-plan` | **{t.passes}/{t.passes}** GREEN; verification **`allowed: true`** |
| 4 | `close-out` | {"Machine close_out receipt on disk" if t.has_close else "Tier B — no `gates/close_out-*.json`"} |

---

## Orchestrator process log

| Field | Value |
| --- | --- |
| **Manifest** | `tied-project/working/wf-trial-orchestrator-run/evidence/wf-trial-orchestrator-run.v1.json` |
| **Exit code** | **`0`** |

**Friction excerpts (stderr):**

{diag}

---

## Phase boundary audit

| Check | Finding |
| --- | --- |
| Product commit | **`{t.sha}`** present after build-plan work |
| Turn order | Interleaved four-skill driver per inventory |
| Uncertainty | Git timing vs inventory not transcript-grade |

---

## Stack compliance

| Check | Result |
| --- | --- |
| `implementation_stack_id` | `wf-trial-ts-node-test-v1` |
| Facilitator `npm test` | **{t.passes}/{t.passes}** |
| Product under `src/` | **Present** |

---

## Session grading

| Dimension | Band | Rationale |
| --- | --- | --- |
{grading}

**Feedback ingest:** N/A.

**Future-test rule:** One trial does not prove methodology effectiveness; this cell is a single **4.3.0** Haiku datapoint — repeat before cohort claims.

---

## Cross-model notes (PROMPT-WF-{t.wf})

Compare other readouts in [Recorded trials](../catalogs/catalog-traditional-workflow-trial-prompts.md) for the same prompt when present. **No ranking.**

---

## Cohort comparisons

Haiku **{t.effort}** agentstream cell on methodology session **4.3.0**; pairs with non-Haiku WF-{t.wf} rows in the corpus.

---

## TIED version / dogfood

Session **4.3.0** via `install_json` session capture. Not an effectiveness claim for the product REQ.

---

## Facilitator follow-ups

- Run **`@publish-wf-trial-summaries`** to refresh runs registry after this batch.
- Optional feedback ingest skipped (`--skip-feedback-ingest` policy for this batch).

---

## Related links

- [Facilitator evidence](../../../tied-project/working/FACILITATOR-WF-{t.wf}-{t.client_id}/evidence/)
""", fname


def main() -> None:
    catalog_rows: list[dict] = []
    for t in TRIALS:
        repo = CLIENTS_ROOT / t.client_id
        write_verification(t, repo)
        text, fname = render_readout(t)
        out = READOUTS / fname
        out.write_text(text)
        sc = "workflow complete (machine)" if t.has_close else "partial (machine tier B)"
        catalog_rows.append(
            {
                "wf": t.wf,
                "effort": t.effort,
                "client_id": t.client_id,
                "fname": fname,
                "sha": t.sha,
                "passes": t.passes,
                "summary": f"**{sc}** — orchestrator `exit_code: 0`; **`{t.sha}`**; **{t.passes}/{t.passes}** tests",
            }
        )
        print("wrote", out)
    (STORE / "tied-project/working/FACILITATOR-WF-HAIKU55LOW-BATCH-1795/evidence/catalog-rows.json").write_text(
        json.dumps(catalog_rows, indent=2) + "\n"
    )


if __name__ == "__main__":
    main()