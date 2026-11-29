# Lint and repair for double-wrapped detail records, starting with the store's own tree

| Field | Value |
| --- | --- |
| **client receipt** | `fb-mx1dkqbl-nrzkwe` |
| **type** | `methodology_improvement` |
| **created_at** | 2026-11-29T05:04:55.617Z |
| **occurred_at** | 2026-11-29T05:04:55.617Z |

## Witness description

Observation: the store's tied-project contains double-wrapped ARCH records (e.g. architecture-decisions/ARCH-TIED_AGENT_LOADER_REFRESH.yaml). Clients carry the same shape (hl7receiver: 90 REQ/ARCH and 83 non-C# IMPL; proximus 3; hypnos 22; chartviewer 2). Suggested: validation rejects a body that repeats its token key; loadDetail fails on that shape; updateDetail refuses or normalizes it; a store-owned repair command converts legacy files. Witness: sponsor. Cause of existing files: unknown.
