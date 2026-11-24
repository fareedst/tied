# Using TIED without MCP

**Responsibility:** Set up a project and manage REQ, ARCH, and IMPL records by hand when the TIED MCP server is not available. **Reader:** operators and agents without MCP.

**Default:** TIED is built for MCP-based management. Use this page only when MCP is unavailable. See [ai-principles.md](./ai-principles.md) and [AGENTS.md](../../AGENTS.md) for the full methodology.

---

## Bootstrap

Run from the TIED store root. Both entry points call `tied-install`, which installs the same layout.

| Platform | Command | Installs into |
|----------|---------|---------------|
| macOS, Linux, Git Bash | `./bootstrap_without_mcp.sh /path/to/project` | the given directory (no argument means `.`) |
| Windows | `bootstrap_without_mcp.cmd C:\path\to\project` | the given directory (no argument means `.`) |

Equivalent direct call: `./tied-install.sh /path/to/project` (Windows: `tied-install.cmd`). Build the store first with `./build-workspace.sh`. The installer refuses to install a store into itself.

After install, the project has:

- **Methodology (read-only):** `tied-bundle/` holds index YAML, inherited detail files, and guide docs. Do not edit these. Re-run `tied-install` to refresh them.
- **Project data (yours):** `tied-project/requirements.yaml`, `tied-project/architecture-decisions.yaml`, `tied-project/implementation-decisions.yaml`, `tied-project/semantic-tokens.yaml`, and the matching detail directories. The installer never overwrites these.
- **Guide docs:** `tied-bundle/docs/` (for example `requirements.md`, `architecture-decisions.md`, `implementation-decisions.md`, `processes.md`, `semantic-tokens.md`, `detail-files-schema.md`).

## Managing REQ, ARCH, and IMPL by hand

Edit project YAML only. Never edit `tied-bundle/`.

- **Indexes:** `tied-project/requirements.yaml`, `tied-project/architecture-decisions.yaml`, `tied-project/implementation-decisions.yaml`. Each top-level key is a token (for example `REQ-TIED_SETUP`).
- **Detail files:** one token per file under `tied-project/requirements/`, `tied-project/architecture-decisions/`, or `tied-project/implementation-decisions/`. The top-level key must equal the token. Schema: [detail-files-schema.md](detail-files-schema.md).
- **Token registry:** keep `tied-project/semantic-tokens.yaml` in step with the tokens you add or rename.

## Code and tests

Use `[REQ-*]`, `[ARCH-*]`, and `[IMPL-*]` in code comments and test names. Follow requirements → architecture → implementation.

## Validation

Run the consistency check through the installed skill CLI. It needs Node 18+ and a built MCP server:

```bash
TIED_BASE_PATH=/path/to/project/tied-project \
TIED_MCP_BIN=/path/to/tied/mcp-server/dist/index.js \
/path/to/project/.cursor/skills/tied-yaml/scripts/tied-cli.sh tied_validate_consistency
```

`TIED_MCP_BIN` alone is not enough. The CLI script and Node are also required. This check is the verified path. Do not rely on a project-specific token script.
