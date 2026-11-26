#!/usr/bin/env python3
"""Read-only WF-trial vocab and structure analysis (stdlib only).

Reads tied-project/ artifacts and writes results.json and RESULTS.md into this folder.
Changes nothing else. Rules are in analysis-spec.md; the vocab and thresholds are in
frozen-vocab.json. The output has no timestamps, so two runs give identical bytes.
"""
import hashlib
import json
import math
import re
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
TIED = HERE.parents[1]  # tied-project/
FROZEN_PATH = HERE / "frozen-vocab.json"

FROZEN_BYTES = FROZEN_PATH.read_bytes()
FROZEN = json.loads(FROZEN_BYTES)
VOCAB = set(FROZEN["head_tokens"])
TH = FROZEN["thresholds"]

HEAD_RE = re.compile(r"[A-Za-z_][A-Za-z0-9_]*")
HEADING_RE = re.compile(r"^(procedure|function|block)\s+([A-Za-z_][A-Za-z0-9_]*)\s*:?\s*$")
UPPER_RE = re.compile(r"^[A-Z][A-Z0-9_]*$")
WORD_RE = re.compile(r"[a-z][a-z0-9_]*")


def rel(p):
    return p.relative_to(TIED).as_posix()


def read(p):
    return p.read_text(encoding="utf-8", errors="replace")


def key_of(name):
    base = re.sub(r"-pseudocode\.md$", "", name)
    base = re.sub(r"\.yaml$", "", base)
    base = re.sub(r"^(REQ|ARCH|IMPL)-", "", base)
    return base


# ---------- discovery ----------
units = {}


def unit(key):
    if key not in units:
        units[key] = {"req": [], "arch": [], "impl": [], "sidecar": [],
                      "working": None, "wf_files": [], "evidence_count": 0}
    return units[key]


for p in sorted(TIED.glob("requirements/REQ-WF_TRIAL*.yaml")):
    unit(key_of(p.name))["req"].append(p)
for p in sorted(TIED.glob("architecture-decisions/ARCH-WF_TRIAL*.yaml")):
    unit(key_of(p.name))["arch"].append(p)
for p in sorted(TIED.glob("implementation-decisions/IMPL-WF_TRIAL*.yaml")):
    unit(key_of(p.name))["impl"].append(p)
for p in sorted(TIED.glob("implementation-decisions/IMPL-WF_TRIAL*-pseudocode.md")):
    unit(key_of(p.name))["sidecar"].append(p)
for d in sorted(TIED.glob("working/REQ-WF_TRIAL*")):
    if not d.is_dir():
        continue
    u = unit(key_of(d.name))
    u["working"] = d
    files = []
    tracker = d / "checklist-tracker.yaml"
    if tracker.exists():
        files.append(tracker)
    files += sorted(d.glob("CITDP-*.draft.yaml"))
    for name in ("PLAN.md", "test-strategy.md"):
        if (d / name).exists():
            files.append(d / name)
    u["wf_files"] = files
    ev = d / "evidence"
    u["evidence_count"] = len(list(ev.glob("*"))) if ev.is_dir() else 0

keys = sorted(units)


