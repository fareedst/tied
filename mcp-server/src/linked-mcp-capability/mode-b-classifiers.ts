/**
 * [REQ-TIED_LINKED_CLIENT_MCP_CONSUMPTION] [IMPL-TIED_LINKED_CLIENT_MCP_CONSUMPTION]
 * Canonical Mode B test classifiers advertised to linked MCP clients.
 */

export const MODE_B_TEST_CLASSIFIERS = [
  "csharp",
  "go-test",
  "javascript",
  "minitest",
] as const;

export type ModeBTestClassifier = (typeof MODE_B_TEST_CLASSIFIERS)[number];