# change-definition — minitest-test-location-path

**Current:** `` `${testCaseId ?? "minitest"}.rb:${line}` `` in `minitest-adapter.ts`.

**Desired:** Same contract as JS adapter — full path when `testCaseId` set; `minitest.rb` default; append `.rb` only for short ids without extension.

**Non-goals:** New REQ; orchestrator changes.