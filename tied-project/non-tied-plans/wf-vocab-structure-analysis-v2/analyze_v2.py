#!/usr/bin/env python3
"""Read-only WF-trial vocab and structure analysis, v2 (stdlib only).

Rules: analysis-spec-v2.md (frozen). Vocab and thresholds: frozen-vocab.json.
Reads tied-project/ artifacts and the v1 results.json (for the comparison table).
Writes results_v2.json and RESULTS_v2.md into this folder. Output has no timestamps.
"""
import hashlib
import json
import math
import re
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
TIED = HERE.parents[1]
V1 = HERE.parent / "wf-vocab-structure-analysis"
SPEC_PATH = HERE / "analysis-spec-v2.md"
FROZEN_PATH = HERE / "frozen-vocab.json"

FROZEN_BYTES = FROZEN_PATH.read_bytes()
FROZEN = json.loads(FROZEN_BYTES)
VOCAB = set(FROZEN["head_tokens"])
TH = FROZEN["thresholds"]

HEAD_RE = re.compile(r"[A-Za-z_][A-Za-z0-9_]*")
HEADING_RE = re.compile(r"^(procedure|function|block)\s+([A-Za-z_][A-Za-z0-9_]*)\s*:?\s*$")
H2_BLOCK_RE = re.compile(r"^## ([A-Z][A-Z0-9_]*)\s*$")
UPPER_RE = re.compile(r"^[A-Z][A-Z0-9_]*$")
WORD_RE = re.compile(r"[a-z][a-z0-9_]*")


def rel(p):
    return p.relative_to(TIED).as_posix()


def read(p):
    return p.read_text(encoding="utf-8", errors="replace")


def key_of(name):
    base = re.sub(r"-pseudocode\.md$", "", name)
    base = re.sub(r"\.yaml$", "", base)
    return re.sub(r"^(REQ|ARCH|IMPL)-", "", base)


def strip_marker(line):
    s = line.strip()
    if s.startswith("- "):
        s = s[2:].lstrip()
    return s


def indent(line):
    return len(line) - len(line.lstrip(" "))


# ---------- discovery (same as v1) ----------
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


