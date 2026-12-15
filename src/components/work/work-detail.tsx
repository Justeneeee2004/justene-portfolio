import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Chip } from "@/components/ui/chip";
import { Button } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";
import { GalleryTabs } from "@/components/work/gallery-tabs";
import type { WorkDetail as WorkDetailType } from "@/lib/data/work";

export function WorkDetail({ work }: { work: WorkDetailType }) {
  const meta = [
    work.type === "web" ? "Web app" : "Automation",
    String(work.year),
    work.nodes ? `${work.nodes} nodes` : null,
    work.status ?? null,
  ].filter(Boolean);

  return (
    <article>
      <Link
        href="/work"
        className="group mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-fg-muted hover:text-accent"
      >
        <ArrowLeft size={14} aria-hidden="true" className="transition-transform group-hover:-translate-x-0.5" />
        All work
      </Link>

      <header className="mb-6">
        <p className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">{meta.join(" · ")}</p>
        <h1 className="mt-2 font-serif text-3xl font-medium tracking-tight text-fg text-balance sm:text-4xl">
          {work.title}
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-fg-muted text-pretty">{work.shortDescription}</p>
        {(work.role || work.liveUrl) && (
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {work.role && <Chip variant="accent">{work.role}</Chip>}
            {work.liveUrl && (
              <Button size="sm" asChild>
                <a href={work.liveUrl} target="_blank" rel="noopener noreferrer">
                  Visit live site
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </Button>
            )}
          </div>
        )}
      </header>

      {/* The gallery already starts with the main screenshot, so only show it on its own when there is no gallery. */}
      {work.thumbnail && !work.imageGroups?.length && (
        <div className="relative mb-4 aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-bg-muted">
          <Image
            src={work.thumbnail}
            alt={`${work.title} main screenshot`}
            fill
            sizes="(min-width: 1024px) 960px, 100vw"
            className="object-cover object-top"
            priority
          />
        </div>
      )}

      <Panel title="Results" className="mb-4 border-l-4 border-l-accent">
        <ul className="space-y-2">
          {work.results.map((r) => (
            <li key={r} className="flex gap-2.5 text-fg">
              <CheckCircle2 size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-accent" />
              <span className="text-pretty">{r}</span>
            </li>
          ))}
        </ul>
      </Panel>

      <div className="mb-4 grid gap-4 lg:grid-cols-2">
        <Panel title="Problem">
          <p className="text-fg-muted text-pretty">{work.problem}</p>
        </Panel>
        <Panel title="Solution">
          <p className="text-fg-muted text-pretty">{work.solution}</p>
        </Panel>
      </div>

      {work.agents && work.agents.length > 0 && (
        <Panel title="Agents" className="mb-4">
          <ul className="grid gap-3 sm:grid-cols-2">
            {work.agents.map((a) => (
              <li key={a.name} className="rounded-xl bg-bg-muted p-4">
                <p className="font-medium text-fg">{a.name}</p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">{a.role}</p>
                <p className="mt-1.5 text-sm text-fg-muted">{a.description}</p>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      <div className="mb-4 grid gap-4 lg:grid-cols-2">
        <Panel title="Stack">
          <ul className="flex flex-wrap gap-1.5">
            {work.techStack.map((t) => (
              <li key={t}>
                <Chip>{t}</Chip>
              </li>
            ))}
          </ul>
        </Panel>

        {work.claudeCode && (
          <Panel title="Built with Claude Code">
            <p className="text-sm text-fg-muted text-pretty">{work.claudeCode.summary}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {[
                ...(work.claudeCode.agents ?? []),
                ...(work.claudeCode.skills ?? []),
                ...(work.claudeCode.mcps ?? []),
                ...(work.claudeCode.hooks ?? []),
              ].map((t) => (
                <li key={t}>
                  <Chip variant="accent" className="font-mono">
                    {t}
                  </Chip>
                </li>
              ))}
            </ul>
          </Panel>
        )}
      </div>

      {work.imageGroups && work.imageGroups.length > 0 ? (
        <div className="mb-4">
          <GalleryTabs groups={work.imageGroups} workTitle={work.title} />
        </div>
      ) : (
        work.images.filter((src) => src !== work.thumbnail).length > 0 && (
          <Panel title="Screens" className="mb-4">
            <ul className="grid gap-3 sm:grid-cols-2">
              {work.images.filter((src) => src !== work.thumbnail).map((src, i) => (
                <li key={src}>
                  <a
                    href={src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block aspect-[16/10] overflow-hidden rounded-lg border border-border bg-bg-muted"
                  >
                    <Image
                      src={src}
                      alt={`${work.title} screenshot ${i + 2}`}
                      fill
                      sizes="(min-width: 640px) 45vw, 100vw"
                      className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </Panel>
        )
      )}

      {work.testimonials && work.testimonials.length > 0 && (
        <Panel title="What users say">
          <ul className="grid gap-3 md:grid-cols-2">
            {work.testimonials.map((t) => (
              <li key={t.author}>
                <figure className="h-full rounded-xl bg-bg-muted p-4">
                  <blockquote className="text-fg text-pretty">&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption className="mt-3 text-sm">
                    <span className="font-medium text-fg">{t.author}</span>
                    <span className="text-fg-subtle">
                      {" "}
                      · {t.role}, {t.business}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </Panel>
      )}
    </article>
  );
}
