/** Repository-relative path like csharp/tests/FooTests.cs → FooTests */
export function defaultCsharpClassNameFromTestPath(testCaseId: string | undefined): string | undefined {
  if (!testCaseId) return undefined;
  const base = testCaseId.replace(/\\/gu, "/").split("/").pop();
  if (!base?.endsWith(".cs")) return undefined;
  return base.slice(0, -3);
}

export type CsharpClassLineRange = { startLine: number; endLine: number };

export function findCsharpClassLineRange(
  lines: readonly string[],
  className: string,
): CsharpClassLineRange | undefined {
  const classPattern = new RegExp(`\\bclass\\s+${className}\\b`, "u");
  let startIndex = -1;
  for (let i = 0; i < lines.length; i++) {
    if (classPattern.test(lines[i] ?? "")) {
      startIndex = i;
      break;
    }
  }
  if (startIndex < 0) return undefined;
  let endIndex = lines.length - 1;
  for (let i = startIndex + 1; i < lines.length; i++) {
    const line = lines[i] ?? "";
    if (/^\s*public\s+class\s+\w+/u.test(line)) {
      endIndex = i - 1;
      break;
    }
  }
  while (endIndex > startIndex && !(lines[endIndex] ?? "").trim()) {
    endIndex -= 1;
  }
  return { startLine: startIndex + 1, endLine: endIndex + 1 };
}

export function lineWithinCsharpClass(
  lineNumber: number,
  range: CsharpClassLineRange | undefined,
): boolean {
  if (!range) return true;
  return lineNumber >= range.startLine && lineNumber <= range.endLine;
}