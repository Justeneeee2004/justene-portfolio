import Image from "next/image";
import Link from "next/link";
import { Globe, Workflow } from "lucide-react";
import { Chip } from "@/components/ui/chip";
import type { WorkDetail } from "@/lib/data/work";

export type WorkSummary = Pick<WorkDetail, "slug" | "title" | "type" | "year" | "shortDescription" | "tags"> & {
  /** null when the project has no screenshot in /public */
  thumbnail: string | null;
};

export function WorkCard({ work, priority }: { work: WorkSummary; priority?: boolean }) {
  return (
    <Link
      href={`/work/${work.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-bg-elevated transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:translate-y-0"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-bg-muted">
        {work.thumbnail ? (
          <Image
            src={work.thumbnail}
            alt={`${work.title} screenshot`}
            fill
            sizes="(min-width: 1280px) 300px, (min-width: 640px) 45vw, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            priority={priority}
          />
        ) : (
          <div className="bg-grid-dots flex h-full w-full items-center justify-center bg-accent-soft/15">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/20 bg-bg-elevated text-accent shadow-sm transition-transform duration-500 group-hover:scale-105">
              {work.type === "web" ? <Globe size={26} aria-hidden="true" /> : <Workflow size={26} aria-hidden="true" />}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
          {work.type === "web" ? "Web app" : "Automation"} · {work.year}
        </p>
        <h3 className="mt-1.5 font-serif text-lg font-medium leading-snug text-fg transition-colors group-hover:text-accent">
          {work.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-fg-muted">{work.shortDescription}</p>
        <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {work.tags.slice(0, 3).map((t) => (
            <li key={t}>
              <Chip>{t}</Chip>
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
