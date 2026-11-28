# impact-discovery — kind-class

**Code locus:** `mcp-server/src/adversarial-inquiry/core.ts` — `compareDirection` inner loop (~423-458):

- Today: `observation.kind !== statement.kind || observation.value !== statement.value` → reliability.
- Today: order mismatch always emits reliability.

**Change:** When `direction === "A"` && `evidenceBinding === statement_tag"`:

1. Kind equal → treat pair as satisfied (skip value + order checks for that obs).
2. Kind unequal → reliability (`tag_bound_semantic`).
3. Else (untagged) → existing strict branch.

**Tests:** `core.test.ts` — supersede abc **A1**; add **K1–K4** per [test-strategy.md](../test-strategy.md).

**TIED LEAP:** `REQ-TIED_AI_TAG_BOUND_STATEMENT_MATCH`, `ARCH-TIED_AI_TAG_BOUND_STATEMENT_MATCH`, `IMPL-TIED_AI_TAG_BOUND_STATEMENT_MATCH`, pseudo-code sidecar.

**Docs:** `docs/adversarial-inquiry-adoption.md` — replace “value alignment optional advisory” with “kind-class satisfaction; value text not compared for tag-bound”.