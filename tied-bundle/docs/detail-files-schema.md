# Detail files schema (YAML)

**Responsibility:** Define the top-level structure of individual REQ, ARCH, and IMPL token detail files. **Reader:** authors and tools writing or reading detail YAML. This page is a field reference. Validation rules are enforced by `tied_validate_consistency`; anything not listed as enforced is guidance.

Detail files live in `requirements/`, `architecture-decisions/`, and `implementation-decisions/`, with the `.yaml` extension, so that validation, merge, report, and MCP tools can process them.

**Design rules:**

- **One token per file.** The top-level key is the token (for example `REQ-TIED_SETUP`). Files are self-describing and merge with the index.
- **Aligned with the index.** Field names match the index YAML where they overlap, so index and detail can be merged or synced in either direction.
- **Structured content.** Lists, maps, and optional long-form strings support programmatic query and transform.

---

## 1. REQ detail file (`requirements/REQ-*.yaml`)

**Top-level key:** the requirement token (for example `REQ-TIED_SETUP`).

| Field | Purpose | Type |
|-------|---------|------|
| `name` | Short title | string |
| `category` | Functional, Non-Functional, or Immutable | string |
| `priority` | P0, P1, P2, or P3 | string |
| `status` | Implemented, Planned, or Template | string |
| `description` | Long-form statement of what the requirement is | string |
| `rationale` | `why` (string), `problems_solved` (list), `benefits` (list) | map |
| `satisfaction_criteria` | List of `{ criterion, metric? }` | list of maps. Canonical lint sorts by `criterion`. |
| `validation_criteria` | List of `{ method, coverage? }` | list of maps. Canonical lint sorts by `method`. |
| `traceability` | `architecture`, `implementation`, `tests`, `code_annotations` (token lists) | map of lists |
| `related_requirements` | `depends_on`, `related_to`, `supersedes` (lists) | map of lists |
| `metadata` | `created`, `last_updated`, `last_validated` (each: date, author, reason?, validator?, result?) | map |

**Optional fields:** `behavioral_contracts` (invariants or configurable lists) and `dependencies` (`depends_on`, `used_by`, `affects`). See `tied-bundle/docs/ai-principles.md`.

**Optional async acceptance:** when a REQ change is in scope for async behaviour, `satisfaction_criteria` may include criteria for the seven async classes (await sequencing, delivery, cancellation, timeout, retry or idempotency, shared DATA, termination or open wait). Each is either a measurable outcome or an explicit `N/A` with rationale. Use a stable `criterion` prefix such as `async_timeout:`. No new schema field is needed. Authoring guide: [requirements.md](requirements.md) § Async acceptance criteria. Glossary: [async-methodology.md](../vocab/async-methodology.md).

---

## 2. ARCH detail file (`architecture-decisions/ARCH-*.yaml`)

**Top-level key:** the architecture token (for example `ARCH-TIED_STRUCTURE`).

| Field | Purpose | Type |
|-------|---------|------|
| `name` | Short title | string |
| `status` | Active, Deprecated, Template, or Superseded | string |
| `cross_references` | REQ tokens this decision fulfils | list of strings |
| `decision` | Short statement of the decision | string |
| `rationale` | `why`, `problems_solved`, `benefits` | map |
| `alternatives_considered` | List of `{ name, pros, cons, rejected_reason }` | list of maps. Canonical lint sorts by `name`. |
| `implementation_approach` | `summary` (string), `details` (list); optional `key_components`, `integration_points` | map |
| `traceability` | `requirements`, `implementation`, `tests`, `code_annotations` | map of lists |
| `related_decisions` | `depends_on`, `informs`, `see_also` | map of lists |
| `token_coverage` | `code_files`, `tests` (string lists) for [PROC-TOKEN_AUDIT]. Optional. | map |
| `validation_evidence` | List of `{ date, commit?, result, notes? }` | list of maps |
| `metadata` | `created`, `last_updated`, `last_validated` | map |

---

## 3. IMPL detail file (`implementation-decisions/IMPL-*.yaml`)

**Top-level key:** the implementation token (for example `IMPL-MODULE_VALIDATION`).

