// [IMPL-TIED_ADVERSARIAL_INQUIRY] [ARCH-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY]
// How: emit specification statement ids from pseudo-code S-nn tags so compareDirection can join adapter evidence.
import { extractStatementTagIds } from "./statement-tag-binding.js";
import type { FidelityStatement } from "./types.js";

const LIST_MARKER = /^(?:\d+[.)]|[-*])\s*/u;

export function parseSpecificationFromPseudocode(specification: string): FidelityStatement[] {
  const statements: FidelityStatement[] = [];
  const taggedSidecarMode = extractStatementTagIds(specification).length > 0;
  let untaggedIndex = 0;
  let order = 0;

  for (const rawLine of specification.split(/\r?\n/u)) {
    const line = rawLine.trim();
    if (!line) continue;
    const value = line.replace(LIST_MARKER, "");
    const tagIds = extractStatementTagIds(value);
    if (tagIds.length > 0) {
      for (const id of tagIds) {
        order += 1;
        statements.push({
          id,
          kind: "behavior",
          value,
          order,
        });
      }
      continue;
    }
    if (taggedSidecarMode) {
      continue;
    }
    untaggedIndex += 1;
    order += 1;
    statements.push({
      id: `statement-${untaggedIndex}`,
      kind: "behavior",
      value,
      order,
    });
  }
  return statements;
}