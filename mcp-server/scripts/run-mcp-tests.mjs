#!/usr/bin/env node
/**
 * [REQ-TIED_TWO_FOLDER_LAYOUT] [IMPL-TIED_TWO_FOLDER_LAYOUT]
 * How: Run all MCP workspace TypeScript tests via tsx (tests excluded from tsc outDir).
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { globSync } from "glob";

const mcpRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = path.resolve(mcpRoot, "..");
// Strip client path env inherited from IDE MCP; tests bind corpora via mcp.json fixtures
// ([REQ-TIED_CLI_MCP_JSON_BASE_PATH]) or cwd discovery from repo-root install config.
const testEnv = { ...process.env };
delete testEnv.TIED_CLIENT_PROJECT_PATH;
delete testEnv.TIED_CLIENT_BUNDLE_PATH;
delete testEnv.TIED_METHODOLOGY_BUNDLE_PATH;
delete testEnv.TIED_BASE_PATH;
delete testEnv.TIED_PATH_AUTHORITY;
// Ephemeral project_root fixtures omit VERSION; inherit store semver without cwd coupling.
testEnv.TIED_MCP_TEST_REPO_ROOT = repoRoot;

const tsPatterns = [
  "src/**/*.test.ts",
  "test/**/*.test.ts",
  "packages/*/src/**/*.test.ts",
];

const tsFiles = globSync(tsPatterns, { cwd: mcpRoot, absolute: true, nodir: true })
  .filter((file) => !file.includes(`${path.sep}test${path.sep}fixtures${path.sep}`))
  .sort();

if (tsFiles.length === 0) {
  console.error("DIAGNOSTIC: run-mcp-tests — no *.test.ts files matched");
  process.exit(1);
}

console.error(`DIAGNOSTIC: run-mcp-tests — tsx --test (${tsFiles.length} files)`);

function run(command, args, label) {
  const result = spawnSync(command, args, {
    cwd: mcpRoot,
    stdio: "inherit",
    env: testEnv,
  });
  if (result.status !== 0) {
    console.error(`DIAGNOSTIC: run-mcp-tests — ${label} failed (exit ${result.status ?? "signal"})`);
    process.exit(result.status ?? 1);
  }
}

const tsxBin = path.join(mcpRoot, "node_modules", ".bin", "tsx");
const tsxCmd = fs.existsSync(tsxBin) ? tsxBin : process.platform === "win32" ? "npx.cmd" : "npx";
const tsxArgs = fs.existsSync(tsxBin) ? ["--test", ...tsFiles] : ["tsx", "--test", ...tsFiles];
run(tsxCmd, tsxArgs, "tsx TypeScript suite");

const cjsFiles = globSync("test/**/*.test.cjs", { cwd: mcpRoot, absolute: true, nodir: true }).sort();
if (cjsFiles.length > 0) {
  console.error(`DIAGNOSTIC: run-mcp-tests — node --test (${cjsFiles.length} CJS files)`);
  run("node", ["--test", ...cjsFiles], "node CJS suite");
}

console.error("DIAGNOSTIC: run-mcp-tests — replay-jev-context-pruning");
const replayScript = path.join(mcpRoot, "scripts/replay-jev-context-pruning.ts");
const replayTsxArgs = fs.existsSync(tsxBin)
  ? [replayScript]
  : ["tsx", replayScript];
run(tsxCmd, replayTsxArgs, "jev context pruning replay");
