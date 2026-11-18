/**
 * [REQ-TIED_MCP_INDEX_READ_INTROSPECTION] [IMPL-TIED_MCP_INDEX_READ_INTROSPECTION]
 * How: Single metadata resolver for methodology read root; yaml-loader and introspection tools delegate here.
 */
import fs from "node:fs";
import path from "node:path";
import { BUNDLE_DIR_NAME, resolveTiedLayout } from "./tied-layout.js";
import { pickClientBundlePath } from "./tied-path-env.js";

export type MethodologyRootSource =
  | "env_bundle"
  | "install_json"
  | "client_bundle"
  | "templates"
  | "store_sibling"
  | "store_root_env"
  | "legacy_linked_degraded"
  | "legacy_methodology_dir"
  | null;

export type MethodologyRootMetadata = {
  root: string | null;
  source: MethodologyRootSource;
};

export type IndexReadMode = "merged" | "project_only";

function resolveEnvBundleOverride(processEnv: NodeJS.ProcessEnv): string | null {
  const env = pickClientBundlePath(processEnv);
  if (env === undefined || env.trim() === "") return null;
  const resolved = path.isAbsolute(env) ? env : path.resolve(process.cwd(), env);
  if (!fs.existsSync(resolved) || !fs.statSync(resolved).isDirectory()) return null;
  return resolved;
}

/**
 * Same sentinels as tools/bootstrap/lib/methodology-bundle.mjs resolveStoreMethodologyIndexRoot (read-only parity).
 */
function resolveStoreCorpusRootUnder(storeRoot: string): string | null {
  const root = path.resolve(storeRoot);
  const bundleRoot = path.join(root, BUNDLE_DIR_NAME);
  if (fs.existsSync(path.join(bundleRoot, "requirements.yaml"))) {
    return bundleRoot;
  }
  const templatesRoot = path.join(root, "templates");
  if (fs.existsSync(path.join(templatesRoot, "requirements.yaml"))) {
    return templatesRoot;
  }
  return null;
}

function pickStoreRootFromEnv(processEnv: NodeJS.ProcessEnv): string | null {
  for (const key of ["TIED_STORE_ROOT", "TIED_MCP_TEST_REPO_ROOT"] as const) {
    const raw = processEnv[key]?.trim();
    if (raw) return path.resolve(raw);
  }
  return null;
}

export type ResolveMethodologyRootMetadataInput = {
  basePath: string;
  processEnv?: NodeJS.ProcessEnv;
};

/**
 * [REQ-TIED_MCP_INDEX_READ_INTROSPECTION] RESOLVE_METHODOLOGY_ROOT_METADATA
 * PRE: basePath is absolute writable tied-project root
 * POST: root and source reflect first matching branch in PLAN resolver table
 */
export function resolveMethodologyRootWithMetadata(
  input: ResolveMethodologyRootMetadataInput,
): MethodologyRootMetadata {
  const processEnv = input.processEnv ?? process.env;
  const base = path.resolve(input.basePath);
  const projectRoot = path.dirname(base);
  const layout = resolveTiedLayout(projectRoot);

  const bundled = resolveEnvBundleOverride(processEnv);
  if (bundled) {
    return { root: bundled, source: "env_bundle" };
  }

  const installConfigPath = layout.installConfigPath;
  if (fs.existsSync(installConfigPath)) {
    try {
      const raw = JSON.parse(fs.readFileSync(installConfigPath, "utf8")) as {
        bundle_path?: string;
      };
      const fromInstall =
        typeof raw.bundle_path === "string" && raw.bundle_path.trim()
          ? raw.bundle_path
          : layout.bundleDir;
      if (fs.existsSync(path.join(fromInstall, "requirements.yaml"))) {
        return { root: fromInstall, source: "install_json" };
      }
    } catch {
      /* fall through */
    }
  }

  const bundleSentinel = path.join(layout.bundleDir, "requirements.yaml");
  if (fs.existsSync(bundleSentinel)) {
    const source: MethodologyRootSource = fs.existsSync(installConfigPath)
      ? "client_bundle"
      : "store_sibling";
    return { root: layout.bundleDir, source };
  }

  const templatesIndex = path.join(projectRoot, "templates", "requirements.yaml");
  if (fs.existsSync(templatesIndex)) {
    return { root: path.join(projectRoot, "templates"), source: "templates" };
  }

  const storeRoot = pickStoreRootFromEnv(processEnv);
  if (storeRoot) {
    const fromStore = resolveStoreCorpusRootUnder(storeRoot);
    if (fromStore) {
      return { root: fromStore, source: "store_root_env" };
    }
  }

  if (fs.existsSync(path.join(base, ".linked-methodology-view"))) {
    return { root: null, source: "legacy_linked_degraded" };
  }

  const methodologyDir = path.join(base, "methodology");
  if (fs.existsSync(methodologyDir) && fs.statSync(methodologyDir).isDirectory()) {
    return { root: methodologyDir, source: "legacy_methodology_dir" };
  }

  return { root: null, source: null };
}

export function deriveIndexReadMode(meta: MethodologyRootMetadata): IndexReadMode {
  return meta.root ? "merged" : "project_only";
}

export type OperatorNoteInput = {
  meta: MethodologyRootMetadata;
  processEnv: NodeJS.ProcessEnv;
  installConfigExists: boolean;
  projectRoot: string;
};

/**
 * Hints when index reads are project_only; omitted when merged.
 */
export function deriveMethodologyOperatorNote(input: OperatorNoteInput): string | undefined {
  const { meta, processEnv, installConfigExists, projectRoot } = input;
  if (meta.root) return undefined;

  if (meta.source === "legacy_linked_degraded") {
    const storeSet = Boolean(
      processEnv.TIED_STORE_ROOT?.trim() || processEnv.TIED_CLIENT_BUNDLE_PATH?.trim(),
    );
    if (storeSet) {
      return "Methodology index reads are project_only. Run ./tied-install.sh --refresh or set TIED_CLIENT_BUNDLE_PATH to a materialized tied-bundle/.";
    }
    return "Methodology index reads are project_only (linked methodology view without local bundle indexes).";
  }

  if (!installConfigExists) {
    const siblingBundle = path.join(projectRoot, BUNDLE_DIR_NAME, "requirements.yaml");
    if (!fs.existsSync(siblingBundle)) {
      return "Store layout: commit or materialize repo-root tied-bundle/ (requirements.yaml sentinel) for merged methodology reads.";
    }
    const storeRoot = pickStoreRootFromEnv(processEnv);
    if (storeRoot && !resolveStoreCorpusRootUnder(storeRoot)) {
      return "TIED_STORE_ROOT is set but no store corpus sentinel was found; merged reads need tied-bundle/ or templates/ under the store root.";
    }
  }

  return undefined;
}