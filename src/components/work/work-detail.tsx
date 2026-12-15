import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Chip } from "@/components/ui/chip";
import { ButtonIcon, buttonVariants } from "@/components/ui/button";
import { Panel } from "@/components/ui/panel";
import { Magnetic } from "@/components/ui/magnetic";
import { GalleryTabs } from "@/components/work/gallery-tabs";
import { workTypeLabel, type WorkDetail as WorkDetailType } from "@/lib/data/work";
import { rise } from "@/lib/utils";

export function WorkDetail({ work }: { work: WorkDetailType }) {
  const facts = [
    { label: "Type", value: workTypeLabel[work.type] },
    { label: "Year", value: String(work.year) },
    work.nodes ? { label: "Workflow", value: `${work.nodes} nodes` } : null,
    work.status ? { label: "Status", value: work.status } : null,
    work.role ? { label: "Role", value: work.role } : null,
  ].filter((f): f is { label: string; value: string } => f !== null);

  const extraScreens = work.images.filter((src) => src !== work.thumbnail);
  const hasGallery = !!work.imageGroups?.length;
  const claudeTools = work.claudeCode
    ? [
        ...(work.claudeCode.agents ?? []),
        ...(work.claudeCode.skills ?? []),
        ...(work.claudeCode.mcps ?? []),
        ...(work.claudeCode.hooks ?? []),
      ]
    : [];

  return (
    <article>
      <Link
        href="/work"
        className="rise group mb-8 inline-flex h-9 items-center gap-2 rounded-full bg-surface pr-4 pl-3 text-[13px] font-medium text-fg-muted shadow-card ring-1 ring-border transition-colors hover:text-fg"
      >
        <ArrowLeft
          size={14}
          strokeWidth={1.75}
          aria-hidden="true"
          className="transition-transform duration-300 ease-out-expo group-hover:-translate-x-0.5"
        />
        All work
      </Link>

      <header className="rise mb-8 max-w-[62rem] lg:mb-10" style={rise(1)}>
        <p className="eyebrow">
          {workTypeLabel[work.type]} · {work.year}
        </p>
        <h1 className="mt-3 font-serif text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.03] font-normal tracking-[-0.03em] text-fg text-balance">
          {work.title}
        </h1>
        <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-fg-muted text-pretty">
          {work.shortDescription}
        </p>
        {(work.liveUrl || work.repoUrl) && (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {work.liveUrl && (
              <Magnetic>
                <a
                  href={work.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ className: "pr-1.5 pl-5" })}
                >
                  Visit live site
                  <ButtonIcon>
                    <ArrowUpRight size={15} strokeWidth={1.75} />
                  </ButtonIcon>
                </a>
              </Magnetic>
            )}
            {work.repoUrl && (
              <Magnetic>
                <a
                  href={work.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({
                    variant: work.liveUrl ? "outline" : "primary",
                    className: "pr-1.5 pl-5",
                  })}
                >
                  View source
                  <ButtonIcon>
                    <ArrowUpRight size={15} strokeWidth={1.75} />
                  </ButtonIcon>
                </a>
              </Magnetic>
            )}
          </div>
        )}
      </header>

      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-12 xl:gap-5">
        <div className="space-y-4 xl:col-span-8 xl:space-y-5">
          {/* Projects with a gallery show their screens further down; projects with no images skip straight to results. */}
          {!hasGallery && work.thumbnail && (
            <div className="rise rounded-[22px] bg-surface p-2 shadow-card ring-1 ring-border" style={rise(2)}>
              <div className="relative aspect-[16/9] overflow-hidden rounded-[16px] bg-bg-muted ring-1 ring-border">
                <Image
                  src={work.thumbnail}
                  alt={`${work.title} main screenshot`}
                  fill
                  sizes="(min-width: 1280px) 60vw, 100vw"
                  className="object-cover object-top"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
            </div>
          )}

          <Panel label="Results" index={3}>
            <ol className="divide-y divide-border">
              {work.results.map((r, i) => (
                <li key={r} className="flex gap-4 py-3.5 first:pt-0 last:pb-0">
                  <span className="pt-1 font-mono text-[11px] text-accent-ink tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-[1.15rem] leading-snug tracking-[-0.01em] text-fg text-pretty">
                    {r}
                  </span>
                </li>
              ))}
            </ol>
          </Panel>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:gap-5">
            <Panel label="Problem" index={4}>
              <p className="text-[15px] text-fg-muted text-pretty">{work.problem}</p>
            </Panel>
            <Panel label="Solution" index={5}>
              <p className="text-[15px] text-fg-muted text-pretty">{work.solution}</p>
            </Panel>
          </div>

          {work.agents && work.agents.length > 0 && (
            <Panel label="Agents" index={6}>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {work.agents.map((a) => (
                  <li key={a.name} className="rounded-2xl bg-bg p-4 ring-1 ring-border">
                    <p className="font-serif text-[1.05rem] text-fg">{a.name}</p>
                    <p className="eyebrow mt-1 text-accent-ink">{a.role}</p>
                    <p className="mt-2 text-[13.5px] text-fg-muted">{a.description}</p>
                  </li>
                ))}
              </ul>
            </Panel>
          )}

          {hasGallery ? (
            <div className="rise" style={rise(7)}>
              <GalleryTabs groups={work.imageGroups!} workTitle={work.title} />
            </div>
          ) : (
            extraScreens.length > 0 && (
              <Panel label="Screens" index={7}>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {extraScreens.map((src, i) => (
                    <li key={src}>
                      <a
                        href={src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative block aspect-[16/10] overflow-hidden rounded-[14px] bg-bg-muted ring-1 ring-border"
                      >
                        <Image
                          src={src}
                          alt={`${work.title} screenshot ${i + 2}`}
                          fill
                          sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
                          className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </Panel>
            )
          )}

          {work.testimonials && work.testimonials.length > 0 && (
            <Panel label="What users say" index={8}>
              <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {work.testimonials.map((t) => (
                  <li key={t.author}>
                    <figure className="flex h-full flex-col justify-between rounded-2xl bg-bg p-5 ring-1 ring-border">
                      <blockquote className="font-serif text-[1.05rem] leading-relaxed text-fg text-pretty">
                        &ldquo;{t.quote}&rdquo;
                      </blockquote>
                      <figcaption className="mt-4 text-[13px]">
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
        </div>

        <aside className="space-y-4 xl:sticky xl:top-10 xl:col-span-4 xl:space-y-5">
          <Panel label="Project" index={3}>
            <dl className="divide-y divide-border text-[14px]">
              {facts.map((f) => (
                <div key={f.label} className="flex items-start justify-between gap-6 py-2.5 first:pt-0 last:pb-0">
                  <dt className="shrink-0 text-fg-muted">{f.label}</dt>
                  <dd className="text-right text-fg">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Panel>

          <Panel label="Stack" index={4}>
            <ul className="flex flex-wrap gap-1.5">
              {work.techStack.map((t) => (
                <li key={t}>
                  <Chip>{t}</Chip>
                </li>
              ))}
            </ul>
          </Panel>

          {work.claudeCode && (
            <Panel label="Built with Claude Code" index={5}>
              <p className="text-[14px] text-fg-muted text-pretty">{work.claudeCode.summary}</p>
              {claudeTools.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {claudeTools.map((t) => (
                    <li key={t}>
                      <Chip variant="accent" className="font-mono text-[11px] leading-none">
                        {t}
                      </Chip>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
          )}
        </aside>
      </div>
    </article>
  );
}
