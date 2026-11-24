/**
 * [REQ-TIED_NO_MCP_BOOTSTRAP_WRAPPER_DELEGATION] [IMPL-TIED_NO_MCP_BOOTSTRAP_WRAPPER_DELEGATION]
 * How: Assert the no-MCP wrappers delegate to tied-install and never call the retired copy_files entry points.
 * Override the scripts under test with BOOTSTRAP_WRAPPER_SH / BOOTSTRAP_WRAPPER_CMD (used for the RED run against HEAD).
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const shPath = process.env.BOOTSTRAP_WRAPPER_SH ?? path.join(repoRoot, "bootstrap_without_mcp.sh");
const cmdPath = process.env.BOOTSTRAP_WRAPPER_CMD ?? path.join(repoRoot, "bootstrap_without_mcp.cmd");

describe("no-MCP bootstrap wrappers [REQ-TIED_NO_MCP_BOOTSTRAP_WRAPPER_DELEGATION]", () => {
  it("bootstrap_without_mcp.sh delegates to tied-install.sh and never calls copy_files", () => {
    const text = fs.readFileSync(shPath, "utf8");
    assert.match(text, /tied-install\.sh/, "must call tied-install.sh");
    assert.doesNotMatch(text, /copy_files/, "must not reference the retired copy_files entry point");
    assert.match(text, /"\$\{@:-\.\}"/, "no argument must pass '.' to tied-install");
  });

  it("bootstrap_without_mcp.cmd delegates to tied-install.cmd and never calls copy_files", () => {
    const text = fs.readFileSync(cmdPath, "utf8");
    assert.match(text, /tied-install\.cmd/, "must call tied-install.cmd");
    assert.doesNotMatch(text, /copy_files/, "must not reference the retired copy_files entry point");
    assert.match(text, /if "%~1"==""/, "no argument must pass '.' to tied-install");
  });

  it("bootstrap_without_mcp.sh installs into a path argument (behaviour)", () => {
    const target = fs.mkdtempSync(path.join(os.tmpdir(), "no-mcp-wrapper-"));
    const result = spawnSync("bash", [shPath, target], { encoding: "utf8" });
    assert.equal(result.status, 0, `exit ${result.status}: ${result.stderr}`);
    assert.ok(fs.existsSync(path.join(target, "tied-project")), "tied-project/ must exist");
    assert.ok(fs.existsSync(path.join(target, "tied-bundle")), "tied-bundle/ must exist");
  });
});
