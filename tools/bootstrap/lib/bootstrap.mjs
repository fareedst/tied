/**
 * [IMPL-TIED_FILES] [ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM] [REQ-TIED_SETUP]
 * How: BOOTSTRAP_TIED orchestration — same call order as IMPL-TIED_FILES pseudo-code.
 */
import fs from "node:fs";
import path from "node:path";
import { manifestPaths, TIED_REPO_ROOT, WINDOWS_COPY_PROVEN_IN_CI } from "./constants.mjs";
import { sayOk, sayWarn, sayErr, sayXOfYClient } from "./console.mjs";
import {
  copyFileWithAttributes,
  copyTreeWithAttributes,
  warnModifiedCopyTarget,
} from "./copy-managed.mjs";
import { syncAgentsMd } from "./agent-loader-sync.mjs";
import { assertMcpPrerequisite, initializeTiedMcpConfig, initializeClaudeMcpConfig } from "./mcp-config.mjs";
import {
  copyHooks,
  installTiedYamlSkill,
  installXlateSkill,
  installPromptTypeSkills,
  installClaudeSkills,
} from "./skills.mjs";
import {
  buildSkillsBootstrapOptions,
  resolveSkillsInstallDir,
} from "./skills-reroot.mjs";
import {
  writeClientVocabHandoffs,
  refreshMethodologyVocab,
  normalizeMethodologyVocabLinks,
} from "./vocab.mjs";
import { copyDocs, copyConstitutionExample } from "./docs.mjs";
import {
  verifyFidelityMethodology,
  verifyAdversarialInquiryMethodology,
  verifyVocabularyOwnershipMethodology,
  verifyPromptTypeMethodology,
  verifyEdpcMethodology,
  verifyQmmMethodology,
  verifyMultiLanguageClientMethodology,
  verifyQaEvidenceChainMethodology,
  verifyQmmCohortExportMethodology,
  verifyFeatureOrchestrationMethodology,
  verifyInheritedDetailFiles,
  verifyMethodologyPseudocodeTokenRefs,
  tiedCliDestFor,
  tiedBasePathValueFor,
} from "./verify.mjs";
import { copyMethodologyTemplates, copySidecarTemplate } from "./sidecar-template.mjs";
import { installClaudeMdTemplate } from "./claude-md.mjs";
import { mergeClaudeAdherenceHooks } from "./claude-adherence-hooks.mjs";
import { applyMethodologyClientBoundary } from "./methodology-client-boundary.mjs";
import { runClientRefreshParityGate } from "./client-refresh-parity.mjs";
import {
  applyClientToolUseBootstrapOptions,
  profileHasToolUse,
} from "./client-tool-use-bootstrap.mjs";

function resolveTemplateFile(templatesDir, scriptDir, filename) {
  const fromTemplates = path.join(templatesDir, filename);
  if (fs.existsSync(fromTemplates)) return fromTemplates;
  return path.join(scriptDir, filename);
}

function resolveTemplateDir(templatesDir, scriptDir, subdir) {
  const fromTemplates = path.join(templatesDir, subdir);
  if (fs.existsSync(fromTemplates)) return fromTemplates;
  return path.join(scriptDir, subdir);
}

function copyDetailFiles(templateDir, destDir) {
  if (!fs.existsSync(templateDir)) return { count: 0, total: 0, sidecarCount: 0 };
  let count = 0;
  let total = 0;
  let sidecarCount = 0;
  fs.mkdirSync(destDir, { recursive: true });
  for (const name of fs.readdirSync(templateDir)) {
    const src = path.join(templateDir, name);
    if (!fs.statSync(src).isFile()) continue;
    if (name.endsWith(".yaml")) {
      total += 1;
      copyFileWithAttributes(src, path.join(destDir, name));
      count += 1;
    } else if (name.endsWith("-pseudocode.md")) {
      copyFileWithAttributes(src, path.join(destDir, name));
      sidecarCount += 1;
    }
  }
  return { count, total, sidecarCount };
}

/**
 * @param {string} projectRoot absolute client project root
 * @param {{ mergeVocab?: boolean, env?: NodeJS.ProcessEnv }} options
 */
