import {
  defaultCsharpClassNameFromTestPath,
  findCsharpClassLineRange,
  lineWithinCsharpClass,
} from "./csharp-class-scope.js";
import {
  lineIsInCsharpTestMethod,
  observationIdsForStatementIds,
  orderFromStatementId,
  resolveStatementIdsForObservation,
} from "./statement-tag-binding.js";
import { extractStatementTagIds } from "./statement-tag-binding.js";
import { validateStatementTagPlacement } from "./statement-tag-validator.js";
import type { EvidenceObservation, ObservationPolarity, SourceLocation } from "./types.js";

const CSHARP_THROWS_POLARITY = /\bAssert\.Throws(?:Any|Async|Exception)?\b/u;

function csharpObservationPolarity(value: string): ObservationPolarity {
  return CSHARP_THROWS_POLARITY.test(value) ? "reject" : "neutral";
}

export type CsharpEvidenceAdapterInput = {
  source: string;
  sourceRevision: string;
  blockRevision?: string;
  testCaseId?: string;
};

export type CsharpEvidenceDiagnostic = {
  code:
    | "invalid_source"
    | "unsupported_adapter"
    | "ambiguous_assertion"
    | "helper_assertion_unbound"
    | "tag_binding_deprecated_preamble"
    | "tag_binding_anchor_mismatch";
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

function findVoidHelperBodyRange(lines: string[], helperName: string): { start: number; end: number } | undefined {
  const sig = new RegExp(
    `\\b(?:private|public|protected|internal)?\\s*(?:static\\s+)?void\\s+${helperName}\\s*\\(`,
    "u",
  );
  for (let i = 0; i < lines.length; i++) {
    if (!sig.test(lines[i] ?? "")) continue;
    let open = i;
    while (open < lines.length && !lines[open]!.includes("{")) open++;
    if (open >= lines.length) return undefined;
    let depth = 0;
    for (let j = open; j < lines.length; j++) {
      for (const ch of lines[j] ?? "") {
        if (ch === "{") depth++;
        if (ch === "}") depth--;
        if (depth === 0 && j > open) {
          return { start: open + 1, end: j - 1 };
        }
      }
    }
    return undefined;
  }
  return undefined;
}

function expandAssertRejectedHelper(
  lines: string[],
  input: CsharpEvidenceAdapterInput,
  framework: CsharpFramework,
  inheritedTags: string[],
  observations: EvidenceObservation[],
  diagnostics: CsharpEvidenceDiagnostic[],
): void {
  const body = findVoidHelperBodyRange(lines, "AssertRejected");
  if (!body || inheritedTags.length === 0) return;
  for (let lineIndex = body.start; lineIndex <= body.end; lineIndex++) {
    const line = lines[lineIndex] ?? "";
    const lineNumber = lineIndex + 1;
    if (!/\bAssert\b/u.test(line)) continue;
    const taggedLines = [...lines];
    taggedLines[lineIndex] = `${line} // ${inheritedTags[0]}`;
    if (framework === "xunit") {
      parseXunitLine(line, lineNumber, input, taggedLines, framework, observations, diagnostics);
    } else if (framework === "nunit") {
      parseNunitLine(line, lineNumber, input, taggedLines, framework, observations, diagnostics);
    } else {
      parseMstestLine(line, lineNumber, input, taggedLines, framework, observations, diagnostics);
    }
  }
}

function pushObservation(
  observations: EvidenceObservation[],
  input: CsharpEvidenceAdapterInput,
  lines: string[],
  framework: CsharpFramework,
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
    "csharp",
  );
  const observationIds = observationIdsForStatementIds(lineLocalId, statementIds, lineLocalId);
  const base = {
    direction: "test" as const,
    kind,
    value,
    polarity: csharpObservationPolarity(value),
    reliable: true,
    source: sourceLocation(input.testCaseId, line, column),
    provenance: provenanceFor(framework),
    blockRevision: input.blockRevision ?? input.sourceRevision,
  };
  const tagBound = statementIds.some((statementId) => statementId !== lineLocalId);
  statementIds.forEach((statementId, index) => {
    const specOrder = orderFromStatementId(statementId);
    observations.push({
      id: observationIds[index] ?? lineLocalId,
      ...base,
      statementId,
      order: specOrder ?? observations.length + 1,
      ...(tagBound ? { evidenceBinding: "statement_tag" as const } : {}),
    });
  });
}