# ---------- sidecar analysis (v2) ----------
def analyze_sidecar(path):
    lines = read(path).splitlines()
    n = len(lines)
    col0_heads = [i for i, l in enumerate(lines) if l[:1] not in (" ", "\t") and HEADING_RE.match(l.rstrip())]
    h2_heads = [i for i, l in enumerate(lines) if H2_BLOCK_RE.match(l.rstrip())]
    all_h2 = [i for i, l in enumerate(lines) if l.startswith("## ")]
    if col0_heads:
        dialect = "column0"
    elif h2_heads:
        dialect = "bulleted"
    else:
        dialect = "none"

    # contract regions (bulleted dialect only): rule 1
    in_region = [False] * n
    if dialect == "bulleted":
        region = False
        for i, l in enumerate(lines):
            s = l.strip()
            if l.startswith("## ") or (l[:1] == "#" and not s.startswith("- ")):
                region = False
                continue
            if not s:
                in_region[i] = region
                continue
            if strip_marker(l).startswith("Contract:"):
                region = True
                in_region[i] = True
                continue
            if region and indent(l) >= 2:
                in_region[i] = True
                continue
            region = False

    # head-token scoring
    tail = Counter()
    in_vocab = total = nontoken = prose = 0
    for i, l in enumerate(lines):
        s = l.strip()
        if not s:
            continue
        if s.startswith("#") or s.startswith("Grammar-Version:"):
            continue
        if s.startswith("- "):
            if dialect == "bulleted" and in_region[i]:
                body = strip_marker(l)
            else:
                prose += 1
                continue
        else:
            body = s
        m = HEAD_RE.match(body)
        if not m:
            nontoken += 1
            continue
        tok = m.group(0)
        total += 1
        if tok in VOCAB:
            in_vocab += 1
        else:
            tail[tok] += 1

    # blocks
    blocks = []
    if dialect == "column0":
        for k, i in enumerate(col0_heads):
            end = col0_heads[k + 1] if k + 1 < len(col0_heads) else n
            name = HEADING_RE.match(lines[i].rstrip()).group(2)
            body = lines[i + 1:end]
            first = next((b.strip() for b in body if b.strip()), "")
            j = i - 1
            while j >= 0 and not lines[j].strip():
                j -= 1
            above = lines[j].strip() if j >= 0 else ""
            c2 = first.startswith("# [IMPL-") or above.startswith("- [IMPL-")
            ci = next((q for q, b in enumerate(body) if b.strip().startswith("Contract:")), None)
            c3 = ci is not None
            after = [strip_marker(b) for b in body[ci + 1:]] if c3 else []
            c4 = c3 and all(any(a.startswith(k2 + ":") for a in after) for k2 in ("PRE", "POST", "EFFECTS"))
            c1 = bool(UPPER_RE.match(name))
            failed = [r for r, ok in (("C1", c1), ("C2", c2), ("C3", c3), ("C4", c4)) if not ok]
            blocks.append({"name": name, "line": i + 1, "pass": not failed, "failed": failed})
    elif dialect == "bulleted":
        for i in h2_heads:
            name = H2_BLOCK_RE.match(lines[i].rstrip()).group(1)
            ends = [e for e in all_h2 if e > i]
            end = ends[0] if ends else n
            body_idx = list(range(i + 1, end))
            first_idx = next((q for q in body_idx if lines[q].strip()), None)
            first = lines[first_idx].strip() if first_idx is not None else ""
            c2 = first.startswith("- [IMPL-")
            region_body = [q for q in body_idx if in_region[q] and lines[q].strip()]
            c3 = any(strip_marker(lines[q]).startswith("Contract:") for q in region_body)
            after = [strip_marker(lines[q]) for q in region_body]
            c4 = c3 and all(any(a.startswith(k2 + ":") for a in after) for k2 in ("PRE", "POST", "EFFECTS"))
            c1 = bool(UPPER_RE.match(name))
            failed = [r for r, ok in (("C1", c1), ("C2", c2), ("C3", c3), ("C4", c4)) if not ok]
            blocks.append({"name": name, "line": i + 1, "pass": not failed, "failed": failed})

    header_ok = bool(lines) and lines[0].strip().startswith("# [IMPL-")
    grammar_ok = any(l.startswith("Grammar-Version:") for l in lines)
    return {
        "path": rel(path),
        "dialect": dialect,
        "head_tokens_total": total,
        "head_tokens_in_vocab": in_vocab,
        "coverage_pct": round(100.0 * in_vocab / total, 2) if total else None,
        "non_token_lines": nontoken,
        "prose_bullet_lines": prose,
        "out_of_vocab_tail": dict(sorted(tail.items(), key=lambda kv: (-kv[1], kv[0]))),
        "blocks": blocks,
        "unmeasured_coverage": total == 0,
        "unmeasured_conformance": len(blocks) == 0,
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


# ---------- type-token curve (unchanged from v1) ----------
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

# ---------- closed-set coverage ----------
rows_all = list(sidecar_rows.values())
measured_cov = [r for r in rows_all if not r["unmeasured_coverage"]]
unmeasured_cov = sorted(r["path"] for r in rows_all if r["unmeasured_coverage"])
cov_vals = [r["coverage_pct"] for r in measured_cov]
cov_below = sorted(r["path"] for r in measured_cov if r["coverage_pct"] < TH["closed_set_coverage_min_pct_each_sidecar"])
cov_pass = not unmeasured_cov and bool(cov_vals) and not cov_below

tail_total = Counter()
tail_files = {}
for r in rows_all:
    for tok, c in r["out_of_vocab_tail"].items():
        tail_total[tok] += c
        tail_files.setdefault(tok, set()).add(r["path"])
gap_table = [{"token": tok, "count": c, "sidecars": len(tail_files[tok]), "first_sidecar": min(tail_files[tok])}
             for tok, c in sorted(tail_total.items(), key=lambda kv: (-kv[1], kv[0]))]

# ---------- conformance ----------
all_blocks = [(r["path"], r["dialect"], b) for r in rows_all for b in r["blocks"]]
blocks_pass = sum(1 for _, _, b in all_blocks if b["pass"])
agg_conf = round(100.0 * blocks_pass / len(all_blocks), 2) if all_blocks else None
unmeasured_conf = sorted(r["path"] for r in rows_all if r["unmeasured_conformance"])
conf_pass = not unmeasured_conf and agg_conf is not None and agg_conf >= TH["structural_conformance_min_pct_aggregate"]

dialect_split = {}
for dname in ("column0", "bulleted", "none"):
    rs = [r for r in rows_all if r["dialect"] == dname]
    tot = sum(r["head_tokens_total"] for r in rs)
    inv = sum(r["head_tokens_in_vocab"] for r in rs)
    bl = [b for r in rs for b in r["blocks"]]
    dialect_split[dname] = {
        "sidecars": len(rs),
        "head_tokens_total": tot,
        "head_tokens_in_vocab": inv,
        "coverage_pct": round(100.0 * inv / tot, 2) if tot else None,
        "blocks": len(bl),
        "blocks_pass": sum(1 for b in bl if b["pass"]),
        "conformance_pct": round(100.0 * sum(1 for b in bl if b["pass"]) / len(bl), 2) if bl else None,
        "unmeasured_coverage": sum(1 for r in rs if r["unmeasured_coverage"]),
        "unmeasured_conformance": sum(1 for r in rs if r["unmeasured_conformance"]),
    }

# ---------- cross-run stability (measured units only) ----------
unit_stats = {}
unit_unmeasured = []
for k in side_keys:
    rs = [sidecar_rows[rel(p)] for p in units[k]["sidecar"]]
    if any(r["unmeasured_coverage"] or r["unmeasured_conformance"] for r in rs):
        unit_unmeasured.append(k)
        continue
    tot = sum(r["head_tokens_total"] for r in rs)
    inv = sum(r["head_tokens_in_vocab"] for r in rs)
    bl = [b for r in rs for b in r["blocks"]]
    unit_stats[k] = {
        "coverage_pct": round(100.0 * inv / tot, 2),
        "conformance_pct": round(100.0 * sum(1 for b in bl if b["pass"]) / len(bl), 2),
        "blocks": len(bl),
    }
cov_mean = sum(v["coverage_pct"] for v in unit_stats.values()) / len(unit_stats) if unit_stats else None
conf_mean = sum(v["conformance_pct"] for v in unit_stats.values()) / len(unit_stats) if unit_stats else None
drift = TH["cross_run_drift_max_points_below_mean"]
flagged = []
for k, v in sorted(unit_stats.items()):
    reasons = []
    if v["coverage_pct"] < cov_mean - drift:
        reasons.append("coverage")
    if v["conformance_pct"] < conf_mean - drift:
        reasons.append("conformance")
    if reasons:
        flagged.append({"unit": k, "reasons": reasons, **v})
stab_pass = bool(unit_stats) and not flagged and not unit_unmeasured

# ---------- presence and counts ----------
presence = []
for k in keys:
    u = units[k]
    presence.append({
        "unit": k, "req": len(u["req"]), "arch": len(u["arch"]), "impl_yaml": len(u["impl"]),
        "sidecar": len(u["sidecar"]), "working_dir": bool(u["working"]),
        "wf_text_files": len(u["wf_files"]), "evidence_files_excluded": u["evidence_count"],
    })
counts = {
    "req_records": sum(len(units[k]["req"]) for k in keys),
    "arch_records": sum(len(units[k]["arch"]) for k in keys),
    "impl_yaml_records": sum(len(units[k]["impl"]) for k in keys),
    "pseudocode_sidecars": sum(len(units[k]["sidecar"]) for k in keys),
    "working_dirs": sum(1 for k in keys if units[k]["working"]),
    "units_total": len(keys),
}

curve_pass = all_curve["last_quartile_new_share"] is not None and \
    all_curve["last_quartile_new_share"] < TH["type_token_last_quartile_new_share_max"]
verdicts = {
    "closed_set_coverage": "PASS" if cov_pass else "FAIL",
    "type_token_curve": "PASS" if curve_pass else "FAIL",
    "structural_conformance": "PASS" if conf_pass else "FAIL",
    "cross_run_stability": "PASS" if stab_pass else "FAIL",
}

# ---------- v1 comparison (read-only) ----------
v1 = json.loads((V1 / "results.json").read_text(encoding="utf-8"))
v1_cov = v1["closed_set_coverage"]
v1_conf = v1["structural_conformance"]
v1_stab = v1["cross_run_stability"]
comparison = [
    {"number": "Coverage, aggregate %", "v1": v1_cov["aggregate_pct"],
     "v2": round(100.0 * sum(r["head_tokens_in_vocab"] for r in measured_cov)
                 / max(1, sum(r["head_tokens_total"] for r in measured_cov)), 2)},
    {"number": "Coverage, minimum %", "v1": v1_cov["min_pct"], "v2": min(cov_vals) if cov_vals else None},
    {"number": "Sidecars measured for coverage", "v1": v1_cov["sidecars"], "v2": len(measured_cov)},
    {"number": "Sidecars below 95%", "v1": v1_cov["sidecars_below_threshold"], "v2": len(cov_below)},
    {"number": "Conformance, aggregate %", "v1": v1_conf["aggregate_pct"], "v2": agg_conf},
    {"number": "Blocks scored", "v1": v1_conf["blocks"], "v2": len(all_blocks)},
    {"number": "Blocks passing", "v1": v1_conf["blocks_pass"], "v2": blocks_pass},
    {"number": "Type-token last-quartile new share", "v1": v1["type_token_curve"]["all_text"]["last_quartile_new_share"],
     "v2": all_curve["last_quartile_new_share"]},
    {"number": "Units flagged for stability", "v1": len(v1_stab["flagged"]), "v2": len(flagged)},
    {"number": "Verdict: closed-set coverage", "v1": v1["verdicts"]["closed_set_coverage"], "v2": verdicts["closed_set_coverage"]},
    {"number": "Verdict: type-token curve", "v1": v1["verdicts"]["type_token_curve"], "v2": verdicts["type_token_curve"]},
    {"number": "Verdict: structural conformance", "v1": v1["verdicts"]["structural_conformance"], "v2": verdicts["structural_conformance"]},
    {"number": "Verdict: cross-run stability", "v1": v1["verdicts"]["cross_run_stability"], "v2": verdicts["cross_run_stability"]},
]

results = {
    "spec_sha256": hashlib.sha256(SPEC_PATH.read_bytes()).hexdigest(),
    "frozen_vocab_sha256": hashlib.sha256(FROZEN_BYTES).hexdigest(),
    "thresholds": TH,
    "counts": counts,
    "presence": presence,
    "closed_set_coverage": {
        "measured_sidecars": len(measured_cov),
        "unmeasured_sidecars": unmeasured_cov,
        "min_pct": min(cov_vals) if cov_vals else None,
        "aggregate_pct": round(100.0 * sum(r["head_tokens_in_vocab"] for r in measured_cov)
                               / max(1, sum(r["head_tokens_total"] for r in measured_cov)), 2),
        "below_threshold": cov_below,
        "gap_table": gap_table,
        "per_sidecar": [{k2: r[k2] for k2 in ("path", "unit", "dialect", "head_tokens_total",
                                             "head_tokens_in_vocab", "coverage_pct",
                                             "non_token_lines", "prose_bullet_lines")}
                        for r in sorted(rows_all, key=lambda r: r["path"])],
    },
    "type_token_curve": {"all_text": all_curve, "sidecars_only_descriptive": side_curve,
                         "total_words": total_words},
    "structural_conformance": {
        "blocks": len(all_blocks), "blocks_pass": blocks_pass, "aggregate_pct": agg_conf,
        "unmeasured_sidecars": unmeasured_conf,
        "dialect_split": dialect_split,
        "failing_blocks": [{"path": p, "dialect": d, **b} for p, d, b in all_blocks if not b["pass"]],
        "file_header_failures": sorted(r["path"] for r in rows_all if not r["file_header_ok"]),
        "grammar_version_failures": sorted(r["path"] for r in rows_all if not r["grammar_version_ok"]),
        "tracker_schema_checks_reported_only": tracker_rows,
    },
    "cross_run_stability": {
        "measured_units": len(unit_stats),
        "unmeasured_units": unit_unmeasured,
        "mean_coverage_pct": round(cov_mean, 2) if cov_mean is not None else None,
        "mean_conformance_pct": round(conf_mean, 2) if conf_mean is not None else None,
        "units": unit_stats,
        "flagged": flagged,
    },
    "verdicts": verdicts,
    "v1_comparison": comparison,
}

(HERE / "results_v2.json").write_text(json.dumps(results, indent=2, sort_keys=True, ensure_ascii=False) + "\n",
                                      encoding="utf-8")


# ---------- RESULTS_v2.md ----------
def fmt(v):
    return "n/a" if v is None else str(v)


md = ["# WF-trial vocab and structure results, v2\n",
      "Generated by `analyze_v2.py` from `results_v2.json`. Rules: `analysis-spec-v2.md` (sha256 `%s`). Vocab: `frozen-vocab.json` (sha256 `%s`).\n"
      % (results["spec_sha256"], results["frozen_vocab_sha256"]),
      "## Verdicts\n",
      "| Check | Threshold | Result | Verdict |\n| --- | --- | --- | --- |",
      "| Closed-set coverage (each sidecar) | ≥ %s%%, none unmeasured | min %s%%, aggregate %s%%, %d measured, %d unmeasured, %d below | **%s** |" % (
          TH["closed_set_coverage_min_pct_each_sidecar"], fmt(results["closed_set_coverage"]["min_pct"]),
          results["closed_set_coverage"]["aggregate_pct"], len(measured_cov), len(unmeasured_cov), len(cov_below),
          verdicts["closed_set_coverage"]),
      "| Type-token curve (last quartile new share) | < %s | %s (%d of %d types) | **%s** |" % (
          TH["type_token_last_quartile_new_share_max"], fmt(all_curve["last_quartile_new_share"]),
          all_curve["last_quartile_new_types"], all_curve["distinct_types"], verdicts["type_token_curve"]),
      "| Structural conformance (aggregate blocks) | ≥ %s%%, none unmeasured | %s%% (%d / %d blocks), %d unmeasured | **%s** |" % (
          TH["structural_conformance_min_pct_aggregate"], fmt(agg_conf), blocks_pass, len(all_blocks),
          len(unmeasured_conf), verdicts["structural_conformance"]),
      "| Cross-run stability | ≤ %s points below mean, none unmeasured | %d flagged of %d measured, %d unmeasured | **%s** |" % (
          drift, len(flagged), len(unit_stats), len(unit_unmeasured), verdicts["cross_run_stability"]),
      "", "## v1 vs v2\n",
      "| Number | v1 | v2 |\n| --- | --- | --- |"]
for c in comparison:
    md.append("| %s | %s | %s |" % (c["number"], fmt(c["v1"]), fmt(c["v2"])))
md += ["", "## Corpus counts (exact)\n", "| Artifact | Count |\n| --- | --- |"]
for label, key in (("REQ records", "req_records"), ("ARCH records", "arch_records"),
                   ("IMPL YAML records", "impl_yaml_records"), ("Pseudocode sidecars", "pseudocode_sidecars"),
                   ("Working dirs", "working_dirs"), ("Units", "units_total")):
    md.append("| %s | %s |" % (label, counts[key]))
md += ["", "## Dialect split\n",
       "| Dialect | Sidecars | Coverage % | Blocks | Blocks pass | Conformance % | Unmeasured (coverage / conformance) |",
       "| --- | --- | --- | --- | --- | --- | --- |"]
for dname, d in dialect_split.items():
    md.append("| %s | %d | %s | %d | %d | %s | %d / %d |" % (
        dname, d["sidecars"], fmt(d["coverage_pct"]), d["blocks"], d["blocks_pass"], fmt(d["conformance_pct"]),
        d["unmeasured_coverage"], d["unmeasured_conformance"]))
md += ["", "## 1. Closed-set coverage\n",
       "Unmeasured sidecars (zero head tokens): %s\n" % (", ".join("`%s`" % p for p in unmeasured_cov) or "none"),
       "Gap table (every out-of-vocab head token; no verdict effect):\n",
       "| Token | Count | Sidecars | First sidecar |\n| --- | --- | --- | --- |"]
for g in gap_table:
    md.append("| `%s` | %d | %d | `%s` |" % (g["token"], g["count"], g["sidecars"], g["first_sidecar"]))
md += ["", "Measured sidecars below %s%%:\n" % TH["closed_set_coverage_min_pct_each_sidecar"],
       "| Sidecar | Dialect | Coverage % | In-vocab / total |\n| --- | --- | --- | --- |"]
for r in sorted(measured_cov, key=lambda r: (r["coverage_pct"], r["path"])):
    if r["coverage_pct"] < TH["closed_set_coverage_min_pct_each_sidecar"]:
        md.append("| `%s` | %s | %s | %d / %d |" % (r["path"], r["dialect"], r["coverage_pct"],
                                                    r["head_tokens_in_vocab"], r["head_tokens_total"]))
md += ["", "## 2. Type-token curve\n",
       "- All text: %d distinct types over %d words; type-token ratio %s." % (
           all_curve["distinct_types"], total_words, all_curve["type_token_ratio"]),
       "- Last quartile (%d of %d units) adds %d new types = %s of total." % (
           all_curve["last_quartile_units"], all_curve["units"], all_curve["last_quartile_new_types"],
           fmt(all_curve["last_quartile_new_share"])),
       "- Sidecars only (descriptive): %d distinct types; last-quartile new share %s." % (
           side_curve["distinct_types"], fmt(side_curve["last_quartile_new_share"])), ""]
md += ["## 3. Structural conformance\n",
       "Rules: C1 UPPER_SNAKE name; C2 lead comment (in-body `# [IMPL-`, bullet above a `procedure` heading, or bullet directly under a `## NAME` heading); C3 contract present; C4 PRE, POST, EFFECTS in contract.\n",
       "Failing blocks: %d of %d.\n" % (len(all_blocks) - blocks_pass, len(all_blocks)),
       "| File | Dialect | Block | Line | Failed |\n| --- | --- | --- | --- | --- |"]
for p, d, b in all_blocks:
    if not b["pass"]:
        md.append("| `%s` | %s | `%s` | %d | %s |" % (p, d, b["name"], b["line"], ", ".join(b["failed"])))
md += ["", "Reported only: file-header failures %d; Grammar-Version failures %d; tracker schema OK %d of %d.\n" % (
    len(results["structural_conformance"]["file_header_failures"]),
    len(results["structural_conformance"]["grammar_version_failures"]),
    sum(1 for t in tracker_rows if t["schema_ok"]), len(tracker_rows)), ""]
md += ["## 4. Cross-run stability\n",
       "Measured units: %d. Unmeasured units (excluded): %s. Mean coverage %s%%, mean conformance %s%%. Flag a unit more than %s points below either mean.\n" % (
           len(unit_stats), ", ".join("`%s`" % u for u in unit_unmeasured) or "none",
           fmt(round(cov_mean, 2) if cov_mean is not None else None),
           fmt(round(conf_mean, 2) if conf_mean is not None else None), drift)]
if flagged:
    md += ["| Unit | Coverage % | Conformance % | Reasons |\n| --- | --- | --- | --- |"]
    for f in flagged:
        md.append("| `%s` | %s | %s | %s |" % (f["unit"], f["coverage_pct"], f["conformance_pct"], ", ".join(f["reasons"])))
else:
    md.append("No unit flagged.")
md += ["", "## Presence matrix\n",
       "| Unit | REQ | ARCH | IMPL yaml | Sidecar | Working dir | Text files | Evidence excluded |\n| --- | --- | --- | --- | --- | --- | --- | --- |"]
for r in presence:
    md.append("| `%s` | %d | %d | %d | %d | %s | %d | %d |" % (
        r["unit"], r["req"], r["arch"], r["impl_yaml"], r["sidecar"], "yes" if r["working_dir"] else "no",
        r["wf_text_files"], r["evidence_files_excluded"]))
(HERE / "RESULTS_v2.md").write_text("\n".join(md) + "\n", encoding="utf-8")
print(json.dumps(verdicts, sort_keys=True))
