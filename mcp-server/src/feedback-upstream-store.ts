/**
 * [REQ-TIED_CLIENT_FEEDBACK_STORE_INGEST] [ARCH-TIED_CLIENT_FEEDBACK_STORE_INGEST] [IMPL-TIED_CLIENT_FEEDBACK_STORE_INGEST]
 * Cross-repo filesystem ingest: client capture → store inbox markdown + feedback.yaml mirror.
 */

import fs from "node:fs";
import path from "node:path";
import { getFeedbackPath, loadFeedback, type FeedbackEntry } from "./feedback.js";
import { writeCanonicalValueAtomic } from "./yaml-canonicalizer.js";
import { resolveStoreRootFromEnv } from "./linked-mcp-capability/dist-fingerprint.js";
import { projectRootFromTiedBase } from "./request-evidence-envelope/hooks.js";
import { PROJECT_DIR_NAME } from "./tied-layout.js";
import { CAPTURE_PRIVACY_TIER } from "./feedback-capture.js";

export type UpstreamDisposition =
  | "ingested"
  | "skipped_not_requested"
  | "skipped_no_store"
  | "skipped_privacy"
  | "skipped_same_repo"
  | "idempotent_replay"
  | "failed";

export interface UpstreamReceipt {
  disposition: UpstreamDisposition;
  store_feedback_id?: string;
  body_ref?: string;
  error?: string;
}

export interface IngestToStoreParams {
  upstream_to_store?: boolean;
  privacy_tier: string;
  client_tied_base_path: string;
  entry: FeedbackEntry;
  client_project?: string;
  env?: NodeJS.ProcessEnv;
}

function generateStoreId(): string {
  const t = Date.now().toString(36);
  const r = Math.random().toString(36).slice(2, 8);
  return `fb-${t}-${r}`;
}

/** [IMPL-TIED_CLIENT_FEEDBACK_STORE_INGEST] SANITIZE_CLIENT_SLUG */
export function sanitizeClientSlug(raw: string): { ok: true; slug: string } | { ok: false; error: string } {
  const trimmed = typeof raw === "string" ? raw.trim() : "";
  if (!trimmed) {
    return { ok: false, error: "client_slug is required" };
  }
  if (trimmed.includes("..") || trimmed.includes("/") || trimmed.includes("\\")) {
    return { ok: false, error: "client_slug contains invalid path segments" };
  }
  return { ok: true, slug: trimmed };
}

function resolveExplicitStoreRoot(env: NodeJS.ProcessEnv): string | null {
  const fromEnv = env.TIED_STORE_ROOT?.trim();
  return fromEnv ? fromEnv : null;
}

/** [IMPL-TIED_CLIENT_FEEDBACK_STORE_INGEST] RESOLVE_STORE_FEEDBACK_TARGET */
export function resolveStoreTiedProjectPath(
  clientTiedBasePath: string,
  env: NodeJS.ProcessEnv = process.env,
): { ok: true; storeTiedPath: string } | { ok: false; disposition: UpstreamDisposition } {
  const storeRoot = resolveExplicitStoreRoot(env) ?? resolveStoreRootFromEnv(env);
  if (!storeRoot) {
    return { ok: false, disposition: "skipped_no_store" };
  }
  const clientRoot = path.resolve(projectRootFromTiedBase(clientTiedBasePath));
  const resolvedStoreRoot = path.resolve(storeRoot);
  if (clientRoot === resolvedStoreRoot) {
    return { ok: false, disposition: "skipped_same_repo" };
  }
  const storeTiedPath = path.join(resolvedStoreRoot, PROJECT_DIR_NAME);
  return { ok: true, storeTiedPath };
}

function deriveClientSlug(clientTiedBasePath: string, clientProject?: string): string {
  if (clientProject && clientProject.trim()) {
    return clientProject.trim();
  }
  const root = projectRootFromTiedBase(clientTiedBasePath);
  return path.basename(root);
}

export function findStoreEntryByIdempotencyKey(
  idempotencyKey: string,
  storeTiedPath: string,
): FeedbackEntry | undefined {
  const key = idempotencyKey.trim();
  if (!key) return undefined;
  return loadFeedback(storeTiedPath).entries.find((e) => e.idempotency_key === key);
}

function buildInboxMarkdown(entry: FeedbackEntry, clientReceiptId: string): string {
  const created = entry.created_at;
  const occurred = entry.occurred_at ?? entry.created_at;
  const lines = [
    `# ${entry.title}`,
    "",
    "| Field | Value |",
    "| --- | --- |",
    `| **client receipt** | \`${clientReceiptId}\` |`,
    `| **type** | \`${entry.type}\` |`,
    `| **created_at** | ${created} |`,
    `| **occurred_at** | ${occurred} |`,
    "",
    "## Witness description",
    "",
    entry.description,
    "",
  ];
  return lines.join("\n");
}

