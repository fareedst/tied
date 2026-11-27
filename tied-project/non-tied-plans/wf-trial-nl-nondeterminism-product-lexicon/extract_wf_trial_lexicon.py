#!/usr/bin/env python3
"""Read-only WF-trial NL / product lexicon extraction (stdlib only).

Inputs: catalog, readout glob, harness REQ-WF_TRIAL YAML. Outputs under evidence/.
No timestamps — two runs produce identical bytes. Rules: analysis-spec.md.
"""
from __future__ import annotations

import hashlib
import json
import re
from collections import defaultdict
from pathlib import Path

HERE = Path(__file__).resolve().parent
TIED = HERE.parents[1]
REPO = HERE.parents[2]
EVIDENCE = HERE / "evidence"
ANALYSIS_SPEC = HERE / "analysis-spec.md"

CATALOG = REPO / "docs/agent-harness-evaluation/catalogs/catalog-traditional-workflow-trial-prompts.md"
READOUT_DIR = REPO / "docs/agent-harness-evaluation/readouts"
REGISTRY = REPO / "docs/agent-harness-evaluation/registries/traditional-workflow-trial-runs-registry.md"

PROMPT_HDR = re.compile(r"^### (PROMPT-WF-\d{2})\s*$", re.M)
TEXT_FENCE = re.compile(r"```text\n(.*?)```", re.S)
READOUT_NAME = re.compile(r"trial-readout-(PROMPT-WF-\d{2})-", re.I)
PRODUCT_REQ = re.compile(r"\|\s*\*\*Product REQ\*\*\s*\|\s*`?(REQ-[A-Z0-9_]+)`?\s*\|")
HARNESS_ROW = re.compile(r"\|\s*\*\*Harness\*\*\s*\|\s*`?([^`|]+)`?\s*\|")
MODEL_SLUG = re.compile(r"\|\s*\*\*Model slug\*\*\s*\|\s*`?([^`|]+)`?\s*\|")
WORD_LEMMA = re.compile(r"\b[a-z][a-z0-9]{2,}\b", re.I)
REQ_TOKEN_IN_TEXT = re.compile(r"\[?(REQ|ARCH|IMPL|PROC)-[A-Z0-9_]+\]?")
EXEC_METRIC = re.compile(
    r"node\s+--test|npm\s+test|npm\s+run|swift\s+test|cargo\s+test|pytest|vitest",
    re.I,
)
SUPERSEDES = re.compile(r"supersed", re.I)

LEMMA_STOP = frozenset(
    {
        "the", "and", "for", "with", "that", "this", "from", "your", "must", "include",
        "build", "small", "one", "two", "not", "when", "only", "use", "are", "has", "have",
        "document", "tests", "test", "library", "cli", "file", "path", "least", "into",
    }
)

STABLE_LEMMA_FRAC = 0.90
STABLE_RUN_FRAC = 0.80
UNSTABLE_MIN_READOUTS = 5

FIELD_INVENTORY = {
    "REQ": {
        "name": {"class": "nl_only", "validator": "detail-files-schema guidance"},
        "category": {"class": "partial", "validator": "canonical lint / typed string"},
        "priority": {"class": "partial", "validator": "canonical lint"},
        "status": {"class": "partial", "validator": "tied_verify when verification-gated"},
        "description": {"class": "nl_only", "validator": "none"},
        "rationale": {"class": "nl_only", "validator": "none"},
        "satisfaction_criteria": {"class": "partial", "validator": "sort by criterion; prose unchecked"},
        "validation_criteria": {"class": "partial", "validator": "sort by method"},
        "traceability": {"class": "machine_checked", "validator": "tied_validate_consistency"},
        "related_requirements": {"class": "machine_checked", "validator": "token graph"},
        "metadata": {"class": "partial", "validator": "shape only"},
        "behavioral_contracts": {"class": "nl_only", "validator": "none"},
        "dependencies": {"class": "machine_checked", "validator": "token lists"},
    },
    "ARCH": {
        "name": {"class": "nl_only", "validator": "detail-files-schema guidance"},
        "status": {"class": "partial", "validator": "enum shape"},
        "cross_references": {"class": "machine_checked", "validator": "tied_validate_consistency"},
        "decision": {"class": "nl_only", "validator": "none"},
        "rationale": {"class": "nl_only", "validator": "none"},
        "alternatives_considered": {"class": "nl_only", "validator": "sort by name only"},
        "implementation_approach": {"class": "nl_only", "validator": "none"},
        "traceability": {"class": "machine_checked", "validator": "tied_validate_consistency"},
        "related_decisions": {"class": "machine_checked", "validator": "token graph"},
        "token_coverage": {"class": "partial", "validator": "PROC-TOKEN_AUDIT optional"},
        "validation_evidence": {"class": "partial", "validator": "shape"},
        "metadata": {"class": "partial", "validator": "shape"},
    },
    "IMPL": {
        "name": {"class": "nl_only", "validator": "detail-files-schema guidance"},
        "status": {"class": "partial", "validator": "enum shape"},
        "cross_references": {"class": "machine_checked", "validator": "tied_validate_consistency"},
        "decision": {"class": "nl_only", "validator": "none"},
        "rationale": {"class": "nl_only", "validator": "none"},
        "implementation_approach": {"class": "nl_only", "validator": "none"},
        "code_locations": {"class": "partial", "validator": "path strings; semantics not checked"},
        "traceability": {"class": "machine_checked", "validator": "tied_validate_consistency"},
        "related_decisions": {"class": "machine_checked", "validator": "token graph"},
        "essence_pseudocode": {"class": "partial", "validator": "token refs in comments; block prose not"},
        "code_examples": {"class": "nl_only", "validator": "none"},
        "token_coverage": {"class": "partial", "validator": "checklist strings"},
        "validation_evidence": {"class": "partial", "validator": "shape"},
        "metadata": {"class": "partial", "validator": "shape"},
    },
}


