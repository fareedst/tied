# Agent-web semantic coordination (canonical)

**Scope:** Preferred terms for the read-only observation slice of [REQ-AGENT_WEB_SEMANTIC_COORDINATION](../requirements/REQ-AGENT_WEB_SEMANTIC_COORDINATION.yaml) (`REQ-ACW-*`, `ARCH-ACW-*`, `IMPL-ACW-*`). **Vocabulary only** — wire formats and algorithms stay in IMPL pseudo-code and future implementation. Controlled execution is deferred to `REQ-ACW-EXECUTION`.

**Traceability:** [REQ-AGENT_WEB_SEMANTIC_COORDINATION](../requirements/REQ-AGENT_WEB_SEMANTIC_COORDINATION.yaml) · [ARCH-ACW-SNAPSHOT_MODEL](../architecture-decisions/ARCH-ACW-SNAPSHOT_MODEL.yaml) · [ARCH-ACW-READ_ONLY_FIRST](../architecture-decisions/ARCH-ACW-READ_ONLY_FIRST.yaml) · [ARCH-ACW-STANDARD_CORE](../architecture-decisions/ARCH-ACW-STANDARD_CORE.yaml) · [IMPL-ACW-SNAPSHOT_CONTRACT](../implementation-decisions/IMPL-ACW-SNAPSHOT_CONTRACT.yaml) · [IMPL-ACW-CHANGE_FEED_CONTRACT](../implementation-decisions/IMPL-ACW-CHANGE_FEED_CONTRACT.yaml) · [IMPL-ACW-HISTORY_CONTRACT](../implementation-decisions/IMPL-ACW-HISTORY_CONTRACT.yaml)

**See also:** [`routing.md`](routing.md) (row **2l**) · [`domain-references.md`](domain-references.md) · [`feature-orchestration.md`](feature-orchestration.md) · [`pseudocode-and-citdp.md`](pseudocode-and-citdp.md) · working analysis [`../working/REQ-AGENT_WEB_SEMANTIC_COORDINATION/`](../working/REQ-AGENT_WEB_SEMANTIC_COORDINATION/)

---

## Snapshot and present truth

| Term | Meaning |
|------|---------|
| **Semantic snapshot** | Compact, versioned observation of application identity, active context, current facts, workflow state, pending work, and current errors. The entry point for an agent. |
| **Snapshot version** | Monotonic per-application revision number. Change feeds are relative to an acknowledged version. |
| **Consistency boundary** | The scope within which a snapshot is internally consistent. Cross-source partiality is disclosed, not hidden. |
| **Present truth** | What is currently known, with its authoritative source and observation time. Facts are marked confirmed, provisional, stale, missing, unknown, or inferred. |
| **Provenance** | Source, observation time, and status attached to each fact. |

---

## History, pending work, and details

| Term | Meaning |
|------|---------|
| **Recent-activity window** | Bounded set of recent events, limited by size or time. Not a complete audit log. |
| **Causal event** | Event carrying actor, affected entity, cause, prior and new state, outcome, timestamp, and related operation id. |
| **Continuation reference** | Token that retrieves older records beyond a bounded window or detail page. |
| **Pending-work register** | Lifecycle view of in-flight items: requested, accepted, processing, waiting, blocked, succeeded, failed, abandoned, unknown. |

---

## Changes, gaps, and capabilities

| Term | Meaning |
|------|---------|
| **Change feed** | Deltas since an acknowledged snapshot version, including availability changes and invalidations. |
| **Gap signal** | Explicit notice that a delta cannot be safely applied; the agent must resynchronize from a fresh snapshot. |
| **Capability index** | Description of available operations, their preconditions, and permission requirements. Describing an operation grants no permission to execute it. |
| **Observation-only** | Reading the interface never triggers a consequential business operation. |

---

## Standard core vs application extensions

| Term | Meaning |
|------|---------|
| **Standard core** | Concepts shared across applications: snapshot, fact with provenance, event, pending item, error, capability, change, detail. |
| **Application extension** | App-specific concept, namespaced, that does not redefine a standard core concept. |

---

## Alphabetical index

| Term | Section |
|------|---------|
| Application extension | Standard core vs application extensions |
| Capability index | Changes, gaps, and capabilities |
| Causal event | History, pending work, and details |
| Change feed | Changes, gaps, and capabilities |
| Consistency boundary | Snapshot and present truth |
| Continuation reference | History, pending work, and details |
| Gap signal | Changes, gaps, and capabilities |
| Observation-only | Changes, gaps, and capabilities |
| Pending-work register | History, pending work, and details |
| Present truth | Snapshot and present truth |
| Provenance | Snapshot and present truth |
| Recent-activity window | History, pending work, and details |
| Semantic snapshot | Snapshot and present truth |
| Snapshot version | Snapshot and present truth |
| Standard core | Standard core vs application extensions |