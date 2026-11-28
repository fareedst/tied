# Pseudo-code draft — APPEND_FINDING_LEDGER (disposition kinds)

Amend `IMPL-TIED_ADVERSARIAL_INQUIRY` sidecar on build.

```
// [IMPL-TIED_ADVERSARIAL_INQUIRY] [REQ-TIED_ADVERSARIAL_INQUIRY] [ARCH-TIED_ADVERSARIAL_INQUIRY]
// How: APPEND_FINDING_LEDGER honors all sanctioned JSONL line kinds.

PROCEDURE APPEND_FINDING_LEDGER(filePath, ledger)
  PRE: filePath is phase finding-ledger path
  PRE: ledger.findings and ledger.duplicateLinks are in-memory deltas for this run

  existing := READ_UTF8(filePath) or "" if ENOENT
  findingIds := empty Set
  linkKeys := empty Set

  FOR EACH line IN non-empty lines of existing
    parsed := JSON.parse(line)
    SWITCH parsed.kind
      CASE "finding":
        findingIds.add(parsed.finding.id)
      CASE "duplicate_link":
        linkKeys.add(parsed.link joined with NUL)
      CASE "disposition":
        CONTINUE  // audit lines; no dedup key
      DEFAULT:
        FAIL with Error message "unknown_ledger_line_kind:" + parsed.kind
    END SWITCH
  END FOR

  additions := []
  FOR EACH finding IN sorted(ledger.findings) BY id
    IF findingIds contains finding.id THEN CONTINUE
    additions.push(JSON finding line)
    findingIds.add(finding.id)
  END FOR

  FOR EACH link IN sorted(ledger.duplicateLinks)
    IF linkKeys contains link THEN CONTINUE
    additions.push(JSON duplicate_link line)
    linkKeys.add(link)
  END FOR

  IF additions non-empty THEN APPEND_UTF8(filePath, additions)

  POST: disposition lines in existing are byte-identical in file
  POST: no unknown kind was silently ignored
  EFFECTS: may append new finding and duplicate_link lines only
END PROCEDURE
```