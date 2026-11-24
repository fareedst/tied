#!/usr/bin/env bash
#
# bootstrap_without_mcp.sh
#
# Bootstrap a project with TIED methodology and skills (no Cursor MCP config).
# Delegates to tied-install.sh, then prints next steps.
#
# Usage:
#   ./bootstrap_without_mcp.sh /path/to/project
#   ./bootstrap_without_mcp.sh            # current directory (passes "." to tied-install)

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
"${SCRIPT_DIR}/tied-install.sh" "${@:-.}"

echo ""
echo "--- Next steps ---"
echo "You have tied-project/ and tied-bundle/, and .cursor/skills/tied-yaml with tied-cli.sh."
echo "  - Agents / automation (Node required): .claude/skills/tied-yaml/scripts/tied-cli.sh"
echo "    with TIED_BASE_PATH set to this project's tied-project/ and TIED_MCP_BIN to a built mcp-server/dist/index.js."
echo "    TIED_MCP_BIN alone is not enough: you need the tied-cli.sh script from the skill bundle and Node on PATH."
echo "  - Cursor in-editor MCP: add tied-yaml to .cursor/mcp.json (see tied-bundle/docs/adding-tied-mcp-and-invoking-passes.md)."
echo "    tied-install does not overwrite an existing .cursor/mcp.json."
echo "  - Manual YAML only when you are not using tied-cli: edit project indexes and detail YAML under tied-project/"
echo "    per tied-bundle/docs/using-tied-without-mcp.md, not ad-hoc parser scripts."
echo "  - Use semantic tokens in code and tests; keep tied-project/semantic-tokens.yaml in sync."
