import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { WorkDetail } from "@/lib/data/work";
import { ProjectCover } from "./project-cover";
import { cn } from "@/lib/utils";

export type WorkSummary = Pick<WorkDetail, "slug" | "title" | "type" | "year" | "shortDescription" | "tags"> & {
  /** null when the project has no screenshot in /public */
  thumbnail: string | null;
  /** First result line, shown on the drawn cover when there is no screenshot. */
  result: string | null;
};

/**
 * Project card. `fill` lets the image stretch to the card's height on xl screens,
 * for bento rows with a fixed height.
 */
export function WorkCard({
  work,
  priority,
  fill,
  sizes = "(min-width: 1800px) 25vw, (min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw",
}: {
  work: WorkSummary;
  priority?: boolean;
  fill?: boolean;
  sizes?: string;
}) {
  return (
    <Link
      href={`/work/${work.slug}`}
      className="group flex h-full flex-col rounded-[22px] bg-surface p-2 shadow-card ring-1 ring-border transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-0"
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-[16px] bg-bg-muted ring-1 ring-border",
          fill ? "aspect-[16/10] xl:aspect-auto xl:min-h-0 xl:flex-1" : "aspect-[16/10]"
        )}
      >
        {work.thumbnail ? (
          <Image
            src={work.thumbnail}
            alt={`${work.title} screenshot`}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.035]"
          />
        ) : (
          <ProjectCover slug={work.slug} type={work.type} result={work.result} />
        )}
      </div>

      <div className="flex flex-col px-3 pt-4 pb-3 sm:px-4">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="eyebrow">
              {work.type === "web" ? "Web app" : "Automation"} · {work.year}
            </p>
            <h3 className="mt-1.5 font-serif text-[1.3rem] leading-[1.2] tracking-[-0.015em] text-fg text-balance">
              {work.title}
            </h3>
          </div>
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-fg-muted ring-1 ring-border transition-[background-color,color,box-shadow] duration-500 ease-out-expo group-hover:bg-ink group-hover:text-ink-fg group-hover:ring-ink"
          >
            <ArrowUpRight
              size={16}
              strokeWidth={1.75}
              className="transition-transform duration-500 ease-out-expo group-hover:rotate-45"
            />
          </span>
        </div>
        <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-fg-muted">{work.shortDescription}</p>
        <p className="mt-3 truncate font-mono text-[11px] text-fg-subtle">{work.tags.slice(0, 3).join("  ·  ")}</p>
      </div>
    </Link>
  );
}
