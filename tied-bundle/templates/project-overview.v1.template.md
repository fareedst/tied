# Project overview — {{PROJECT_NAME}}

This document is the **maintainer and sponsor** view of {{PROJECT_NAME}}: product shape, evidence, and how **TIED** reads the repository.

For install and commands, use the [README](../README.md).

---

## 1. Preface

**Audience:** {{AUDIENCE}}

**What this is:** {{ONE_LINE_SUMMARY}}

**What this is not:** Not a replacement README; not a substitute for [AGENTS.md](../AGENTS.md) unless your project assigns one.

---

## 2. What this project does

{{PRODUCT_INTENT}}

---

## 3. Project map

| Unit | Role |
| --- | --- |
| {{ROW}} | {{ROLE}} |

**Fig 1 — modules and data flow**

```mermaid
%% palette: tied-bundle/docs/client-project-overview-writing.md
flowchart TB
  %% classDef lines from docs/visual-encoding-standards.md
  PlaceholderModule[module_placeholder]
```

---

## 4. Primary runtime path

**Fig 2 — main journey**

```mermaid
sequenceDiagram
  participant User
  participant App
  User->>App: primary_action
```

---

## 5. Classification or domain rules

**Fig 3 — decision flow** (or: *Not applicable — no branching domain rules in scope.*)

```mermaid
flowchart TD
  Start[start] --> End[end]
```

---

## 6. Product timeline (optional)

**Layer A** — {{LAYER_A_NARRATIVE}}

---

## 7. Engineering follow-on (optional)

**Fig 4 — structure evolution**

```mermaid
flowchart LR
  before[before] -.-> after[after]
```

**Fig 5 — test pyramid**

| Layer | Count | Where |
| --- | ---: | --- |
| Unit | 0 | {{PATH}} |
| Integration | 0 | {{PATH}} |
| **Total** | **0** | {{COMMAND}} |

```mermaid
flowchart TB
  UnitTests[unit]
  IntegTests[integration]
  Total[total]
  UnitTests --> Total
  IntegTests --> Total
```

---

## 8. TIED mirror

| Mirror layer | Meaning | In this repo |
| --- | --- | --- |
| Intent | Problem and promises | README, charters |
| Structure | Module boundaries | {{PATHS}} |
| Behavior | Commands and I/O | {{PATHS}} |
| Evidence | Runnable confidence | tests, CI |
| Meta | Tracked follow-on work | `tied-project/` |

---

## 9. What lives under `tied-project/`

**Fig 6 — TIED layout**

```mermaid
flowchart TB
  Product[product_tree]
  TiedProject[tied_project_client_yaml]
  TiedBundle[tied_bundle_read_only]
  Product --> TiedProject
  TiedProject --> TiedBundle
```

---

## 10. Verify today

```bash
{{VERIFY_COMMANDS}}
```

---

## 11. Appendix

- File map
- Glossary
- Links to plans and EDPC evidence (no secrets)