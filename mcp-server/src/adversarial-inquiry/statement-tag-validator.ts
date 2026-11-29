// [IMPL-TIED_AI_CANONICAL_STATEMENT_TAG_BINDING] [ARCH-TIED_AI_CANONICAL_STATEMENT_TAG_BINDING] [REQ-TIED_AI_CANONICAL_STATEMENT_TAG_BINDING]
// How: VALIDATE_STATEMENT_TAG_PLACEMENT emits placement diagnostics before adapter bind.

import {
  isCommentOnlyLine,
  lineIsInCsharpTestMethod,
  parseStatementTagsFromLine,
  type StatementTagLanguage,
} from "./statement-tag-binding.js";

export type StatementTagPlacementCode =
  | "tag_binding_deprecated_preamble"
  | "tag_binding_anchor_mismatch";

export type StatementTagPlacementDiagnostic = {
  code: StatementTagPlacementCode;
  message: string;
  line: number;
  column: number;
  statementIds: string[];
};

function isMethodAnchorLine(line: string, language: StatementTagLanguage): boolean {
  const trimmed = line.trim();
  if (language === "csharp") {
    return /\[(Fact|Theory|TestMethod)\]/u.test(line)
      || /\b(?:public|private|protected|internal)\s+(?:(?:static|async)\s+)*(?:void|Task)\s+\w+/u.test(line);
  }
  if (language === "go") {
    return /^func\s+Test\w*\s*\(/u.test(trimmed);
  }
  if (language === "ruby") {
    return /\bdef\s+(?:test_|test)\w*/u.test(line);
  }
  return /\b(?:it|test)\s*\(/u.test(line);
}

function isScopeBoundaryLine(line: string, language: StatementTagLanguage): boolean {
  const t = line.trim();
  if (!t) return false;
  if (language === "csharp") {
    return /\b(?:class|struct|record|namespace|interface)\b/u.test(t) && !isMethodAnchorLine(line, language);
  }
  if (language === "go") {
    return /^func\s+(?!Test)/u.test(t) || /^type\s+\w+/u.test(t);
  }
  if (language === "ruby") {
    return /\bclass\b/u.test(t) || /\bmodule\b/u.test(t);
  }
  return /\bdescribe\s*\(/u.test(t) || /\bexport\s+(?:default\s+)?(?:function|class)\b/u.test(t);
}

function findMethodAnchorLine(
  lines: string[],
  lineIndex: number,
  language: StatementTagLanguage,
): number {
  for (let i = lineIndex; i >= 0; i--) {
    const line = lines[i]!;
    if (isScopeBoundaryLine(line, language)) break;
    if (isMethodAnchorLine(line, language)) return i;
  }
  return -1;
}

function isCsharpTestMethodAnchor(lines: string[], anchorIndex: number): boolean {
  if (/\[(Fact|Theory|TestMethod)\]/u.test(lines[anchorIndex] ?? "")) return true;
  for (let j = anchorIndex - 1; j >= Math.max(0, anchorIndex - 2); j--) {
    const line = lines[j] ?? "";
    if (/\[(Fact|Theory|TestMethod)\]/u.test(line)) return true;
    const t = line.trim();
    if (t && !isCommentOnlyLine(line)) return false;
  }
  return false;
}

function lineAllowsPreambleBeforeAnchor(line: string, language: StatementTagLanguage): boolean {
  const t = line.trim();
  if (!t) return true;
  if (isCommentOnlyLine(line)) return true;
  if (language === "csharp" && /^\[/u.test(t)) return true;
  return false;
}

function isDeprecatedPreambleCommentLine(
  lines: string[],
  lineIndex: number,
  language: StatementTagLanguage,
): boolean {
  if (!isCommentOnlyLine(lines[lineIndex] ?? "")) return false;
  let anchor = -1;
  for (let j = lineIndex + 1; j < lines.length; j++) {
    const line = lines[j]!;
    if (isScopeBoundaryLine(line, language) && j > lineIndex + 1) break;
    if (isMethodAnchorLine(line, language)) {
      anchor = j;
      break;
    }
  }
  if (anchor < 0) return false;
  if (language === "csharp" && !isCsharpTestMethodAnchor(lines, anchor)) return false;
  for (let j = lineIndex + 1; j < anchor; j++) {
    if (!lineAllowsPreambleBeforeAnchor(lines[j] ?? "", language)) return false;
  }
  return true;
}

/** Scan source for deprecated preamble tags and tags outside test method anchors. */
export function validateStatementTagPlacement(
  source: string,
  language: StatementTagLanguage = "csharp",
): StatementTagPlacementDiagnostic[] {
  const lines = source.split(/\r?\n/u);
  const diagnostics: StatementTagPlacementDiagnostic[] = [];
  const seen = new Set<string>();

  lines.forEach((line, lineIndex) => {
    const tags = parseStatementTagsFromLine(line);
    if (tags.length === 0) return;
    const commentOnly = isCommentOnlyLine(line);
    if (!commentOnly) {
      if (language === "csharp" && lineIsInCsharpTestMethod(lines, lineIndex)) {
        return;
      }
      if (language !== "csharp") {
        return;
      }
    }
    if (!commentOnly) return;

    const column = Math.max(1, line.search(/\bS-\d{2}\b/u) + 1);
    const keyBase = `${lineIndex}:${tags.join(",")}`;

    if (isDeprecatedPreambleCommentLine(lines, lineIndex, language)) {
      const key = `dep:${keyBase}`;
      if (seen.has(key)) return;
      seen.add(key);
      diagnostics.push({
        code: "tag_binding_deprecated_preamble",
        message:
          "Statement id tags on lines above the assertion are deprecated; use trailing // S-nn on the assertion line.",
        line: lineIndex + 1,
        column,
        statementIds: tags,
      });
      return;
    }

    const inTestMethod = language === "csharp"
      ? lineIsInCsharpTestMethod(lines, lineIndex)
      : findMethodAnchorLine(lines, lineIndex, language) >= 0;
    if (!inTestMethod) {
      const key = `mis:${keyBase}`;
      if (seen.has(key)) return;
      seen.add(key);
      diagnostics.push({
        code: "tag_binding_anchor_mismatch",
        message: "Statement id tag is not under a recognized test method anchor.",
        line: lineIndex + 1,
        column,
        statementIds: tags,
      });
    }
  });

  return diagnostics;
}