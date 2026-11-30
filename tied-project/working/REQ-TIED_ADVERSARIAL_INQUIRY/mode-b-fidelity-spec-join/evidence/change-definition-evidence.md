# change-definition — pass 2 (ring P1)

| | |
| --- | --- |
| **Current** | Tagged + untagged lines in one sidecar emit both `S-nn` and `statement-{n}` rows → completeness gaps on `statement-*` after evidence covers all `S-nn`. |
| **Desired** | **Tagged sidecar mode:** if body has ≥1 `S-nn`, only tagged rows become specification statements; untagged lines skipped. **Legacy mode:** no `S-nn` → `statement-{n}` per J6. |
| **Non-goals** | Numeric `statement-N` → `S-N` remap; value relaxation; new REQ. |
| **Tokens** | Amend REQ/ARCH/IMPL-TIED_ADVERSARIAL_INQUIRY; consumer compare unchanged. |