/** [IMPL-TIED_CLIENT_FEEDBACK_STORE_INGEST] WRITE_CLIENT_FEEDBACK_INBOX_MARKDOWN */
export function writeClientFeedbackInboxMarkdown(
  storeTiedPath: string,
  clientSlug: string,
  storeFeedbackId: string,
  markdownBody: string,
): { ok: true; body_ref: string } | { ok: false; error: string } {
  const slugCheck = sanitizeClientSlug(clientSlug);
  if (!slugCheck.ok) return { ok: false, error: slugCheck.error };
  const rel = path.join("client-feedback", "inbox", slugCheck.slug, `${storeFeedbackId}.md`);
  const abs = path.join(storeTiedPath, rel);
  try {
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    if (fs.existsSync(abs)) {
      return { ok: false, error: `Inbox file already exists: ${rel}` };
    }
    fs.writeFileSync(abs, markdownBody, "utf8");
    return { ok: true, body_ref: rel.split(path.sep).join("/") };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return { ok: false, error: msg };
  }
}

/** [IMPL-TIED_CLIENT_FEEDBACK_STORE_INGEST] APPEND_STORE_FEEDBACK_MIRROR */
export function appendStoreFeedbackMirror(
  storeTiedPath: string,
  entry: FeedbackEntry,
  clientSlug: string,
  bodyRef: string,
  storeFeedbackId: string,
): { ok: true; store_feedback_id: string } | { ok: false; error: string } {
  const shortDesc =
    entry.description.length > 240
      ? `${entry.description.slice(0, 237)}…`
      : entry.description;
  const data = loadFeedback(storeTiedPath);
  const storeEntry: FeedbackEntry = {
    id: storeFeedbackId,
    type: entry.type,
    title: entry.title,
    description: shortDesc,
    created_at: new Date().toISOString(),
    idempotency_key: entry.idempotency_key,
    context: {
      source_origin: "client_originated",
      source_feedback_id: entry.id,
      client_project: clientSlug,
      body_ref: bodyRef,
      ...(entry.idempotency_key ? { idempotency_key: entry.idempotency_key } : {}),
    },
  };
  data.entries.push(storeEntry);
  const filePath = getFeedbackPath(storeTiedPath);
  try {
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    const result = writeCanonicalValueAtomic(filePath, { entries: data.entries });
    if (!result.ok) return { ok: false, error: result.error ?? "yaml write failed" };
    return { ok: true, store_feedback_id: storeFeedbackId };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return { ok: false, error: msg };
  }
}

/** [IMPL-TIED_CLIENT_FEEDBACK_STORE_INGEST] MERGE_UPSTREAM_INTO_CAPTURE_RECEIPT — orchestrates store ingest after local capture. */
export function ingestFeedbackToStore(params: IngestToStoreParams): UpstreamReceipt {
  if (!params.upstream_to_store) {
    return { disposition: "skipped_not_requested" };
  }
  if (params.privacy_tier !== CAPTURE_PRIVACY_TIER) {
    return { disposition: "skipped_privacy" };
  }

  const env = params.env ?? process.env;
  const storeRoot = resolveExplicitStoreRoot(env);
  if (!storeRoot) {
    return { disposition: "skipped_no_store" };
  }

  const resolved = resolveStoreTiedProjectPath(params.client_tied_base_path, env);
  if (!resolved.ok) {
    return { disposition: resolved.disposition };
  }

  const clientSlugRaw = deriveClientSlug(params.client_tied_base_path, params.client_project);
  const slugCheck = sanitizeClientSlug(clientSlugRaw);
  if (!slugCheck.ok) {
    return { disposition: "failed", error: slugCheck.error };
  }

  if (params.entry.idempotency_key) {
    const existing = findStoreEntryByIdempotencyKey(
      params.entry.idempotency_key,
      resolved.storeTiedPath,
    );
    if (existing) {
      const bodyRef =
        typeof existing.context?.body_ref === "string" ? existing.context.body_ref : undefined;
      return {
        disposition: "idempotent_replay",
        store_feedback_id: existing.id,
        ...(bodyRef ? { body_ref: bodyRef } : {}),
      };
    }
  }

  const storeFeedbackId = generateStoreId();
  const markdown = buildInboxMarkdown(params.entry, params.entry.id);
  const inbox = writeClientFeedbackInboxMarkdown(
    resolved.storeTiedPath,
    slugCheck.slug,
    storeFeedbackId,
    markdown,
  );
  if (!inbox.ok) {
    return { disposition: "failed", error: inbox.error };
  }

  const mirror = appendStoreFeedbackMirror(
    resolved.storeTiedPath,
    params.entry,
    slugCheck.slug,
    inbox.body_ref,
    storeFeedbackId,
  );
  if (!mirror.ok) {
    return { disposition: "failed", error: mirror.error };
  }

  return {
    disposition: "ingested",
    store_feedback_id: mirror.store_feedback_id,
    body_ref: inbox.body_ref,
  };
}

export function mergeUpstreamIntoCaptureReceipt<T extends { upstream?: UpstreamReceipt }>(
  receipt: T,
  upstream: UpstreamReceipt,
): T & { upstream: UpstreamReceipt } {
  return { ...receipt, upstream };
}