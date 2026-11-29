# IMPL-TIED_AI_STRUCTURED_INQUIRY_ERRORS

<!-- [REQ-TIED_AI_STRUCTURED_INQUIRY_ERRORS] [ARCH-TIED_AI_STRUCTURED_INQUIRY_ERRORS] [IMPL-TIED_AI_STRUCTURED_INQUIRY_ERRORS] -->

```
PROCEDURE raiseInquiryError(code, message, context)
  PRE: code is non-empty snake_case
  EFFECTS: throw AdversarialInquiryError OR return MCP { ok: false, diagnostics[] }
END PROCEDURE
```