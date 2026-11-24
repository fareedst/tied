@echo off
setlocal
if "%~1"=="" (
  call "%~dp0tied-install.cmd" .
) else (
  call "%~dp0tied-install.cmd" %*
)
if errorlevel 1 exit /b %ERRORLEVEL%
echo.
echo --- Next steps ---
echo You have tied-project\ and tied-bundle\, and .cursor\skills\tied-yaml with tied-cli.sh.
echo   - Agents / automation (Node required): .claude\skills\tied-yaml\scripts\tied-cli.sh
echo     with TIED_BASE_PATH set to this project's tied-project\ and TIED_MCP_BIN to a built mcp-server\dist\index.js.
echo     TIED_MCP_BIN alone is not enough: you need the tied-cli.sh script from the skill bundle and Node on PATH.
echo   - Cursor in-editor MCP: add tied-yaml to .cursor\mcp.json (see tied-bundle\docs\adding-tied-mcp-and-invoking-passes.md).
echo     tied-install does not overwrite an existing .cursor\mcp.json.
echo   - Manual YAML only when you are not using tied-cli: edit project indexes and detail YAML under tied-project\
echo     per tied-bundle\docs\using-tied-without-mcp.md, not ad-hoc parser scripts.
echo   - Use semantic tokens in code and tests; keep tied-project\semantic-tokens.yaml in sync.
exit /b 0
