import { readFile } from "node:fs/promises";
import path from "node:path";
import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import { imageSize } from "image-size";
import { cacheLife } from "next/cache";
import type { StaticImageData } from "next/image";
import keystaticConfig from "../../keystatic.config";
import { PREVIEW_REF, fetchRepoFile, repoPath, type Preview } from "./preview";

const reader = createReader(process.cwd(), keystaticConfig);
const publicDir = path.join(process.cwd(), "public");

export type WorkImage = StaticImageData;

export type WorkSummary = {
  slug: string;
  name: string;
  role: string;
  year: number | null;
  order: number;
  tags: string[];
  summary: string;
  cover: WorkImage | null;
  coverAlt: string;
  shareImage: WorkImage | null;
};

/** Real width and height of a picture from `public/`. Returns null when the file is missing. */
export async function readImage(src: string | null | undefined): Promise<WorkImage | null> {
  if (!src || !src.startsWith("/images/work/") || src.includes("..")) return null;
  try {
    const file = await readFile(path.join(publicDir, src));
    const { width, height } = imageSize(file);
    return { src, width, height };
  } catch {
    return null;
  }
}

/** Published cases only (drafts are left out), sorted by the Order field. */
export async function getPublishedWork(): Promise<WorkSummary[]> {
  "use cache";
  // Files are read at build time. While you edit, a change shows up within a minute.
  cacheLife("minutes");
  const entries = await reader.collections.work.all();
  const published = entries.filter((e) => !e.entry.draft).sort((a, b) => a.entry.order - b.entry.order);
  return Promise.all(
    published.map(async ({ slug, entry }) => ({
      slug,
      name: entry.name,
      role: entry.role,
      year: entry.year,
      order: entry.order,
      tags: [...entry.tags],
      summary: entry.summary,
      cover: await readImage(entry.cover),
      coverAlt: entry.coverAlt,
      shareImage: await readImage(entry.shareImage),
    })),
  );
}

/** One published case. Returns null for a missing case and for a draft. */
export async function getPublishedSummary(slug: string): Promise<WorkSummary | null> {
  return (await getPublishedWork()).find((w) => w.slug === slug) ?? null;
}

/** Text of a case as a Markdoc tree. Only for a published case: a draft gives null. */
export async function readCaseText(slug: string) {
  const entry = await reader.collections.work.read(slug);
  if (!entry || entry.draft) return null;
  const { node } = await entry.content();
  return node;
}

/** Props of a project card for one case. `position` starts at 0. */
export function toCard(work: WorkSummary, position: number) {
  return {
    index: String(position + 1).padStart(2, "0"),
    title: work.name,
    role: work.role,
    year: work.year,
    tags: work.tags,
    description: work.summary,
    href: `/work/${work.slug}`,
    cover: work.cover ?? undefined,
    coverAlt: work.coverAlt,
  };
}

/** A case for the preview: the newest saved version, a draft too. */
export type PreviewCase = {
  summary: WorkSummary;
  draft: boolean;
  /** Text of the case as a Markdoc tree. */
  node: Awaited<ReturnType<typeof readCaseText>>;
};

function previewReader(preview: Preview) {
  return preview.kind === "github"
    ? createGitHubReader(keystaticConfig, { repo: repoPath, ref: PREVIEW_REF, token: preview.token }).collections.work
    : reader.collections.work;
}

/**
 * The newest saved version of one case, drafts included. Read straight from GitHub (or the local files),
 * not from the site's cache, so a change shows up before the site is rebuilt. Only for preview mode.
 */
export async function getPreviewCase(slug: string, preview: Preview): Promise<PreviewCase | null> {
  const entry = await previewReader(preview).read(slug);
  if (!entry) return null;
  const { node } = await entry.content();
  return {
    draft: entry.draft,
    node,
    summary: {
      slug,
      name: entry.name,
      role: entry.role,
      year: entry.year,
      order: entry.order,
      tags: [...entry.tags],
      summary: entry.summary,
      cover: null,
      coverAlt: entry.coverAlt,
      shareImage: null,
    },
  };
}

/**
 * Size and address of a picture in preview. A picture that is already on the site is used as it is.
 * A new one (only in GitHub so far) comes through `/api/preview/image`.
 */
export async function readPreviewImage(src: string, preview: Preview): Promise<WorkImage | null> {
  const onSite = await readImage(src);
  if (onSite || preview.kind !== "github") return onSite;
  if (!src.startsWith("/images/work/") || src.includes("..")) return null;
  const file = await fetchRepoFile(preview.token, `public${src}`);
  if (!file) return null;
  try {
    const { width, height } = imageSize(new Uint8Array(file));
    return { src: `/api/preview/image?path=${encodeURIComponent(src)}`, width, height };
  } catch {
    return null;
  }
}
