import {
  observationIdsForStatementIds,
  orderFromStatementId,
  resolveStatementIdsForObservation,
} from "./statement-tag-binding.js";
import type { EvidenceObservation, ObservationPolarity, SourceLocation } from "./types.js";

export type PowershellEvidenceAdapterInput = {
  source: string;
  sourceRevision: string;
  blockRevision?: string;
  testCaseId?: string;
};

export type PowershellEvidenceDiagnostic = {
  code: "invalid_source" | "unsupported_adapter" | "ambiguous_assertion";
  message: string;
  source: SourceLocation;
};

export type PowershellEvidenceAdapterResult = {
  observations: EvidenceObservation[];
  diagnostics: PowershellEvidenceDiagnostic[];
  derivation: "IMPL" | "REQ_ARCH" | "unknown";
  framework?: "pester" | "harness";
};

type PowershellFramework = "pester" | "harness";

const HARNESS_TEST_REFUSAL = /^\s*Test-Refusal\s+/u;
const HARNESS_WRITE_CASE = /^\s*Write-CaseResult\s+/u;
const PESTER_SHOULD = /\bShould\s+(-\w+)/u;
const PESTER_THROW = /\bShould\s+-Throw\b/u;
const PESTER_UNSUPPORTED = [/\bShould\s+-Invoke\b/u, /\bMock\s+/u, /\bInModuleScope\b/u];

function sourceLocation(
  testCaseId: string | undefined,
  line: number,
  column: number,
): SourceLocation {
  const base = testCaseId ?? "test.ps1";
  return {
    location: `${base}:${line}`,
    line,
    column,
  };
}

function observationId(line: number, construct: string): string {
  return `powershell-${line}-${construct}`;
}

function provenanceFor(framework: PowershellFramework): string {
  return framework === "pester" ? "powershell-pester" : "powershell-harness";
}

function observationPolarity(kind: EvidenceObservation["kind"]): ObservationPolarity {
  return kind === "failure" ? "reject" : "neutral";
}

export function detectPowershellTestClassifier(testPath: string): boolean {
  return testPath.toLowerCase().endsWith(".ps1");
}

function detectFramework(source: string): PowershellFramework {
  if (
    /\bImport-Module\s+Pester\b/u.test(source) ||
    /\busing\s+module\s+Pester\b/u.test(source) ||
    /\bDescribe\s+'/u.test(source) ||
    (/\bIt\s+'/u.test(source) && PESTER_SHOULD.test(source))
  ) {
    return "pester";
  }
  return "harness";
}

/** Lines inside `function Name { ... }` blocks (brace-balanced from function keyword). */
export function linesInsideFunctionBodies(lines: string[]): boolean[] {
  const inside = new Array<boolean>(lines.length).fill(false);
  let inFunction = false;
  let depth = 0;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!;
    if (/^\s*function\s+\w+/u.test(line)) {
      inFunction = true;
      depth = 0;
    }
    if (inFunction) {
      inside[i] = true;
      for (const ch of line) {
        if (ch === "{") depth += 1;
        if (ch === "}") {
          depth -= 1;
          if (depth <= 0 && inFunction) {
            inFunction = false;
            depth = 0;
          }
        }
      }
    }
  }
  return inside;
}

function classifyWriteCaseResult(line: string): EvidenceObservation["kind"] {
  if (/\(\s*\$r\.Exit\s+-eq\s+0\s*\)/u.test(line) || /\(\s*\$r\.Exit\s+-eq\s+\$0\s*\)/u.test(line)) {
    return "behavior";
  }
  if (/\(\s*\$r\.Exit\s+-eq\s+[12]\s*\)/u.test(line)) {
    return "failure";
  }
  return "behavior";
}

function pushObservation(
  observations: EvidenceObservation[],
  input: PowershellEvidenceAdapterInput,
  lines: string[],
  framework: PowershellFramework,
  line: number,
  column: number,
  construct: string,
  kind: EvidenceObservation["kind"],
  value: string,
): void {
  const lineLocalId = observationId(line, construct);
  const statementIds = resolveStatementIdsForObservation(lineLocalId, lines, line - 1, "powershell");
  const observationIds = observationIdsForStatementIds(lineLocalId, statementIds, lineLocalId);
  const base = {
    direction: "test" as const,
    kind,
    value,
    reliable: true,
    polarity: observationPolarity(kind),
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

// [IMPL-TIED_ADVERSARIAL_INQUIRY] [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY]
// How: extract Pester Should subset and clipboard harness Test-Refusal / Write-CaseResult call sites; suppress function-body helpers.
export function parsePowershellTestEvidence(
  input: PowershellEvidenceAdapterInput,
): PowershellEvidenceAdapterResult {
  const diagnostics: PowershellEvidenceDiagnostic[] = [];
  const observations: EvidenceObservation[] = [];
  if (!input.sourceRevision.trim()) {
    diagnostics.push({
      code: "invalid_source",
      message: "sourceRevision is required.",
      source: { location: "<input>", line: 1, column: 1 },
    });
  }

  const lines = input.source.split(/\r?\n/u);
  const insideFunction = linesInsideFunctionBodies(lines);
  const framework = detectFramework(input.source);

  lines.forEach((line, index) => {
    const lineNumber = index + 1;

    for (const pattern of PESTER_UNSUPPORTED) {
      if (pattern.test(line)) {
        diagnostics.push({
          code: "unsupported_adapter",
          message: `Unsupported PowerShell test construct: ${pattern.source}.`,
          source: sourceLocation(input.testCaseId, lineNumber, 1),
        });
        return;
      }
    }

    if (insideFunction[index]) {
      if (framework === "pester" && PESTER_SHOULD.test(line)) {
        // Pester assertions inside It { } blocks are still inside function bodies in PS AST;
        // allow Should on lines within It blocks when line has Should and is not a `function` body helper.
      } else {
        return;
      }
    }

    if (HARNESS_TEST_REFUSAL.test(line)) {
      const trimmed = line.trim();
      pushObservation(
        observations,
        input,
        lines,
        "harness",
        lineNumber,
        line.search(/\S/u) + 1,
        "Test-Refusal",
        "failure",
        trimmed,
      );
      return;
    }

    if (HARNESS_WRITE_CASE.test(line)) {
      const trimmed = line.trim();
      const kind = classifyWriteCaseResult(line);
      pushObservation(
        observations,
        input,
        lines,
        "harness",
        lineNumber,
        line.search(/\S/u) + 1,
        "Write-CaseResult",
        kind,
        trimmed,
      );
      return;
    }

    if (framework === "pester" && PESTER_SHOULD.test(line)) {
      const shouldMatch = line.match(PESTER_SHOULD);
      const construct = shouldMatch?.[0] ?? "Should";
      const kind = PESTER_THROW.test(line) ? "failure" : "behavior";
      const col = (line.match(/\bShould\b/u)?.index ?? 0) + 1;
      pushObservation(
        observations,
        input,
        lines,
        "pester",
        lineNumber,
        col,
        construct.replace(/\s+/g, ""),
        kind,
        line.trim(),
      );
    }
  });

  return {
    observations,
    diagnostics,
    derivation: /\b(?:IMPL|REQ|ARCH)-[A-Z0-9_-]+\b/u.test(input.source) ? "IMPL" : "unknown",
    framework,
  };
}