def dumps(obj) -> str:
    return json.dumps(obj, indent=2, sort_keys=True, ensure_ascii=False) + "\n"


def rel(p: Path) -> str:
    return p.relative_to(REPO).as_posix()


def lemmas_from_text(text: str) -> set[str]:
    out = set()
    for m in WORD_LEMMA.finditer(text.lower()):
        w = m.group(0).lower()
        if w not in LEMMA_STOP:
            out.add(w)
    return out


def parse_catalog() -> dict[str, str]:
    raw = CATALOG.read_text(encoding="utf-8", errors="replace")
    sections: dict[str, str] = {}
    headers = list(PROMPT_HDR.finditer(raw))
    for i, hm in enumerate(headers):
        pid = hm.group(1).upper()
        start = hm.end()
        end = headers[i + 1].start() if i + 1 < len(headers) else len(raw)
        chunk = raw[start:end]
        tm = TEXT_FENCE.search(chunk)
        if tm:
            sections[pid] = tm.group(1).strip()
    return sections


def extract_section(text: str, heading: str) -> str:
    pat = re.compile(
        rf"^##\s+{re.escape(heading)}\s*$.*?(?=^##\s|\Z)",
        re.M | re.S,
    )
    m = pat.search(text)
    return m.group(0) if m else ""


def parse_readout(path: Path) -> dict:
    text = path.read_text(encoding="utf-8", errors="replace")
    errors: list[str] = []
    m_name = READOUT_NAME.search(path.name)
    prompt_id = m_name.group(1).upper() if m_name else None
    if not prompt_id:
        errors.append("filename_missing_prompt_id")
    m_req = PRODUCT_REQ.search(text)
    product_req = m_req.group(1) if m_req else None
    if not product_req:
        errors.append("missing_product_req_row")
    m_h = HARNESS_ROW.search(text)
    harness = m_h.group(1).strip() if m_h else None
    m_m = MODEL_SLUG.search(text)
    model_slug = m_m.group(1).strip() if m_m else None
    sponsor_block = extract_section(text, "Sponsor intent (verbatim)")
    built_block = extract_section(text, "What was built")
    lemma_text = sponsor_block + "\n" + built_block
    has_supersedes = bool(SUPERSEDES.search(text))
    return {
        "harness": harness,
        "lemmas_in_readout": sorted(lemmas_from_text(lemma_text)),
        "model_slug": model_slug,
        "parse_errors": errors,
        "path": rel(path),
        "product_req": product_req,
        "prompt_id": prompt_id,
        "supersedes_note": has_supersedes,
    }


def classify_criterion(criterion: str, metric: str | None) -> str:
    combined = f"{criterion} {metric or ''}"
    if metric and EXEC_METRIC.search(metric):
        return "executable_metric"
    if len(REQ_TOKEN_IN_TEXT.findall(combined)) >= 2:
        return "token_dense"
    return "prose_only"


def parse_harness_req_criteria(path: Path) -> list[dict]:
    text = path.read_text(encoding="utf-8", errors="replace")
    lines = text.splitlines()
    rows = []
    for i, line in enumerate(lines):
        m = re.match(r"\s*-\s+criterion:\s*(.+)$", line)
        if not m:
            continue
        crit = m.group(1).strip().strip('"')
        metric = None
        for j in range(i + 1, min(i + 8, len(lines))):
            if re.match(r"\s*-\s+criterion:", lines[j]):
                break
            mm = re.match(r"\s+metric:\s*(.+)$", lines[j])
            if mm:
                metric = mm.group(1).strip().strip('"')
                break
        rows.append(
            {
                "classification": classify_criterion(crit, metric),
                "criterion": crit,
                "metric": metric,
                "req_file": rel(path),
            }
        )
    return rows