# ---------- sidecar analysis ----------
def analyze_sidecar(path):
    lines = read(path).splitlines()
    tail = Counter()
    in_vocab = total = nontoken = prose = 0
    for ln in lines:
        s = ln.strip()
        if not s:
            continue
        if s.startswith("- "):
            prose += 1
            continue
        if s.startswith("#") or s.startswith("##") or s.startswith("Grammar-Version:"):
            continue
        m = HEAD_RE.match(s)
        if not m:
            nontoken += 1
            continue
        tok = m.group(0)
        total += 1
        if tok in VOCAB:
            in_vocab += 1
        else:
            tail[tok] += 1

    # blocks: column-0 headings
    heads = [(i, ln) for i, ln in enumerate(lines) if ln[:1] not in (" ", "\t") and HEADING_RE.match(ln.rstrip())]
    blocks = []
    for n, (i, ln) in enumerate(heads):
        end = heads[n + 1][0] if n + 1 < len(heads) else len(lines)
        name = HEADING_RE.match(ln.rstrip()).group(2)
        body = lines[i + 1:end]
        c1 = bool(UPPER_RE.match(name))
        first = next((b.strip() for b in body if b.strip()), "")
        c2 = first.startswith("# [IMPL-")
        ci = next((k for k, b in enumerate(body) if b.strip().startswith("Contract:")), None)
        c3 = ci is not None
        after = body[ci + 1:] if c3 else []
        c4 = c3 and all(any(a.strip().startswith(k + ":") for a in after) for k in ("PRE", "POST", "EFFECTS"))
        failed = [r for r, ok in (("C1", c1), ("C2", c2), ("C3", c3), ("C4", c4)) if not ok]
        blocks.append({"name": name, "line": i + 1, "pass": not failed, "failed": failed})

    header_ok = bool(lines) and lines[0].strip().startswith("# [IMPL-")
    grammar_ok = any(l.startswith("Grammar-Version:") for l in lines)
    return {
        "path": rel(path),
        "head_tokens_total": total,
        "head_tokens_in_vocab": in_vocab,
        "coverage_pct": round(100.0 * in_vocab / total, 2) if total else None,
        "non_token_lines": nontoken,
        "prose_bullet_lines": prose,
        "out_of_vocab_tail": dict(sorted(tail.items(), key=lambda kv: (-kv[1], kv[0]))),
        "blocks": blocks,
        "file_header_ok": header_ok,
        "grammar_version_ok": grammar_ok,
    }


sidecar_rows = {}
for k in keys:
    for p in units[k]["sidecar"]:
        sidecar_rows[rel(p)] = dict(analyze_sidecar(p), unit=k)

# ---------- tracker (reported only) ----------
tracker_rows = []
for k in keys:
    t = units[k]["working"]
    if t and (t / "checklist-tracker.yaml").exists():
        lines = read(t / "checklist-tracker.yaml").splitlines()
        ok = any(re.match(r'^schema_version: "?checklist-tracker\.v1"?\s*$', l) for l in lines)
        tracker_rows.append({"path": rel(t / "checklist-tracker.yaml"), "unit": k, "schema_ok": ok})

# ---------- type-token curve ----------
def unit_text_paths(k, sidecar_only=False):
    u = units[k]
    if sidecar_only:
        return list(u["sidecar"])
    return list(u["req"]) + list(u["arch"]) + list(u["impl"]) + list(u["sidecar"]) + list(u["wf_files"])


def words_of(paths):
    out = []
    for p in paths:
        out += WORD_RE.findall(read(p).lower())
    return out


def curve(unit_keys, sidecar_only=False):
    seen = set()
    rows = []
    word_map = {}
    for k in unit_keys:
        ws = words_of(unit_text_paths(k, sidecar_only))
        word_map[k] = set(ws)
        new = set(ws) - seen
        seen |= set(ws)
        rows.append({"unit": k, "cum_types": len(seen), "new_types": len(new)})
    D = len(seen)
    n = len(unit_keys)
    q = math.ceil(0.25 * n) if n else 0
    last = unit_keys[-q:] if q else []
    prior = unit_keys[:-q] if q else unit_keys
    prior_types = set().union(*[word_map[k] for k in prior]) if prior else set()
    last_types = set().union(*[word_map[k] for k in last]) if last else set()
    new_last = last_types - prior_types
    return {
        "units": n,
        "distinct_types": D,
        "last_quartile_units": q,
        "last_quartile_new_types": len(new_last),
        "last_quartile_new_share": round(len(new_last) / D, 4) if D else None,
        "rows": rows,
    }


all_curve = curve(keys)
side_keys = [k for k in keys if units[k]["sidecar"]]
side_curve = curve(side_keys, sidecar_only=True)
total_words = sum(len(words_of(unit_text_paths(k))) for k in keys)
all_curve["type_token_ratio"] = round(all_curve["distinct_types"] / total_words, 4) if total_words else None

# ---------- closed-set coverage verdict ----------
cov_rows = sorted(sidecar_rows.values(), key=lambda r: (r["coverage_pct"] is None, r["coverage_pct"] or 0, r["path"]))
cov_vals = [r["coverage_pct"] for r in sidecar_rows.values() if r["coverage_pct"] is not None]
cov_pass_each = bool(cov_vals) and all(v >= TH["closed_set_coverage_min_pct_each_sidecar"] for v in cov_vals)
cov_fail_count = sum(1 for v in cov_vals if v < TH["closed_set_coverage_min_pct_each_sidecar"])