function parseAssertRejectedCallLine(
  line: string,
  lineNumber: number,
  lines: string[],
  input: CsharpEvidenceAdapterInput,
  framework: CsharpFramework,
  observations: EvidenceObservation[],
  diagnostics: CsharpEvidenceDiagnostic[],
): void {
  if (!/\bAssertRejected\s*\(/u.test(line)) return;
  const match = line.match(/\bAssertRejected\b/u);
  if (!match || match.index === undefined) return;
  const lineLocalId = observationId(lineNumber, "AssertRejected");
  const statementIds = resolveStatementIdsForObservation(
    lineLocalId,
    lines,
    lineNumber - 1,
    "csharp",
  );
  const inherited = statementIds.filter((id) => extractStatementTagIds(id).length > 0 || /^S-\d{2}$/u.test(id));
  const tagBound = inherited.length > 0;
  if (!tagBound) {
    diagnostics.push({
      code: "helper_assertion_unbound",
      message: "AssertRejected call site has no inheritable // S-nn statement tag.",
      source: sourceLocation(input.testCaseId, lineNumber, match.index + 1),
    });
    return;
  }
  const observationIds = observationIdsForStatementIds(lineLocalId, statementIds, lineLocalId);
  const assertRejectedValue = line.slice(match.index).trim();
  const base = {
    direction: "test" as const,
    kind: "failure" as const,
    value: assertRejectedValue,
    polarity: csharpObservationPolarity(assertRejectedValue),
    reliable: true,
    source: sourceLocation(input.testCaseId, lineNumber, match.index + 1),
    provenance: provenanceFor(framework),
    blockRevision: input.blockRevision ?? input.sourceRevision,
  };
  statementIds.forEach((statementId, index) => {
    const specOrder = orderFromStatementId(statementId);
    observations.push({
      id: observationIds[index] ?? lineLocalId,
      ...base,
      statementId,
      order: specOrder ?? observations.length + 1,
      evidenceBinding: "statement_tag",
    });
  });
  expandAssertRejectedHelper(lines, input, framework, inherited, observations, diagnostics);
}

function firstAssertIndex(line: string): number | undefined {
  const match = line.match(/\bAssert\b/u);
  return match?.index;
}

function parseXunitLine(
  line: string,
  lineNumber: number,
  input: CsharpEvidenceAdapterInput,
  lines: string[],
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
      lines,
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
    lines,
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
  lines: string[],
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
      lines,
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
      lines,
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
      lines,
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

const CSHARP_THROWS_VAR =
  /\bvar\s+(\w+)\s*=\s*Assert\.(Throws(?:Any|Async)?)\s*</u;

function statementIdsForCsharpAssertionLine(
  lines: string[],
  lineIndex: number,
  construct: string,
): string[] {
  const lineNumber = lineIndex + 1;
  const lineLocalId = observationId(lineNumber, construct);
  return resolveStatementIdsForObservation(lineLocalId, lines, lineIndex, "csharp");
}

function tagBoundStatementIds(statementIds: string[]): string[] {
  return statementIds.filter(
    (id) => extractStatementTagIds(id).length > 0 || /^S-\d{2}$/u.test(id),
  );
}

// [IMPL-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE] [ARCH-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE] [REQ-TIED_AI_CSHARP_HELPER_ASSERTION_TRACE]
// How: suppress redundant tag-bound behavior observations chained to Assert.Throws on the same S-nn.
function collapseRejectionAssertionChain(
  lines: string[],
  observations: EvidenceObservation[],
): EvidenceObservation[] {
  const bindings: Array<{ fromLine: number; varName: string; statementIds: Set<string> }> = [];

  lines.forEach((line, lineIndex) => {
    if (!lineIsInCsharpTestMethod(lines, lineIndex)) return;
    const match = CSHARP_THROWS_VAR.exec(line);
    if (!match) return;
    const construct = match[2]!;
    const tagged = tagBoundStatementIds(
      statementIdsForCsharpAssertionLine(lines, lineIndex, construct),
    );
    if (tagged.length === 0) return;
    bindings.push({
      fromLine: lineIndex + 1,
      varName: match[1]!,
      statementIds: new Set(tagged),
    });
  });

  if (bindings.length === 0) return observations;

  return observations.filter((obs) => {
    if (obs.kind !== "behavior") return true;
    if (obs.evidenceBinding !== "statement_tag") return true;
    const obsLine = obs.source.line ?? 0;
    const statementId = obs.statementId ?? "";
    const memberRef = bindings.find(
      (binding) =>
        obsLine > binding.fromLine
        && binding.statementIds.has(statementId)
        && new RegExp(`\\b${binding.varName}\\.`, "u").test(obs.value),
    );
    return memberRef === undefined;
  });
}

function parseMstestLine(
  line: string,
  lineNumber: number,
  input: CsharpEvidenceAdapterInput,
  lines: string[],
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
      lines,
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
      lines,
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
// How: PREFLIGHT_CSHARP_ASSERTIONS — list unsupported adapter constructs with line numbers before full parse.
function tagPlacementDiagnostics(source: string, testCaseId?: string): CsharpEvidenceDiagnostic[] {
  return validateStatementTagPlacement(source, "csharp").map((item) => ({
    code: item.code,
    message: item.message,
    source: sourceLocation(testCaseId, item.line, item.column),
  }));
}

export function preflightCsharpAssertions(input: {
  source: string;
  testCaseId?: string;
}): CsharpEvidenceDiagnostic[] {
  const tagDiagnostics = tagPlacementDiagnostics(input.source, input.testCaseId);
  const parsed = parseCsharpTestEvidence({
    source: input.source,
    sourceRevision: "preflight-scan",
    testCaseId: input.testCaseId,
  });
  const unsupported = parsed.diagnostics.filter((item) => item.code === "unsupported_adapter");
  return [...tagDiagnostics, ...unsupported];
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
  for (const tagDiagnostic of tagPlacementDiagnostics(input.source, input.testCaseId)) {
    diagnostics.push(tagDiagnostic);
  }
  const className = defaultCsharpClassNameFromTestPath(input.testCaseId);
  const classRange = className ? findCsharpClassLineRange(lines, className) : undefined;
  const scopeToClass = Boolean(classRange);
  lines.forEach((line, index) => {
    const lineNumber = index + 1;
    if (scopeToClass && !lineWithinCsharpClass(lineNumber, classRange)) return;
    const inTestMethod = scopeToClass ? lineIsInCsharpTestMethod(lines, index) : true;
    const hasAssertRejected = /\bAssertRejected\s*\(/u.test(line);
    if (
      hasAssertRejected
      && inTestMethod
      && frameworkState !== "unknown"
      && frameworkState !== "ambiguous"
    ) {
      parseAssertRejectedCallLine(line, lineNumber, lines, input, frameworkState, observations, diagnostics);
      resolvedFramework = frameworkState;
    }
    const hasAssert = /\bAssert\b/u.test(line);
    const hasCollectionAssert = /\b(CollectionAssert|StringAssert)\./u.test(line);
    if (!hasAssert && !hasCollectionAssert) return;
    if (!inTestMethod) return;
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
      parseXunitLine(line, lineNumber, input, lines, frameworkState, observations, diagnostics);
    } else if (frameworkState === "nunit") {
      parseNunitLine(line, lineNumber, input, lines, frameworkState, observations, diagnostics);
    } else {
      parseMstestLine(line, lineNumber, input, lines, frameworkState, observations, diagnostics);
    }
  });

  const collapsedObservations = collapseRejectionAssertionChain(lines, observations);

  return {
    observations: collapsedObservations,
    diagnostics,
    framework: resolvedFramework,
    derivation: /\b(?:IMPL|REQ|ARCH)-[A-Z0-9_-]+\b/u.test(input.source)
      ? "IMPL"
      : "unknown",
  };
}