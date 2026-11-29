export type StatementTagLanguage = "csharp" | "go" | "ruby" | "javascript" | "powershell";

const TAG_TOKEN = /\bS-\d{2}\b/gu;

/** Extract S-nn ids from text that is already known to be comment payload or tag list. */
export function extractStatementTagIds(text: string): string[] {
  const ids: string[] = [];
  for (const match of text.matchAll(TAG_TOKEN)) {
    ids.push(match[0]!);
  }
  return ids;
}

/** Tags on a full-line comment (`//` or `#` only) or trailing comment on a code line. */
export function parseStatementTagsFromLine(line: string): string[] {
  const trimmed = line.trim();
  if (/^(?:\/\/|#)/u.test(trimmed)) {
    return extractStatementTagIds(trimmed.replace(/^(?:\/\/|#)\s*/u, ""));
  }
  const trailing = line.match(/(?:\/\/|#)\s*(.+)$/u);
  if (!trailing) return [];
  return extractStatementTagIds(trailing[1]!);
}

/** True when the line is only a comment (no code before // or #). */
export function isCommentOnlyLine(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed) return false;
  return /^(?:\/\/|#)/u.test(trimmed);
}

function isMethodAnchorLine(line: string, language: StatementTagLanguage): boolean {
  if (language === "csharp") {
    return /\[(Fact|Theory|TestMethod)\]/u.test(line)
      || /\b(?:public|private|protected|internal)\s+(?:(?:static|async)\s+)*(?:void|Task)\s+\w+/u.test(line);
  }
  if (language === "go") {
    return /^func\s+Test\w*\s*\(/u.test(trimmedLine(line));
  }
  if (language === "ruby") {
    return /\bdef\s+(?:test_|test)\w*/u.test(line);
  }
  if (language === "powershell") {
    return /^\s*It\s+'/u.test(line)
      || /^\s*Describe\s'/u.test(line)
      || /^\s*Test-Refusal\s/u.test(line)
      || /^\s*Write-CaseResult\s/u.test(line);
  }
  return /\b(?:it|test)\s*\(/u.test(line);
}

function trimmedLine(line: string): string {
  return line.trim();
}

function isScopeBoundaryLine(line: string, language: StatementTagLanguage): boolean {
  const t = trimmedLine(line);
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
  if (language === "powershell") {
    return /^\s*function\s+\w+/u.test(t) || /^\s*Describe\s'/u.test(t);
  }
  return /\bdescribe\s*\(/u.test(t) || /\bexport\s+(?:default\s+)?(?:function|class)\b/u.test(t);
}

/** Nearest containing method anchor (first match walking up from the assertion line). */
function findMethodAnchorLine(lines: string[], lineIndex: number, language: StatementTagLanguage): number {
  for (let i = lineIndex; i >= 0; i--) {
    const line = lines[i]!;
    if (isScopeBoundaryLine(line, language)) break;
    if (isMethodAnchorLine(line, language)) return i;
  }
  return -1;
}

function isCsharpTestMethodAnchor(lines: string[], anchorIndex: number): boolean {
  for (let j = anchorIndex - 1; j >= Math.max(0, anchorIndex - 2); j--) {
    const line = lines[j] ?? "";
    if (/\[(Fact|Theory|TestMethod)\]/u.test(line)) return true;
    const t = trimmedLine(line);
    if (t && !isCommentOnlyLine(line)) return false;
  }
  return false;
}

/** Tags from comment lines immediately above a test method anchor ([Fact] / public void Test_*). */
export function inheritedMethodStatementTags(
  lines: string[],
  lineIndex: number,
  language: StatementTagLanguage,
): string[] {
  const anchor = findMethodAnchorLine(lines, lineIndex, language);
  if (anchor < 0) return [];
  if (language === "csharp" && !isCsharpTestMethodAnchor(lines, anchor)) return [];
  const tagAnchor = csharpTagAnchorLine(lines, anchor);
  return tagsInPreambleAboveAnchor(lines, tagAnchor, language);
}

function csharpTagAnchorLine(lines: string[], methodAnchor: number): number {
  for (let j = methodAnchor - 1; j >= Math.max(0, methodAnchor - 4); j--) {
    if (/\[(Fact|Theory|TestMethod)\]/u.test(lines[j] ?? "")) return j;
  }
  return methodAnchor;
}

export function lineIsInCsharpTestMethod(lines: string[], lineIndex: number): boolean {
  const anchor = findMethodAnchorLine(lines, lineIndex, "csharp");
  if (anchor < 0) return false;
  if (isCsharpTestMethodAnchor(lines, anchor)) return true;
  const signature = lines[anchor] ?? "";
  if (/\bprivate\s+static\b/u.test(signature)) return false;
  return /\bpublic\s+(?:(?:static|async)\s+)*(?:void|Task)\s+\w+/u.test(signature);
}

function tagsInPreambleAboveAnchor(
  lines: string[],
  anchor: number,
  language: StatementTagLanguage,
): string[] {

  let lastTags: string[] = [];
  for (let j = anchor - 1; j >= 0; j--) {
    const line = lines[j]!;
    if (isScopeBoundaryLine(line, language)) break;
    const t = trimmedLine(line);
    if (!t) continue;
    if (isCommentOnlyLine(line)) {
      const tags = parseStatementTagsFromLine(line);
      if (tags.length > 0) lastTags = tags;
      continue;
    }
    if (isMethodAnchorLine(line, language)) break;
    break;
  }
  return lastTags;
}

export function orderFromStatementId(statementId: string): number | undefined {
  const match = /^S-(\d{2})$/u.exec(statementId);
  if (!match) return undefined;
  return Number.parseInt(match[1]!, 10);
}

// [IMPL-TIED_AI_CANONICAL_STATEMENT_TAG_BINDING] [ARCH-TIED_AI_CANONICAL_STATEMENT_TAG_BINDING] [REQ-TIED_AI_CANONICAL_STATEMENT_TAG_BINDING]
// How: trailing // S-nn on assertion line only; no preamble inheritance (diagnostics via validateStatementTagPlacement).
export function resolveStatementIdsForObservation(
  lineLocalId: string,
  lines: string[],
  lineIndex: number,
  _language: StatementTagLanguage,
): string[] {
  const lineTags = parseStatementTagsFromLine(lines[lineIndex] ?? "");
  if (lineTags.length > 0) return lineTags;
  return [lineLocalId];
}

export function observationIdsForStatementIds(
  baseObservationId: string,
  statementIds: string[],
  lineLocalId: string,
): string[] {
  if (statementIds.length === 1 && statementIds[0] === lineLocalId) {
    return [baseObservationId];
  }
  return statementIds.map((statementId) => `${baseObservationId}@${statementId}`);
}