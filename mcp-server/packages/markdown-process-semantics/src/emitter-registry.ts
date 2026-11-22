/**
 * [IMPL-TIED_MARKDOWN_EMITTER_REGISTRY] [ARCH-TIED_MARKDOWN_PROCESS_LAYERS] [REQ-TIED_MARKDOWN_PROCESS_SEMANTICS]
 * In-repo emitter catalog with pinned contract versions (slice 0 inventory).
 */
import type { EmitterRegistryEntry } from "./types.js";

export const EMITTER_REGISTRY: readonly EmitterRegistryEntry[] = [
  {
    id: "checklist-load-turns",
    modulePath: "mcp-server/packages/agentstream/src/checklist-load-turns.ts",
    symbol: "formatMainStep / loadChecklistTurns",
    contract_version: "instruction-contract.v1",
    validator_mode: "emitter",
    slice: 1,
  },
  {
    id: "tddloop-load",
    modulePath: "mcp-server/packages/agentstream/src/tddloop-load.ts",
    symbol: "formatStep",
    contract_version: "instruction-contract.v1",
    validator_mode: "emitter",
    slice: 2,
  },
  {
    id: "client-assessment-render",
    modulePath: "mcp-server/src/edpc/client-assessment-render.ts",
    symbol: "renderEdpcClientAssessmentMarkdown",
    contract_version: "instruction-contract.v1",
    validator_mode: "emitter",
    slice: 3,
  },
  {
    id: "project-size-comparison-render",
    modulePath: "tools/bootstrap/lib/project-size-comparison-render.mjs",
    symbol: "renderComparisonMarkdown",
    contract_version: "instruction-contract.v1",
    validator_mode: "corpus",
    slice: 3,
  },
  {
    id: "wf-trial-summaries-publish",
    modulePath: "tools/bootstrap/lib/wf-trial-summaries-publish.mjs",
    symbol: "publish output",
    contract_version: "instruction-contract.v1",
    validator_mode: "corpus",
    slice: 3,
  },
] as const;

export function getEmitterById(id: string): EmitterRegistryEntry | undefined {
  return EMITTER_REGISTRY.find((e) => e.id === id);
}