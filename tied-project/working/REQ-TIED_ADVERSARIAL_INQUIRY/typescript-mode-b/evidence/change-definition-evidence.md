# change-definition — TypeScript/JavaScript Mode B

- **Current:** `resolveModeBManifestProfile` rejects `.test.ts`; no `javascript` orchestrator branch.
- **Desired:** Approved JS/TS test path suffixes → `languages: ["javascript"]`, `testClassifiers: ["javascript"]`; `javascript-evidence-adapter.ts` with Vitest/Jest/node:test provenance.
- **Non-goals:** AST, Mocha v1, snapshot semantics.
- **CITDP:** [CITDP-TypeScript-Mode-B.yaml](../CITDP-TypeScript-Mode-B.yaml)