import { existsSync } from "node:fs";
import path from "node:path";
import type { WorkDetail } from "@/lib/data/work";
import type { WorkSummary } from "@/components/work/work-card";

// Server-only helpers. Some projects reference screenshots that are no longer in
// /public, so cards and detail pages only use images that exist at build time.

const cache = new Map<string, boolean>();

export function publicFileExists(src: string) {
  if (!cache.has(src)) cache.set(src, existsSync(path.join(process.cwd(), "public", src)));
  return cache.get(src)!;
}

export function toSummary(w: WorkDetail): WorkSummary {
  return {
    slug: w.slug,
    title: w.title,
    type: w.type,
    year: w.year,
    shortDescription: w.shortDescription,
    thumbnail: publicFileExists(w.thumbnail) ? w.thumbnail : null,
    tags: w.tags,
    result: w.results[0] ?? null,
  };
}

/** Copy of a project with missing images removed (empty thumbnail means none). */
export function withExistingMedia(w: WorkDetail): WorkDetail {
  return {
    ...w,
    thumbnail: publicFileExists(w.thumbnail) ? w.thumbnail : "",
    images: w.images.filter(publicFileExists),
    imageGroups: w.imageGroups
      ?.map((g) => ({ ...g, images: g.images.filter(publicFileExists) }))
      .filter((g) => g.images.length > 0),
  };
}
