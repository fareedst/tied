# change-definition — kind-class

**Current:** After abc, `compareDirection` direction A compares `kind` and `value` for tag-bound observations; value mismatches emit `tag_bound_semantic` (106 rows on PayloadParserTests).

**Desired:** Kind-class match only for tag-bound direction A; see [CITDP-Mode-B-Fidelity-Tag-Kind-Class.yaml](../CITDP-Mode-B-Fidelity-Tag-Kind-Class.yaml) `change_definition.desired_behavior`.

**Non-goals:** New REQ, client edits, B/C regression, informational value drift.