tail_total = Counter()
for r in sidecar_rows.values():
    tail_total.update(r["out_of_vocab_tail"])

# ---------- conformance ----------
all_blocks = [(r["path"], b) for r in sidecar_rows.values() for b in r["blocks"]]
blocks_pass = sum(1 for _, b in all_blocks if b["pass"])
agg_conf = round(100.0 * blocks_pass / len(all_blocks), 2) if all_blocks else None
conf_pass = agg_conf is not None and agg_conf >= TH["structural_conformance_min_pct_aggregate"]

# ---------- cross-run stability ----------
unit_stats = {}
for k in side_keys:
    paths = [rel(p) for p in units[k]["sidecar"]]
    rs = [sidecar_rows[p] for p in paths]
    tot = sum(r["head_tokens_total"] for r in rs)
    inv = sum(r["head_tokens_in_vocab"] for r in rs)
    blks = [b for r in rs for b in r["blocks"]]
    unit_stats[k] = {
        "coverage_pct": round(100.0 * inv / tot, 2) if tot else None,
        "conformance_pct": round(100.0 * sum(b["pass"] for b in blks) / len(blks), 2) if blks else None,
        "blocks": len(blks),
    }
cov_mean = sum(v["coverage_pct"] for v in unit_stats.values() if v["coverage_pct"] is not None) / max(1, sum(1 for v in unit_stats.values() if v["coverage_pct"] is not None))
conf_vals = [v["conformance_pct"] for v in unit_stats.values() if v["conformance_pct"] is not None]
conf_mean = sum(conf_vals) / len(conf_vals) if conf_vals else None
drift = TH["cross_run_drift_max_points_below_mean"]
flagged = []
for k, v in sorted(unit_stats.items()):
    reasons = []
    if v["coverage_pct"] is not None and v["coverage_pct"] < cov_mean - drift:
        reasons.append("coverage")
    if v["conformance_pct"] is not None and conf_mean is not None and v["conformance_pct"] < conf_mean - drift:
        reasons.append("conformance")
    if reasons:
        flagged.append({"unit": k, "reasons": reasons, **v})
stab_pass = len(side_keys) > 0 and not flagged

# ---------- presence ----------
presence = []
for k in keys:
    u = units[k]
    presence.append({
        "unit": k,
        "req": len(u["req"]), "arch": len(u["arch"]), "impl_yaml": len(u["impl"]),
        "sidecar": len(u["sidecar"]), "working_dir": bool(u["working"]),
        "wf_text_files": len(u["wf_files"]), "evidence_files_excluded": u["evidence_count"],
    })
no_sidecar = [k for k in keys if not units[k]["sidecar"]]
counts = {
    "req_records": sum(len(units[k]["req"]) for k in keys),
    "arch_records": sum(len(units[k]["arch"]) for k in keys),
    "impl_yaml_records": sum(len(units[k]["impl"]) for k in keys),
    "pseudocode_sidecars": sum(len(units[k]["sidecar"]) for k in keys),
    "working_dirs": sum(1 for k in keys if units[k]["working"]),
    "units_total": len(keys),
    "units_without_sidecar": no_sidecar,
}

verdicts = {
    "closed_set_coverage": "PASS" if cov_pass_each else "FAIL",
    "type_token_curve": "PASS" if (all_curve["last_quartile_new_share"] is not None
                                   and all_curve["last_quartile_new_share"] < TH["type_token_last_quartile_new_share_max"]) else "FAIL",
    "structural_conformance": "PASS" if conf_pass else "FAIL",
    "cross_run_stability": "PASS" if stab_pass else "FAIL",
}