def sample_descriptions(paths: list[Path], fraction: float = 0.10) -> list[dict]:
    if not paths:
        return []
    n = max(1, round(len(paths) * fraction))
    step = max(1, len(paths) // n)
    picked = [paths[i] for i in range(0, len(paths), step)][:n]
    out = []
    for p in picked:
        text = p.read_text(encoding="utf-8", errors="replace")
        dm = re.search(r"^\s*description:\s*(.+)$", text, re.M)
        desc = dm.group(1).strip().strip('"') if dm else ""
        out.append({"description": desc, "req_file": rel(p), "class": "nl_only"})
    return out


def stability_for_prompt(
    prompt_id: str,
    catalog_lemmas: set[str],
    readout_rows: list[dict],
) -> dict:
    rows = [r for r in readout_rows if r.get("prompt_id") == prompt_id and not r.get("parse_errors")]
    n = len(rows)
    lemma_hits: dict[str, int] = {lemma: 0 for lemma in catalog_lemmas}
    for r in rows:
        rlemmas = set(r.get("lemmas_in_readout") or [])
        for lemma in catalog_lemmas:
            if lemma in rlemmas:
                lemma_hits[lemma] += 1
    if n >= 3 and catalog_lemmas:
        stable_lemmas = [
            lemma
            for lemma, hits in lemma_hits.items()
            if hits / n >= STABLE_RUN_FRAC
        ]
        lemma_pass = len(stable_lemmas) / len(catalog_lemmas) >= STABLE_LEMMA_FRAC
    else:
        lemma_pass = None
        stable_lemmas = []

    product_reqs = sorted({r["product_req"] for r in rows if r.get("product_req")})
    any_supersedes = any(r.get("supersedes_note") for r in rows)
    unstable_id = (
        n >= UNSTABLE_MIN_READOUTS
        and len(product_reqs) > 1
        and not any_supersedes
    )
    return {
        "catalog_lemma_count": len(catalog_lemmas),
        "distinct_product_req": product_reqs,
        "lemma_stability_pass": lemma_pass,
        "prompt_id": prompt_id,
        "readout_count": n,
        "stable_lemma_fraction": (
            len(stable_lemmas) / len(catalog_lemmas) if catalog_lemmas else None
        ),
        "unstable_product_req_flag": unstable_id,
    }


def main() -> None:
    EVIDENCE.mkdir(parents=True, exist_ok=True)
    spec_hash = hashlib.sha256(ANALYSIS_SPEC.read_bytes()).hexdigest()

    catalog_texts = parse_catalog()
    catalog_lexicon = {
        pid: sorted(lemmas_from_text(body)) for pid, body in sorted(catalog_texts.items())
    }

    readout_paths = sorted(READOUT_DIR.glob("trial-readout-PROMPT-WF-*.md"))
    readout_rows = [parse_readout(p) for p in readout_paths]
    parse_failures = [r for r in readout_rows if r.get("parse_errors")]

    stability = {
        pid: stability_for_prompt(pid, set(lemmas), readout_rows)
        for pid, lemmas in catalog_lexicon.items()
    }

    req_paths = sorted(TIED.glob("requirements/REQ-WF_TRIAL*.yaml"))
    criteria_rows: list[dict] = []
    for p in req_paths:
        criteria_rows.extend(parse_harness_req_criteria(p))
    criteria_rows.sort(key=lambda x: (x["req_file"], x["criterion"]))

    desc_sample = sample_descriptions(req_paths)
    class_counts = defaultdict(int)
    for row in criteria_rows:
        class_counts[row["classification"]] += 1

    manifest = {
        "analysis_spec_sha256": spec_hash,
        "catalog_prompt_count": len(catalog_texts),
        "harness_req_count": len(req_paths),
        "parse_failure_count": len(parse_failures),
        "readout_count": len(readout_paths),
        "stability_thresholds": {
            "stable_lemma_fraction": STABLE_LEMMA_FRAC,
            "stable_run_fraction": STABLE_RUN_FRAC,
            "unstable_min_readouts": UNSTABLE_MIN_READOUTS,
        },
    }

    (EVIDENCE / "extract-manifest.json").write_text(dumps(manifest), encoding="utf-8")
    (EVIDENCE / "field-inventory.json").write_text(dumps(FIELD_INVENTORY), encoding="utf-8")
    (EVIDENCE / "extract-catalog-lexicon.json").write_text(
        dumps(catalog_lexicon), encoding="utf-8"
    )
    (EVIDENCE / "extract-readout-stability.json").write_text(dumps(stability), encoding="utf-8")
    (EVIDENCE / "extract-harness-nl-sample.json").write_text(
        dumps(
            {
                "criteria_class_counts": dict(sorted(class_counts.items())),
                "criteria_rows": criteria_rows,
                "description_sample": desc_sample,
            }
        ),
        encoding="utf-8",
    )

    jsonl_lines = [json.dumps(row, sort_keys=True, ensure_ascii=False) for row in readout_rows]
    jsonl_lines.sort(key=lambda line: json.loads(line)["path"])
    (EVIDENCE / "readout-product-req-index.jsonl").write_text(
        "\n".join(jsonl_lines) + ("\n" if jsonl_lines else ""),
        encoding="utf-8",
    )

    if parse_failures:
        (EVIDENCE / "extract-parse-failures.json").write_text(
            dumps(parse_failures), encoding="utf-8"
        )

    print(f"DEBUG: readouts={len(readout_paths)} catalog_prompts={len(catalog_texts)}")
    print(f"DEBUG: parse_failures={len(parse_failures)} evidence_dir={EVIDENCE}")


if __name__ == "__main__":
    main()