export function bootstrapTied(projectRoot, options = {}) {
  const env = options.env ?? process.env;
  const paths = manifestPaths();
  paths.tiedRepoRoot = TIED_REPO_ROOT;
  paths.hooksSource = path.join(TIED_REPO_ROOT, ".cursor", "hooks.json");

  if (!fs.existsSync(projectRoot) || !fs.statSync(projectRoot).isDirectory()) {
    sayErr(`Target project directory does not exist: ${projectRoot}`);
    throw new Error("UNWRITABLE_DESTINATION");
  }

  assertMcpPrerequisite(TIED_REPO_ROOT);

  const cursorDir = path.join(projectRoot, ".cursor");
  const tiedDir = path.join(projectRoot, "tied");
  const methodologyDir = path.join(tiedDir, "methodology");
  const templatesDir = paths.templatesDir;
  const tiedSourceDir = paths.tiedSourceDir;

  fs.mkdirSync(tiedDir, { recursive: true });
  fs.mkdirSync(path.join(tiedDir, "implementation-decisions"), { recursive: true });
  fs.mkdirSync(path.join(tiedDir, "architecture-decisions"), { recursive: true });
  fs.mkdirSync(path.join(tiedDir, "requirements"), { recursive: true });
  fs.mkdirSync(path.join(cursorDir, "logs"), { recursive: true });

  copyHooks(projectRoot, paths.hooksSource, TIED_REPO_ROOT);

  fs.mkdirSync(cursorDir, { recursive: true });
  initializeTiedMcpConfig(projectRoot, TIED_REPO_ROOT, env);

  const skillsBootstrap = buildSkillsBootstrapOptions(env, TIED_REPO_ROOT, WINDOWS_COPY_PROVEN_IN_CI);
  const cursorSkillsDir = resolveSkillsInstallDir(projectRoot, "cursor", skillsBootstrap);
  const claudeSkillsDir = resolveSkillsInstallDir(projectRoot, "claude", skillsBootstrap);
  installTiedYamlSkill(projectRoot, paths, { skillsInstallDir: cursorSkillsDir });
  installXlateSkill(projectRoot, paths, { skillsInstallDir: cursorSkillsDir });
  installPromptTypeSkills(projectRoot, paths, { skillsInstallDir: cursorSkillsDir });
  // [IMPL-TIED_CLAUDE_HARNESS] [ARCH-TIED_CLAUDE_HARNESS] [REQ-TIED_CLAUDE_HARNESS] — dual harness install after Cursor paths.
  // [IMPL-TIED_CLAUDE_SKILLS_REROOT] [ARCH-TIED_CLAUDE_SKILLS_REROOT] [REQ-TIED_CLAUDE_SKILLS_REROOT]
  installClaudeSkills(projectRoot, paths, {
    ...skillsBootstrap,
    skillsInstallDir: claudeSkillsDir,
    windows_copy_proven_in_ci: WINDOWS_COPY_PROVEN_IN_CI,
  });
  initializeClaudeMcpConfig(projectRoot, TIED_REPO_ROOT, { env, harnessLabel: "claude" });
  // [IMPL-TIED_CLAUDE_ADHERENCE_HOOKS] [ARCH-TIED_CLAUDE_ADHERENCE_HOOKS] [REQ-TIED_CLAUDE_ADHERENCE_HOOKS]
  mergeClaudeAdherenceHooks(projectRoot, TIED_REPO_ROOT);
  installClaudeMdTemplate(projectRoot, TIED_REPO_ROOT);

  writeClientVocabHandoffs(path.join(tiedDir, "vocab"));

  // [IMPL-TIED_FILES] [REQ-TIED_SETUP] [REQ-TIED_YAML_STYLE_CONFIGURATION] — BASE_FILES: templates-first via resolveTemplateFile.
  const tiedYamlDest = path.join(projectRoot, "tied-project/config.yaml");
  const tiedYamlPreExisting = fs.existsSync(tiedYamlDest);
  const preserveAgentLoader =
    options.preserveAgentLoader === true
    || env.TIED_BOOTSTRAP_PRESERVE_AGENT_LOADER === "1"
    || String(env.TIED_BOOTSTRAP_PRESERVE_AGENT_LOADER ?? "").trim().toLowerCase() === "true";
  let baseCopied = 0;
  for (const template of paths.BASE_FILES) {
    if (template === "AGENTS.md") {
      const agentsResult = syncAgentsMd(projectRoot, TIED_REPO_ROOT, { preserveAgentLoader });
      if (agentsResult.action === "created") {
        baseCopied += 1;
      }
      continue;
    }
    const src = resolveTemplateFile(templatesDir, TIED_REPO_ROOT, template);
    const dest = path.join(projectRoot, template);
    if (!fs.existsSync(src)) {
      sayErr(`Missing base file: ${src}`);
      throw new Error("MISSING_TEMPLATE_SOURCE");
    }
    if (!fs.existsSync(dest)) {
      copyFileWithAttributes(src, dest);
      baseCopied += 1;
    }
  }
  sayXOfYClient(
    baseCopied,
    paths.BASE_FILES.length,
    `Copied ${baseCopied} of ${paths.BASE_FILES.length} base files into ${projectRoot}.`
  );

  // [REQ-TIED_CLIENT_OPERATOR_TOOLING] [REQ-TIED_SETUP] — create-if-absent methodology semver for envelope build.
  const versionDest = path.join(projectRoot, "VERSION");
  const storeVersion = path.join(TIED_REPO_ROOT, "VERSION");
  if (!fs.existsSync(versionDest) && fs.existsSync(storeVersion)) {
    copyFileWithAttributes(storeVersion, versionDest);
    sayOk(`Wrote ${versionDest} from TIED store (create-if-absent).`);
  }

  const toolUseProfile = options.toolUseProfile;
  if (toolUseProfile && profileHasToolUse(toolUseProfile)) {
    applyClientToolUseBootstrapOptions(projectRoot, toolUseProfile, {
      tiedRepoRoot: TIED_REPO_ROOT,
      tiedYamlPreExisting,
    });
  }

  warnModifiedCopyTarget(methodologyDir);
  if (fs.existsSync(methodologyDir)) {
    fs.rmSync(methodologyDir, { recursive: true, force: true });
  }
  fs.mkdirSync(path.join(methodologyDir, "requirements"), { recursive: true });
  fs.mkdirSync(path.join(methodologyDir, "architecture-decisions"), { recursive: true });
  fs.mkdirSync(path.join(methodologyDir, "implementation-decisions"), { recursive: true });
  fs.mkdirSync(path.join(methodologyDir, "vocab"), { recursive: true });

  let indexYamlCopied = 0;
  for (const f of paths.INDEX_YAML_FILES) {
    const src = resolveTemplateFile(templatesDir, TIED_REPO_ROOT, f);
    if (!fs.existsSync(src)) {
      sayErr(`Missing index file: ${src}`);
      throw new Error("MISSING_TEMPLATE_SOURCE");
    }
    copyFileWithAttributes(src, path.join(methodologyDir, f));
    indexYamlCopied += 1;
  }
  sayWarn(
    `Copied ${indexYamlCopied} of ${paths.INDEX_YAML_FILES.length} methodology index YAMLs into ${methodologyDir} (overwritten).`
  );

  refreshMethodologyVocab(paths.vocabSrc, path.join(methodologyDir, "vocab"), paths.SOURCE_ONLY_VOCAB_BASENAMES);

  let projectCreated = 0;
  for (const f of paths.INDEX_YAML_FILES) {
    const dest = path.join(tiedDir, f);
    if (!fs.existsSync(dest)) {
      fs.writeFileSync(dest, `# Project ${f} - add project-specific tokens here. Do not edit tied-bundle/.\n{}\n`, "utf8");
      sayOk(`Created project index ${dest} (empty).`);
      projectCreated += 1;
    }
  }
  sayXOfYClient(
    projectCreated,
    paths.INDEX_YAML_FILES.length,
    `Created ${projectCreated} of ${paths.INDEX_YAML_FILES.length} project index file(s) (rest already existed).`
  );

  const constitutionResult = copyConstitutionExample(
    path.join(tiedSourceDir, "constitution.example.yaml"),
    path.join(tiedDir, "constitution.example.yaml")
  );
  if (constitutionResult === "created") {
    sayOk(`Created client constitution example ${path.join(tiedDir, "constitution.example.yaml")}.`);
  }

  copyDocs(paths.DOCS_TO_COPY, tiedSourceDir, tiedDir);
  copySidecarTemplate(projectRoot, TIED_REPO_ROOT);
  copyMethodologyTemplates(projectRoot, TIED_REPO_ROOT, paths.METHODOLOGY_TEMPLATES_TO_COPY ?? []);

  const implTemplateDir = resolveTemplateDir(templatesDir, TIED_REPO_ROOT, "implementation-decisions");
  const implResult = copyDetailFiles(
    implTemplateDir,
    path.join(methodologyDir, "implementation-decisions")
  );
  if (implResult.total > 0) {
    sayWarn(
      `Copied ${implResult.count} of ${implResult.total} methodology implementation decision(s) into ${path.join(methodologyDir, "implementation-decisions")} (overwritten).`
    );
  }
  if (implResult.sidecarCount > 0) {
    sayWarn(
      `Copied ${implResult.sidecarCount} methodology implementation pseudo-code sidecar(s) into ${path.join(methodologyDir, "implementation-decisions")} (overwritten).`
    );
  }

  const archTemplateDir = resolveTemplateDir(templatesDir, TIED_REPO_ROOT, "architecture-decisions");
  const archResult = copyDetailFiles(
    archTemplateDir,
    path.join(methodologyDir, "architecture-decisions")
  );
  if (archResult.total > 0) {
    sayWarn(
      `Copied ${archResult.count} of ${archResult.total} methodology architecture decision(s) into ${path.join(methodologyDir, "architecture-decisions")} (overwritten).`
    );
  }

  const reqTemplateDir = resolveTemplateDir(templatesDir, TIED_REPO_ROOT, "requirements");
  const reqResult = copyDetailFiles(reqTemplateDir, path.join(methodologyDir, "requirements"));
  if (reqResult.total > 0) {
    sayWarn(
      `Copied ${reqResult.count} of ${reqResult.total} methodology requirement(s) into ${path.join(methodologyDir, "requirements")} (overwritten).`
    );
  }

  normalizeMethodologyVocabLinks(path.join(methodologyDir, "vocab"));

  const tiedBasePathValue = tiedBasePathValueFor(projectRoot);
  const tiedCliDest = tiedCliDestFor(projectRoot, cursorSkillsDir);

  verifyFidelityMethodology(tiedDir, tiedBasePathValue, tiedCliDest);
  verifyAdversarialInquiryMethodology(tiedDir);
  verifyVocabularyOwnershipMethodology(tiedDir);
  verifyPromptTypeMethodology(tiedDir);
  verifyEdpcMethodology(tiedDir);
  verifyQmmMethodology(tiedDir);
  verifyMultiLanguageClientMethodology(tiedDir);
  verifyQaEvidenceChainMethodology(tiedDir);
  verifyQmmCohortExportMethodology(tiedDir);
  verifyFeatureOrchestrationMethodology(projectRoot, tiedDir, tiedBasePathValue, tiedCliDest);
  verifyInheritedDetailFiles(tiedDir, paths.INHERITED_DETAIL_REQUIRED);
  verifyMethodologyPseudocodeTokenRefs(tiedDir);

  // [IMPL-TIED_CLIENT_REFRESH_PARITY] [ARCH-TIED_CLIENT_REFRESH_PARITY] [REQ-TIED_CLIENT_REFRESH_PARITY]
  const parityResult = runClientRefreshParityGate(TIED_REPO_ROOT, projectRoot, {
    skipParityGate: options.skipParityGate === true,
    strictRefresh: options.strictRefresh === true,
    parityGateReportOnly: options.parityGateReportOnly === true,
    semanticYamlCompare: options.semanticYamlCompare === true,
    reportPath: options.parityReport,
  });
  if (parityResult.exitCode === 2) {
    throw new Error("CLIENT_REFRESH_PARITY_INTERNAL");
  }
  if (parityResult.exitCode === 1) {
    throw new Error("CLIENT_REFRESH_PARITY_FAILED");
  }

  // [IMPL-TIED_METHODOLOGY_CLIENT_BOUNDARY] [ARCH-TIED_METHODOLOGY_CLIENT_BOUNDARY] [REQ-TIED_METHODOLOGY_CLIENT_BOUNDARY]
  const methodologyBoundary = applyMethodologyClientBoundary(projectRoot, {
    methodologyReadonly: options.methodologyReadonly === true,
    installMethodologyHook: options.installMethodologyHook === true,
    platform: process.platform,
  });

  return { projectRoot, tiedDir, tiedBasePathValue, methodologyBoundary };
}

/**
 * [IMPL-TIED_FILES] [ARCH-TIED_BOOTSTRAP_CROSS_PLATFORM] [REQ-TIED_SETUP]
 * How: RUN_BOOTSTRAP_ENTRYPOINT — platform entry resolves to shared Node engine.
 */
export function runBootstrapEntrypoint(platform, projectRoot, options = {}) {
  if (platform === "node" || platform === "bash") {
    return bootstrapTied(projectRoot, options);
  }
  throw new Error(`Unsupported bootstrap platform: ${platform}`);
}
