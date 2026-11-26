/**
 * [REQ-TIED_SKILL_QUALITY_CONTRACT] [ARCH-TIED_SKILL_QUALITY_CONTRACT] [IMPL-TIED_SKILL_QUALITY_CONTRACT]
 * Summary: Repo-internal skill-quality lint for managed prompt-type SKILL.md files. Not shipped to clients.
 * Hard rules fail; advisory rules warn. Verify-line detection is a pattern match, not a quality judgment.
 */
import fs from "node:fs";
import path from "node:path";

const OUTPUT_KEYWORDS = /\b(produces?|outputs?|writes?|creates?|generates?|emits?|returns?|artifacts?|stubs?|records?|reports?)\b/i;
const VERIFY_PATTERN = /\b(Verify|Check):|\bgrep\b|\bexists?\b|\bfile\b.*\b(present|exists?)\b/i;
const BODY_LINE_LIMIT = 300;

function frontMatterDescription(content) {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!match) return "";
  const line = match[1].split(/\r?\n/).find((l) => /^description:/.test(l));
  if (!line) return "";
  return line.replace(/^description:\s*/, "").replace(/^"|"$/g, "").trim();
}

function sectionLines(lines, heading) {
  const start = lines.findIndex((l) => l.trim() === heading);
  if (start === -1) return null;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i += 1) {
    if (/^## /.test(lines[i])) {
      end = i;
      break;
    }
  }
  return lines.slice(start + 1, end);
}

function hasErrorRecoveryTable(lines) {
  const start = lines.findIndex((l) => l.trim() === "## Error recovery");
  if (start === -1) return false;
  const after = lines.slice(start + 1);
  const firstContent = after.findIndex((l) => l.trim() !== "");
  return firstContent !== -1 && after[firstContent].trim().startsWith("|");
}

function numberedSteps(sectionBody) {
  const steps = [];
  let current = null;
  for (const line of sectionBody) {
    if (/^\d+\.\s/.test(line)) {
      if (current) steps.push(current);
      current = { text: [line] };
    } else if (current) {
      current.text.push(line);
    }
  }
  if (current) steps.push(current);
  return steps;
}

export function lintSkillQuality(skillDir, content) {
  const failures = [];
  const warnings = [];
  const lines = content.split(/\r?\n/);

  if (!hasErrorRecoveryTable(lines)) {
    failures.push("missing error-recovery table (## Error recovery with a failure | fix table)");
  }

  const procedure = sectionLines(lines, "## Procedure");
  if (procedure) {
    const steps = numberedSteps(procedure);
    if (steps.length === 0) {
      failures.push("procedure has no numbered steps (number each procedure step)");
    }
    steps.forEach((step, index) => {
      if (!VERIFY_PATTERN.test(step.text.join("\n"))) {
        failures.push(`step ${index + 1} lacks verification (add a Verify: or Check: line)`);
      }
    });
  } else {
    failures.push("missing ## Procedure section with numbered steps");
  }

  const description = frontMatterDescription(content);
  if (!OUTPUT_KEYWORDS.test(description)) {
    failures.push("description does not name output (say what artifact the skill produces)");
  }

  const hasGolden = fs.existsSync(path.join(skillDir, "examples.md"))
    || fs.existsSync(path.join(skillDir, "golden.md"));
  if (!hasGolden) warnings.push("no golden-case file (examples.md or golden.md)");

  if (lines.length > BODY_LINE_LIMIT) {
    warnings.push(`body over ${BODY_LINE_LIMIT} lines (${lines.length})`);
  }

  if (lines.some((l) => /^\|[^|]*\|\s*Try again\s*\|/i.test(l))) {
    warnings.push("bare Try again recovery entry (name the concrete fix)");
  }

  return { failures, warnings };
}
