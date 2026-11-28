import {
  observationIdsForStatementIds,
  resolveStatementIdsForObservation,
} from "./statement-tag-binding.js";
import type { EvidenceObservation, SourceLocation } from "./types.js";

export type JavascriptEvidenceAdapterInput = {
  source: string;
  sourceRevision: string;
  blockRevision?: string;
  testCaseId?: string;
};

export type JavascriptEvidenceDiagnostic = {
  code: "invalid_source" | "unsupported_adapter" | "ambiguous_assertion";
  message: string;
  source: SourceLocation;
};

export type JavascriptEvidenceAdapterResult = {
  observations: EvidenceObservation[];
  diagnostics: JavascriptEvidenceDiagnostic[];
  derivation: "IMPL" | "REQ_ARCH" | "unknown";
  framework?: "vitest" | "jest" | "node-test";
};

type JavascriptFramework = "vitest" | "jest" | "node-test";

const EXPECT_UNSUPPORTED = [
  /\.toMatchSnapshot\s*\(/u,
  /\.toMatchInlineSnapshot\s*\(/u,
  /\bexpect\.soft\s*\(/u,
  /\bscreen\./u,
];

const EXPECT_BEHAVIOR =
  /\bexpect\s*\(.+\)\s*\.(toBe|toEqual|toStrictEqual|toBeTruthy|toBeFalsy|toBeNull|toBeDefined)\s*\(/u;
const EXPECT_THROW = /\bexpect\s*\(.+\)\s*\.toThrow\s*\(/u;
const EXPECT_REJECTS = /\bawait\s+expect\s*\(.+\)\s*\.rejects\.toThrow\s*\(/u;

const NODE_ASSERT_BEHAVIOR = /\bassert\.(equal|deepEqual|strictEqual|ok|match)\s*\(/u;
const NODE_ASSERT_FAILURE = /\bassert\.(throws|rejects)\s*\(/u;

function sourceLocation(
  testCaseId: string | undefined,
  line: number,
  column: number,
): SourceLocation {
  const base = testCaseId ?? "test.ts";
  return {
    location: `${base}:${line}`,
    line,
    column,
  };
}

function observationId(line: number, construct: string): string {
  return `javascript-${line}-${construct}`;
}

function provenanceFor(framework: JavascriptFramework): string {
  return `javascript-${framework}`;
}

export function detectJavascriptTestClassifier(testPath: string): boolean {
  if (/\.(test|spec)\.(ts|js)$/u.test(testPath)) return true;
  return /\/__tests__\/[^/]+\.(ts|js)$/u.test(testPath);
}

function detectFramework(source: string): JavascriptFramework | "ambiguous" | "unknown" {
  const hasVitest = /\bfrom\s+["']vitest["']/u.test(source) || /\bfrom\s+["']@vitest\//u.test(source);
  const hasJest =
    /\bfrom\s+["']@jest\/globals["']/u.test(source) ||
    (/\bfrom\s+["']jest["']/u.test(source) && /\bexpect\b/u.test(source));
  const hasNodeTest = /\bfrom\s+["']node:test["']/u.test(source);
  const hasNodeAssert = /\bfrom\s+["']node:assert/u.test(source);

  const count = [hasVitest, hasJest, hasNodeTest && hasNodeAssert].filter(Boolean).length;
  if (count > 1) return "ambiguous";
  if (hasVitest) return "vitest";
  if (hasJest) return "jest";
  if (hasNodeTest && hasNodeAssert) return "node-test";
  if (hasNodeAssert && /\bassert\./u.test(source)) return "node-test";
  if (/\bexpect\s*\(/u.test(source)) return "jest";
  return "unknown";
}

function pushObservation(
  observations: EvidenceObservation[],
  input: JavascriptEvidenceAdapterInput,
  lines: string[],
  framework: JavascriptFramework,
  line: number,
  column: number,
  construct: string,
  kind: EvidenceObservation["kind"],
  value: string,
): void {
  const lineLocalId = observationId(line, construct);
  const statementIds = resolveStatementIdsForObservation(
    lineLocalId,
    lines,
    line - 1,
    "javascript",
  );
  const observationIds = observationIdsForStatementIds(lineLocalId, statementIds, lineLocalId);
  const base = {
    direction: "test" as const,
    kind,
    value,
    reliable: true,
    source: sourceLocation(input.testCaseId, line, column),
    provenance: provenanceFor(framework),
    blockRevision: input.blockRevision ?? input.sourceRevision,
  };
  statementIds.forEach((statementId, index) => {
    observations.push({
      id: observationIds[index] ?? lineLocalId,
      ...base,
      statementId,
      order: observations.length + 1,
    });
  });
}

function firstExpectIndex(line: string): number | undefined {
  const match = line.match(/\bexpect\s*\(/u);
  return match?.index;
}

function firstAssertIndex(line: string): number | undefined {
  const match = line.match(/\bassert\./u);
  return match?.index;
}

function parseExpectLine(
  line: string,
  lineNumber: number,
  input: JavascriptEvidenceAdapterInput,
  lines: string[],
  framework: JavascriptFramework,
  observations: EvidenceObservation[],
  diagnostics: JavascriptEvidenceDiagnostic[],
): void {
  if (/\bexpect\.soft\b/u.test(line)) {
    const idx = line.search(/\bexpect\.soft/u);
    diagnostics.push({
      code: "unsupported_adapter",
      message: "Unsupported expect construct: expect.soft.",
      source: sourceLocation(input.testCaseId, lineNumber, idx + 1),
    });
    return;
  }
  for (const pattern of EXPECT_UNSUPPORTED) {
    const hit = pattern.exec(line);
    if (hit && hit.index !== undefined) {
      diagnostics.push({
        code: "unsupported_adapter",
        message: `Unsupported expect construct: ${hit[0]}.`,
        source: sourceLocation(input.testCaseId, lineNumber, hit.index + 1),
      });
      return;
    }
  }
  const rejectsMatch = EXPECT_REJECTS.exec(line);
  if (rejectsMatch && rejectsMatch.index !== undefined) {
    pushObservation(
      observations,
      input,
      lines,
      framework,
      lineNumber,
      rejectsMatch.index + 1,
      "expect.rejects",
      "failure",
      line.slice(rejectsMatch.index).trim(),
    );
    return;
  }
  const throwMatch = EXPECT_THROW.exec(line);
  if (throwMatch && throwMatch.index !== undefined) {
    pushObservation(
      observations,
      input,
      lines,
      framework,
      lineNumber,
      throwMatch.index + 1,
      "expect.toThrow",
      "failure",
      line.slice(throwMatch.index).trim(),
    );
    return;
  }
  const behaviorMatch = EXPECT_BEHAVIOR.exec(line);
  if (behaviorMatch && behaviorMatch.index !== undefined) {
    pushObservation(
      observations,
      input,
      lines,
      framework,
      lineNumber,
      behaviorMatch.index + 1,
      "expect",
      "behavior",
      line.slice(behaviorMatch.index).trim(),
    );
    return;
  }
  if (/\bexpect\s*\(/u.test(line)) {
    const idx = firstExpectIndex(line) ?? 1;
    diagnostics.push({
      code: "unsupported_adapter",
      message: "Unsupported expect matcher chain.",
      source: sourceLocation(input.testCaseId, lineNumber, idx + 1),
    });
  }
}

function parseNodeAssertLine(
  line: string,
  lineNumber: number,
  input: JavascriptEvidenceAdapterInput,
  lines: string[],
  framework: JavascriptFramework,
  observations: EvidenceObservation[],
  diagnostics: JavascriptEvidenceDiagnostic[],
): void {
  const failureMatch = NODE_ASSERT_FAILURE.exec(line);
  if (failureMatch && failureMatch.index !== undefined) {
    pushObservation(
      observations,
      input,
      lines,
      framework,
      lineNumber,
      failureMatch.index + 1,
      failureMatch[0].split("(")[0] ?? "assert.throws",
      "failure",
      line.slice(failureMatch.index).trim(),
    );
    return;
  }
  const behaviorMatch = NODE_ASSERT_BEHAVIOR.exec(line);
  if (behaviorMatch && behaviorMatch.index !== undefined) {
    pushObservation(
      observations,
      input,
      lines,
      framework,
      lineNumber,
      behaviorMatch.index + 1,
      behaviorMatch[0].split("(")[0] ?? "assert",
      "behavior",
      line.slice(behaviorMatch.index).trim(),
    );
    return;
  }
  if (/\bassert\./u.test(line)) {
    const idx = firstAssertIndex(line) ?? 1;
    diagnostics.push({
      code: "unsupported_adapter",
      message: "Unsupported node:assert construct.",
      source: sourceLocation(input.testCaseId, lineNumber, idx + 1),
    });
  }
}

// [IMPL-TIED_ADVERSARIAL_INQUIRY] [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY]
// How: extract the approved Vitest, Jest, and node:test assertion subset and emit unresolved diagnostics for unsupported adapters.
export function parseJavascriptTestEvidence(
  input: JavascriptEvidenceAdapterInput,
): JavascriptEvidenceAdapterResult {
  const diagnostics: JavascriptEvidenceDiagnostic[] = [];
  const observations: EvidenceObservation[] = [];
  if (!input.sourceRevision.trim()) {
    diagnostics.push({
      code: "invalid_source",
      message: "sourceRevision is required.",
      source: { location: "<input>", line: 1, column: 1 },
    });
    return { observations, diagnostics, derivation: "unknown" };
  }

  const frameworkState = detectFramework(input.source);
  let resolvedFramework: JavascriptFramework | undefined;

  const lines = input.source.split(/\r?\n/u);
  lines.forEach((line, index) => {
    const lineNumber = index + 1;
    const hasExpect = /\bexpect(?:\s*\(|\.)/u.test(line);
    const hasAssert = /\bassert\./u.test(line);
    if (!hasExpect && !hasAssert) return;

    if (frameworkState === "ambiguous") {
      const col = hasExpect ? (firstExpectIndex(line) ?? 1) : (firstAssertIndex(line) ?? 1);
      diagnostics.push({
        code: "unsupported_adapter",
        message: "Ambiguous JavaScript test framework imports.",
        source: sourceLocation(input.testCaseId, lineNumber, col),
      });
      return;
    }
    if (frameworkState === "unknown") {
      const col = hasExpect ? (firstExpectIndex(line) ?? 1) : (firstAssertIndex(line) ?? 1);
      diagnostics.push({
        code: "unsupported_adapter",
        message: "Missing or unrecognized JavaScript test framework import.",
        source: sourceLocation(input.testCaseId, lineNumber, col),
      });
      return;
    }

    resolvedFramework = frameworkState;
    if (frameworkState === "node-test") {
      if (hasAssert) {
        parseNodeAssertLine(line, lineNumber, input, lines, frameworkState, observations, diagnostics);
      } else if (hasExpect) {
        const idx = firstExpectIndex(line) ?? 1;
        diagnostics.push({
          code: "unsupported_adapter",
          message: "node:test sources must use assert.* not expect.",
          source: sourceLocation(input.testCaseId, lineNumber, idx),
        });
      }
    } else {
      if (hasExpect) {
        parseExpectLine(line, lineNumber, input, lines, frameworkState, observations, diagnostics);
      } else if (hasAssert) {
        const idx = firstAssertIndex(line) ?? 1;
        diagnostics.push({
          code: "unsupported_adapter",
          message: "Vitest/Jest sources must use expect not assert.",
          source: sourceLocation(input.testCaseId, lineNumber, idx),
        });
      }
    }
  });

  return {
    observations,
    diagnostics,
    framework: resolvedFramework,
    derivation: /\b(?:IMPL|REQ|ARCH)-[A-Z0-9_-]+\b/u.test(input.source)
      ? "IMPL"
      : "unknown",
  };
}