| Field | Purpose | Type |
|-------|---------|------|
| `name` | Short title | string |
| `status` | Active, Deprecated, Template, or Superseded | string |
| `cross_references` | ARCH and REQ tokens | list of strings |
| `decision` | Short statement of the decision | string |
| `rationale` | `why`, `problems_solved`, `benefits` | map |
| `implementation_approach` | `summary`, `details` (list); optional `phases`, `task_structure` | map |
| `code_locations` | `files` (path, description, lines?) and `functions` (name, file, description). Both are recognized record lists. | map |
| `traceability` | `architecture`, `requirements`, `tests`, `code_annotations` | map of lists |
| `related_decisions` | `depends_on`, `supersedes`, `see_also` (optional `composed_with`) | map of lists |
| `essence_pseudocode` | Language-agnostic step-wise pseudo-code. Required when the project mandates it. Used for collision detection and token-reference validation. | string (multiline) |
| `code_examples` | Optional list of `{ language, body }` | list of maps |
| `token_coverage` | `code_files`, `tests` (checklist strings) | map of lists |
| `validation_evidence` | List of `{ date, commit?, result, notes? }`; optional `validation_output` | list, plus optional string |
| `metadata` | `created`, `last_updated`, `last_validated` | map |

**Where `essence_pseudocode` lives:** in project IMPL detail it is stored in `tied-project/implementation-decisions/IMPL-{TOKEN}-pseudocode.md`. MCP load merges that file in as the logical field. Legacy layouts may still inline it in the YAML.

Notes on `code_locations`: canonical lint sorts map items by `description` (falling back to `path` or `name`) and accepts string shorthand items in tier 0.

---

## Index relationship

- Each index record (in `requirements.yaml`, `architecture-decisions.yaml`, `implementation-decisions.yaml`) includes `detail_file`, pointing to its detail YAML (for example `requirements/REQ-TIED_SETUP.yaml`).
- Index and detail share field names where content overlaps. Tools can deep-merge on token ID, or the two can be kept in sync by process.

---

## Set and ordered list keys (generation)

When writing TIED YAML (detail files, CITDP, working artifacts):

- **Sets (sort before write).** Token lists and other unordered collections (`cross_references`, `depends_on`, `related_to`, `code_annotations`, and similar) should be written in case-insensitive lexical order. The `tied-yaml-canonical-v1` profile sorts all-string lists automatically, but generators should not rely on that.
- **Ordered lists (keep document order).** Workflow sequences must use a recognized ordered-list key. Families include `order`, `steps`, `_order`, `_seq`, and `_sequence`, with prefix, suffix, or infix forms. See `yaml_format.ordered_list_key_pattern` in `tied_yaml_format`, or MCP `formatYamlMetadata`.
- **Suffix precision.** Only keys ending in `_sequence` preserve order, not `_sequence_id` or other suffixes. For new workflow lists, prefer `_seq_*` or `*_seq`.

### CITDP ordered command batteries ([REQ-CITDP_ORDERED_LIST_KEYS])

Close-out verification command lists are ordered sequences, not sets. In CITDP YAML (`tied-project/citdp/CITDP-*.yaml`, working copies, and `citdp-record-template.yaml`):

| Section | Use | Do not use |
|---------|-----|------------|
| `evidence` | `command_seq` | `commands` |
| `adoption_evidence` | `command_seq` | `commands` |
| `test_strategy` | `command_seq`, `verification_command_seq`, `integration_command_seq`, `regression_command_seq` | `commands`, `verification_commands`, and similar |

`citdp_record_write` rejects deprecated keys with `deprecated_citdp_key:*` diagnostics.

**Deprecated or historical:** the legacy inline `essence_pseudocode` layout (see section 3) is still read but should not be written.

Gate and receipt JSON under `tied-project/working/` should use the same canonical tree as YAML (`safeStringifyJson` and `canonicalizeForStorage` in `mcp-server/src/storage-dump.ts`).

---

## Tools that read these files

- **Validation:** parse detail YAML, check that the token matches the filename, and check that cross-referenced tokens exist. Use MCP `tied_validate_consistency`. It covers indexes, detail files, REQ → ARCH → IMPL traceability, and token references in IMPL `essence_pseudocode`.
- **Merge and report:** combine index and detail (for example by deep merge) for full-document generation or export.
- **Scripts and MCP:** use `yq` or any YAML library to query criteria, traceability, `code_locations`, and `validation_evidence`. For IMPL, read `essence_pseudocode` through MCP (`yaml_detail_read` merges the `IMPL-*-pseudocode.md` sidecar), or read that `.md` file directly. Do not assume the raw detail YAML still embeds a block scalar.