results = {
    "frozen_vocab_sha256": hashlib.sha256(FROZEN_BYTES).hexdigest(),
    "thresholds": TH,
    "counts": counts,
    "presence": presence,
    "closed_set_coverage": {
        "sidecars": len(cov_vals),
        "min_pct": min(cov_vals) if cov_vals else None,
        "aggregate_pct": round(100.0 * sum(r["head_tokens_in_vocab"] for r in sidecar_rows.values())
                               / max(1, sum(r["head_tokens_total"] for r in sidecar_rows.values())), 2),
        "sidecars_below_threshold": cov_fail_count,
        "out_of_vocab_tail_top": tail_total.most_common(40),
        "out_of_vocab_tail_all": dict(sorted(tail_total.items(), key=lambda kv: (-kv[1], kv[0]))),
        "per_sidecar": [{k2: r[k2] for k2 in ("path", "unit", "head_tokens_total", "head_tokens_in_vocab",
                                             "coverage_pct", "non_token_lines", "prose_bullet_lines")}
                        for r in cov_rows],
    },
    "type_token_curve": {"all_text": all_curve, "sidecars_only_descriptive": side_curve,
                         "total_words": total_words},
    "structural_conformance": {
        "blocks": len(all_blocks), "blocks_pass": blocks_pass, "aggregate_pct": agg_conf,
        "rules": {"C1": "UPPER_SNAKE block name", "C2": "# [IMPL-] lead comment first",
                  "C3": "Contract: present", "C4": "PRE, POST, EFFECTS in contract"},
        "failing_blocks": [{"path": p, **b} for p, b in all_blocks if not b["pass"]],
        "file_header_failures": sorted(r["path"] for r in sidecar_rows.values() if not r["file_header_ok"]),
        "grammar_version_failures": sorted(r["path"] for r in sidecar_rows.values() if not r["grammar_version_ok"]),
        "tracker_schema_checks_reported_only": tracker_rows,
    },
    "cross_run_stability": {"mean_coverage_pct": round(cov_mean, 2),
                            "mean_conformance_pct": round(conf_mean, 2) if conf_mean is not None else None,
                            "units": unit_stats, "flagged": flagged},
    "verdicts": verdicts,
}

(HERE / "results.json").write_text(json.dumps(results, indent=2, sort_keys=True, ensure_ascii=False) + "\n",
                                   encoding="utf-8")


# ---------- RESULTS.md ----------
def fmt(v):
    return "n/a" if v is None else str(v)


md = []
md.append("# WF-trial vocab and structure results\n")
md.append("Generated by `analyze.py` from `results.json`. Rules: `analysis-spec.md`. Vocab and thresholds (frozen): `frozen-vocab.json`, sha256 `%s`.\n" % results["frozen_vocab_sha256"])
md.append("## Verdicts\n")
md.append("| Check | Threshold | Result | Verdict |\n| --- | --- | --- | --- |")
md.append("| Closed-set coverage (each sidecar) | ≥ %s%% | min %s%%, aggregate %s%%, %s below | **%s** |" % (
    TH["closed_set_coverage_min_pct_each_sidecar"], fmt(results["closed_set_coverage"]["min_pct"]),
    results["closed_set_coverage"]["aggregate_pct"], cov_fail_count, verdicts["closed_set_coverage"]))
md.append("| Type-token curve (last quartile new share) | < %s | %s (%s of %s types) | **%s** |" % (
    TH["type_token_last_quartile_new_share_max"], fmt(all_curve["last_quartile_new_share"]),
    all_curve["last_quartile_new_types"], all_curve["distinct_types"], verdicts["type_token_curve"]))
md.append("| Structural conformance (aggregate blocks) | ≥ %s%% | %s%% (%s / %s blocks) | **%s** |" % (
    TH["structural_conformance_min_pct_aggregate"], fmt(agg_conf), blocks_pass, len(all_blocks), verdicts["structural_conformance"]))
md.append("| Cross-run stability (drift) | ≤ %s points below mean | %s flagged of %s units | **%s** |" % (
    drift, len(flagged), len(unit_stats), verdicts["cross_run_stability"]))
md.append("")
md.append("## Corpus counts (exact)\n")
md.append("| Artifact | Count |\n| --- | --- |")
for label, key in (("REQ records", "req_records"), ("ARCH records", "arch_records"),
                   ("IMPL YAML records", "impl_yaml_records"), ("Pseudocode sidecars", "pseudocode_sidecars"),
                   ("Working dirs", "working_dirs"), ("Units (token groups)", "units_total")):
    md.append("| %s | %s |" % (label, counts[key]))
