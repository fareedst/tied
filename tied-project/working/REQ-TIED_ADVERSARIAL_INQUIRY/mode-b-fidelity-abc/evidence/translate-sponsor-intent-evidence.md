# translate-sponsor-intent — mode-b-fidelity-abc

**Feedback:** `fb-mx0lzfzl-0tlhdj`  
**Sponsor policy:** `a_tag_b_testonly` (AskQuestion add-feature)

Resolved intent:

- **Three new REQ tokens** (not one umbrella).
- **(A)** Tag-bound test evidence counts as direction-A coverage; value/kind mismatch is **advisory** via `tag_bound_semantic`.
- **(B)** Empty/omitted production evidence → **skip direction-B** under `test_only` profile.
- **(C)** Same-file one-hop helper trace for `AssertRejected` when method has `// S-nn`; else `helper_assertion_unbound`.

No global relaxation for untagged evidence. Client witness `clipboard-file-deployment` / `IMPL-CSHARP_PAYLOAD_PARSER`.