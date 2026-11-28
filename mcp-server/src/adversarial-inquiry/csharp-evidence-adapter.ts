import type { EvidenceObservation, SourceLocation } from "./types.js";

export type CsharpEvidenceAdapterInput = {
  source: string;
  sourceRevision: string;
  blockRevision?: string;
  testCaseId?: string;
};

export type CsharpEvidenceDiagnostic = {
  code: "invalid_source" | "unsupported_adapter" | "ambiguous_assertion";
  message: string;
  source: SourceLocation;
};

export type CsharpEvidenceAdapterResult = {
  observations: EvidenceObservation[];
  diagnostics: CsharpEvidenceDiagnostic[];
  derivation: "IMPL" | "REQ_ARCH" | "unknown";
  framework?: "xunit" | "nunit" | "mstest";
};

type CsharpFramework = "xunit" | "nunit" | "mstest";

const XUNIT_BEHAVIOR = new Set([
  "equal",
  "true",
  "false",
  "empty",
  "notnull",
  "null",
]);

const XUNIT_UNSUPPORTED = [
  /\bAssert\.Single\b/u,
  /\bAssert\.Contains\b/u,
  /\bAssert\.Collection\b/u,
  /\bAssert\.InRange\b/u,
  /\b\.Should\s*\(/u,
];

const NUNIT_BEHAVIOR_THAT = /\bAssert\.That\s*\([^,]+,\s*Is\.(EqualTo|True|False|Empty|Null|Not\.Null)/u;
const NUNIT_BEHAVIOR_SIMPLE = /\bAssert\.(AreEqual|IsTrue|IsFalse)\s*\(/u;
const NUNIT_FAILURE = /\bAssert\.(Throws|ThrowsAsync|Catch)\b/u;

const MSTEST_BEHAVIOR = /\bAssert\.(AreEqual|IsTrue|IsFalse|IsNull|IsNotNull)\s*\(/u;
const MSTEST_FAILURE = /\bAssert\.ThrowsException(?:Async)?\s*</u;

function sourceLocation(
  testCaseId: string | undefined,
  line: number,
  column: number,
): SourceLocation {
  const base = testCaseId ?? "test.cs";
  return {
    location: `${base}:${line}`,
    line,
    column,
  };
}

function observationId(line: number, construct: string): string {
  return `csharp-${line}-${construct}`;
}

function provenanceFor(framework: CsharpFramework): string {
  return `csharp-${framework}`;
}

export function detectCsharpTestClassifier(testPath: string): boolean {
  return testPath.endsWith(".cs");
}

function detectFramework(source: string): CsharpFramework | "ambiguous" | "unknown" {
  const hasXunit = /\busing\s+Xunit\s*;/u.test(source);
  const hasNunit = /\busing\s+NUnit\.Framework\s*;/u.test(source);
  const hasMstest = /\busing\s+Microsoft\.VisualStudio\.TestTools\.UnitTesting\s*;/u.test(source);
  const count = [hasXunit, hasNunit, hasMstest].filter(Boolean).length;
  if (count > 1) return "ambiguous";
  if (hasXunit) return "xunit";
  if (hasNunit) return "nunit";
  if (hasMstest) return "mstest";
  return "unknown";
}

function pushObservation(
  observations: EvidenceObservation[],
  input: CsharpEvidenceAdapterInput,
  framework: CsharpFramework,
  line: number,
  column: number,
  construct: string,
  kind: EvidenceObservation["kind"],
  value: string,
): void {
  const id = observationId(line, construct);
  observations.push({
    id,
    direction: "test",
    statementId: id,
    kind,
    value,
    order: observations.length + 1,
    reliable: true,
    source: sourceLocation(input.testCaseId, line, column),
    provenance: provenanceFor(framework),
    blockRevision: input.blockRevision ?? input.sourceRevision,
  });
}

function firstAssertIndex(line: string): number | undefined {
  const match = line.match(/\bAssert\b/u);
  return match?.index;
}

function parseXunitLine(
  line: string,
  lineNumber: number,
  input: CsharpEvidenceAdapterInput,
  framework: CsharpFramework,
  observations: EvidenceObservation[],
  diagnostics: CsharpEvidenceDiagnostic[],
): void {
  for (const pattern of XUNIT_UNSUPPORTED) {
    const hit = pattern.exec(line);
    if (hit && hit.index !== undefined) {
      diagnostics.push({
        code: "unsupported_adapter",
        message: `Unsupported xUnit construct: ${hit[0]}.`,
        source: sourceLocation(input.testCaseId, lineNumber, hit.index + 1),
      });
      return;
    }
  }
  const throwsMatch = line.match(/\bAssert\.(Throws(?:Any|Async)?)\s*</u);
  if (throwsMatch && throwsMatch.index !== undefined) {
    pushObservation(
      observations,
      input,
      framework,
      lineNumber,
      throwsMatch.index + 1,
      throwsMatch[1]!,
      "failure",
      line.slice(throwsMatch.index).trim(),
    );
    return;
  }
  const assertMatch = line.match(/\bAssert\.([A-Za-z]+)\s*\(/u);
  if (!assertMatch || assertMatch.index === undefined) return;
  const name = assertMatch[1]!.toLowerCase();
  if (!XUNIT_BEHAVIOR.has(name)) {
    diagnostics.push({
      code: "unsupported_adapter",
      message: `Unsupported xUnit construct: Assert.${assertMatch[1]}.`,
      source: sourceLocation(input.testCaseId, lineNumber, assertMatch.index + 1),
    });
    return;
  }
  pushObservation(
    observations,
    input,
    framework,
    lineNumber,
    assertMatch.index + 1,
    `Assert.${assertMatch[1]}`,
    "behavior",
    line.slice(assertMatch.index).trim(),
  );
}

function parseNunitLine(
  line: string,
  lineNumber: number,
  input: CsharpEvidenceAdapterInput,
  framework: CsharpFramework,
  observations: EvidenceObservation[],
  diagnostics: CsharpEvidenceDiagnostic[],
): void {
  if (/\bAssert\.Pass\s*\(/u.test(line)) {
    const idx = line.search(/\bAssert\.Pass/u);
    diagnostics.push({
      code: "unsupported_adapter",
      message: "Unsupported NUnit construct: Assert.Pass.",
      source: sourceLocation(input.testCaseId, lineNumber, idx + 1),
    });
    return;
  }
  const failureMatch = NUNIT_FAILURE.exec(line);
  if (failureMatch && failureMatch.index !== undefined) {
    pushObservation(
      observations,
      input,
      framework,
      lineNumber,
      failureMatch.index + 1,
      failureMatch[0].split("(")[0] ?? "Assert.Throws",
      "failure",
      line.slice(failureMatch.index).trim(),
    );
    return;
  }
  const thatMatch = NUNIT_BEHAVIOR_THAT.exec(line);
  if (thatMatch && thatMatch.index !== undefined) {
    pushObservation(
      observations,
      input,
      framework,
      lineNumber,
      thatMatch.index + 1,
      "Assert.That",
      "behavior",
      line.slice(thatMatch.index).trim(),
    );
    return;
  }
  const simpleMatch = NUNIT_BEHAVIOR_SIMPLE.exec(line);
  if (simpleMatch && simpleMatch.index !== undefined) {
    pushObservation(
      observations,
      input,
      framework,
      lineNumber,
      simpleMatch.index + 1,
      simpleMatch[0].split("(")[0] ?? "Assert",
      "behavior",
      line.slice(simpleMatch.index).trim(),
    );
    return;
  }
  if (/\bAssert\.That\b/u.test(line)) {
    const idx = line.search(/\bAssert\.That/u);
    diagnostics.push({
      code: "unsupported_adapter",
      message: "Unsupported NUnit Assert.That constraint.",
      source: sourceLocation(input.testCaseId, lineNumber, idx + 1),
    });
  }
}

function parseMstestLine(
  line: string,
  lineNumber: number,
  input: CsharpEvidenceAdapterInput,
  framework: CsharpFramework,
  observations: EvidenceObservation[],
  diagnostics: CsharpEvidenceDiagnostic[],
): void {
  if (/\b(CollectionAssert|StringAssert)\./u.test(line)) {
    const idx = line.search(/\b(CollectionAssert|StringAssert)/u);
    diagnostics.push({
      code: "unsupported_adapter",
      message: "Unsupported MSTest collection/string assert.",
      source: sourceLocation(input.testCaseId, lineNumber, idx + 1),
    });
    return;
  }
  const failureMatch = MSTEST_FAILURE.exec(line);
  if (failureMatch && failureMatch.index !== undefined) {
    pushObservation(
      observations,
      input,
      framework,
      lineNumber,
      failureMatch.index + 1,
      "Assert.ThrowsException",
      "failure",
      line.slice(failureMatch.index).trim(),
    );
    return;
  }
  const behaviorMatch = MSTEST_BEHAVIOR.exec(line);
  if (behaviorMatch && behaviorMatch.index !== undefined) {
    pushObservation(
      observations,
      input,
      framework,
      lineNumber,
      behaviorMatch.index + 1,
      behaviorMatch[0].split("(")[0] ?? "Assert",
      "behavior",
      line.slice(behaviorMatch.index).trim(),
    );
  }
}

// [IMPL-TIED_ADVERSARIAL_INQUIRY] [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY]
// How: extract the approved C# test-framework assertion subset and emit unresolved diagnostics for unsupported adapters.
export function parseCsharpTestEvidence(input: CsharpEvidenceAdapterInput): CsharpEvidenceAdapterResult {
  const diagnostics: CsharpEvidenceDiagnostic[] = [];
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
  let resolvedFramework: CsharpFramework | undefined;

  const lines = input.source.split(/\r?\n/u);
  lines.forEach((line, index) => {
    const lineNumber = index + 1;
    const hasAssert = /\bAssert\b/u.test(line);
    const hasCollectionAssert = /\b(CollectionAssert|StringAssert)\./u.test(line);
    if (!hasAssert && !hasCollectionAssert) return;
    if (hasCollectionAssert && frameworkState !== "unknown" && frameworkState !== "ambiguous") {
      if (frameworkState === "mstest") {
        const idx = line.search(/\b(CollectionAssert|StringAssert)/u);
        diagnostics.push({
          code: "unsupported_adapter",
          message: "Unsupported MSTest collection/string assert.",
          source: sourceLocation(input.testCaseId, lineNumber, idx + 1),
        });
      }
      return;
    }
    if (!hasAssert) return;
    if (frameworkState === "ambiguous") {
      const col = firstAssertIndex(line) ?? 1;
      diagnostics.push({
        code: "unsupported_adapter",
        message: "Ambiguous C# test framework usings.",
        source: sourceLocation(input.testCaseId, lineNumber, col),
      });
      return;
    }
    if (frameworkState === "unknown") {
      const col = firstAssertIndex(line) ?? 1;
      diagnostics.push({
        code: "unsupported_adapter",
        message: "Missing or unrecognized C# test framework using directive.",
        source: sourceLocation(input.testCaseId, lineNumber, col),
      });
      return;
    }
    resolvedFramework = frameworkState;
    if (frameworkState === "xunit") {
      parseXunitLine(line, lineNumber, input, frameworkState, observations, diagnostics);
    } else if (frameworkState === "nunit") {
      parseNunitLine(line, lineNumber, input, frameworkState, observations, diagnostics);
    } else {
      parseMstestLine(line, lineNumber, input, frameworkState, observations, diagnostics);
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