md.append("")
md.append("Units without a pseudocode sidecar: %s\n" % (", ".join(no_sidecar) if no_sidecar else "none"))

md.append("## 1. Closed-set coverage\n")
md.append("Out-of-vocab head tokens, most frequent first (top 25):\n")
md.append("| Token | Count |\n| --- | --- |")
for tok, c in tail_total.most_common(25):
    md.append("| `%s` | %d |" % (tok, c))
md.append("")
md.append("Sidecars below %s%% (lowest first):\n" % TH["closed_set_coverage_min_pct_each_sidecar"])
md.append("| Sidecar | Coverage % | In-vocab / total |\n| --- | --- | --- |")
for r in cov_rows:
    if r["coverage_pct"] is not None and r["coverage_pct"] < TH["closed_set_coverage_min_pct_each_sidecar"]:
        md.append("| `%s` | %s | %d / %d |" % (r["path"], r["coverage_pct"], r["head_tokens_in_vocab"], r["head_tokens_total"]))
md.append("")

md.append("## 2. Type-token curve\n")
md.append("- All text: %d distinct types over %d words; type-token ratio %s." % (
    all_curve["distinct_types"], total_words, all_curve["type_token_ratio"]))
md.append("- Last quartile (%d of %d units) adds %d new types = %s of total." % (
    all_curve["last_quartile_units"], all_curve["units"], all_curve["last_quartile_new_types"],
    fmt(all_curve["last_quartile_new_share"])))
md.append("- Sidecars only (descriptive, not in verdict): %d distinct types; last-quartile new share %s." % (
    side_curve["distinct_types"], fmt(side_curve["last_quartile_new_share"])))
md.append("")

md.append("## 3. Structural conformance\n")
md.append("Rules: C1 UPPER_SNAKE name; C2 `# [IMPL-` lead comment first; C3 `Contract:` present; C4 PRE, POST, EFFECTS in contract.\n")
md.append("Failing blocks: %d of %d.\n" % (len(all_blocks) - blocks_pass, len(all_blocks)))
md.append("| File | Block | Line | Failed |\n| --- | --- | --- | --- |")
for p, b in all_blocks:
    if not b["pass"]:
        md.append("| `%s` | `%s` | %d | %s |" % (p, b["name"], b["line"], ", ".join(b["failed"])))
md.append("")
md.append("File-header failures (reported only): %d. Grammar-Version failures (reported only): %d.\n" % (
    len(results["structural_conformance"]["file_header_failures"]),
    len(results["structural_conformance"]["grammar_version_failures"])))
md.append("Tracker `schema_version: checklist-tracker.v1` (reported only): %d of %d OK.\n" % (
    sum(1 for t in tracker_rows if t["schema_ok"]), len(tracker_rows)))

md.append("## 4. Cross-run stability\n")
md.append("Mean coverage %s%%, mean conformance %s%% across units with a sidecar. Flag if a unit is more than %s points below either mean.\n" % (
    round(cov_mean, 2), fmt(round(conf_mean, 2) if conf_mean is not None else None), drift))
if flagged:
    md.append("| Unit | Coverage % | Conformance % | Reasons |\n| --- | --- | --- | --- |")
    for f in flagged:
        md.append("| `%s` | %s | %s | %s |" % (f["unit"], fmt(f["coverage_pct"]), fmt(f["conformance_pct"]), ", ".join(f["reasons"])))
else:
    md.append("No unit flagged.")
md.append("")

md.append("## Presence matrix\n")
md.append("| Unit | REQ | ARCH | IMPL yaml | Sidecar | Working dir | Text files | Evidence excluded |\n| --- | --- | --- | --- | --- | --- | --- | --- |")
for r in presence:
    md.append("| `%s` | %d | %d | %d | %d | %s | %d | %d |" % (
        r["unit"], r["req"], r["arch"], r["impl_yaml"], r["sidecar"], "yes" if r["working_dir"] else "no",
        r["wf_text_files"], r["evidence_files_excluded"]))
md.append("")

(HERE / "RESULTS.md").write_text("\n".join(md) + "\n", encoding="utf-8")
print(json.dumps(verdicts, sort_keys=True))
