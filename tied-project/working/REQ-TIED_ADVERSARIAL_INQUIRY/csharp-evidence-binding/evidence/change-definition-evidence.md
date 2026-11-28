# change-definition — csharp-evidence-binding

**Current:** Mode B adapters emit line-local `statementId`; core exact-match yields UNRESOLVED for semantic IMPL ids `S-01`..`S-nn` even when tests carry `// S-nn` tags.

**Desired:** Shared tag parser + adapter wiring; multi-tag → multiple observations; untagged path unchanged.

**Non-goals:** IMPL `evidence_binding` YAML map; Roslyn.

**Client:** `REQ-CSHARP_DEPLOY_APP` / `IMPL-CSHARP_PAYLOAD_PARSER` / `PayloadParserTests.cs`.