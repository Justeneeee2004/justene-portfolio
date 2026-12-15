import Link from "next/link";
import { ArrowSwap } from "@/components/ui/arrow-swap";
import { GlowOrb } from "@/components/ui/glow-orb";
import { Globe } from "@/components/ui/globe";
import { Magnetic } from "@/components/ui/magnetic";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Panel, SeeAll } from "@/components/ui/panel";
import { BookCallButton } from "@/components/contact/book-call-button";
import { PortraitCover } from "@/components/shell/portrait-cover";
import { LocalTime } from "@/components/shell/local-time";
import { WorkCard } from "@/components/work/work-card";
import { toSummary } from "@/lib/work-media";
import { profile } from "@/lib/site";
import { getFeaturedWork, work } from "@/lib/data/work";
import { experience } from "@/lib/data/experience";
import { skillCategories } from "@/lib/data/skills";
import { cn, rise } from "@/lib/utils";

/** Whole years since the earliest role start ("Feb 2024" style dates). */
function yearsOfExperience() {
  const starts = experience.map((r) => new Date(`1 ${r.start}`).getTime()).filter(Number.isFinite);
  const years = (Date.now() - Math.min(...starts)) / (365.25 * 24 * 3600 * 1000);
  return Math.max(1, Math.floor(years));
}

// Bento placement for the four featured projects on xl screens: wide, narrow / narrow, wide.
const featureSpans = ["xl:col-span-7", "xl:col-span-5", "xl:col-span-5", "xl:col-span-7"];

export default function OverviewPage() {
  const featured = getFeaturedWork().slice(0, 4);
  const current = experience[0];
  const coreStack = [
    ...skillCategories[0].skills.slice(0, 4),
    ...skillCategories[1].skills.slice(0, 3),
    ...skillCategories[2].skills.slice(0, 3),
  ];
  const stats = [
    { value: String(work.length), label: "Projects shipped" },
    { value: String(work.filter((w) => w.type === "automation").length), label: "Automations" },
    { value: String(work.filter((w) => w.type === "web").length), label: "Web apps" },
    { value: `${yearsOfExperience()}+`, label: "Years of experience" },
  ];
  const facts = [
    {
      label: "Based in",
      value: (
        <>
          Davao City <span className="text-fg-subtle">·</span> <LocalTime className="tabular-nums" />
        </>
      ),
    },
    { label: "Replies", value: "Within 24 hours" },
  ];
  const totalSkills = skillCategories.reduce((n, c) => n + c.skills.length, 0);

  // Pull quote: the last sentence of a client testimonial, kept word for word.
  const proof = work.find((w) => w.slug === "octopulse");
  const testimonial = proof?.testimonials?.[proof.testimonials.length - 1];
  const pull = testimonial?.quote.match(/[^.!?]+[.!?]\s*$/)?.[0].trim();

  return (
    <div className="space-y-4 xl:space-y-5">
      {/* Portrait for small screens, where the sidebar is hidden */}
      <section
        className="rise overflow-hidden rounded-[22px] bg-surface shadow-card ring-1 ring-border lg:hidden"
        style={rise(0)}
      >
        <PortraitCover className="h-[23rem] sm:h-[28rem]" eager sizes="(min-width: 1024px) 1px, 100vw">
          <p className="eyebrow">Portfolio</p>
          <p className="mt-1 font-serif text-[2rem] leading-[1.05] tracking-[-0.02em] text-fg">{profile.name}</p>
          <p className="mt-1 text-[13px] text-fg-muted">
            <span className="block">{profile.role}</span>
            <span className="block">{profile.specialty}</span>
          </p>
        </PortraitCover>
      </section>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-12 xl:gap-5">
        <section
          className="rise relative flex min-h-[21rem] flex-col justify-between gap-10 overflow-hidden rounded-[22px] bg-surface p-6 shadow-card ring-1 ring-border sm:p-8 xl:col-span-8 xl:p-10"
          style={rise(1)}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
          />
          <div className="relative">
            <p className="eyebrow">
              <span className="text-accent-ink">01</span>
              <span className="mx-2 text-border-strong">/</span>
              Overview
            </p>
            <h1 className="mt-5 max-w-[18ch] font-serif text-[clamp(2.3rem,4.4vw,4.1rem)] leading-[1.02] font-normal tracking-[-0.03em] text-fg text-balance">
              I build AI agents and automation systems that take{" "}
              <em className="text-accent-ink">repetitive work</em> off your team.
            </h1>
            <p className="mt-5 max-w-[56ch] text-[15px] text-fg-muted text-pretty">
              {profile.role}, {profile.specialty}. I ship workflows, agents and Next.js apps to production.
            </p>
          </div>
          <div className="relative flex flex-wrap items-center gap-3">
            <BookCallButton />
            <Magnetic>
              <Button variant="outline" asChild>
                <Link href="/work">View work</Link>
              </Button>
            </Magnetic>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:col-span-4 xl:flex xl:flex-col xl:gap-5">
          <section
            className="rise flex flex-col rounded-[22px] bg-surface p-6 shadow-card ring-1 ring-border sm:p-8 xl:p-6 2xl:p-8"
            style={rise(2)}
          >
            <h2 className="eyebrow">Availability</h2>
            <p className="mt-4 flex items-center gap-3 font-serif text-[1.75rem] leading-tight tracking-[-0.02em] text-fg">
              <span
                className="pulse-dot h-2 w-2 shrink-0 rounded-full bg-emerald-500 text-emerald-500"
                aria-hidden="true"
              />
              Open to work
            </p>
            <p className="mt-2 text-[14px] text-fg-muted">Remote roles and freelance projects.</p>
            <dl className="mt-auto divide-y divide-border pt-5 text-[14px]">
              {facts.map((f) => (
                <div key={f.label} className="flex items-center justify-between gap-4 py-3">
                  <dt className="text-fg-muted">{f.label}</dt>
                  <dd className="text-right text-fg">{f.value}</dd>
                </div>
              ))}
              <div className="flex items-center justify-between gap-4 pt-3">
                <dt className="text-fg-muted">Email</dt>
                <dd className="min-w-0">
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-fg underline decoration-border-strong underline-offset-4 transition-colors [overflow-wrap:anywhere] hover:decoration-accent"
                  >
                    {profile.email}
                  </a>
                </dd>
              </div>
            </dl>
          </section>

          {proof && testimonial && pull && (
            <figure
              className="rise @container relative isolate flex flex-col overflow-hidden rounded-[22px] bg-surface p-6 shadow-card ring-1 ring-border sm:p-8 xl:flex-1 xl:p-6 2xl:p-8"
              style={rise(3)}
            >
              {/* Rises from the bottom-right corner, sized to the card so it clears the text.
                  Side by side (md to lg) the card is taller, so the globe sits higher. */}
              <Globe className="absolute right-0 bottom-0 -z-10 w-[min(85cqw,220px)] translate-x-[42%] translate-y-[38%] md:w-[min(95cqw,300px)] md:translate-y-[25%] xl:w-[min(80cqw,300px)] xl:translate-y-[38%]" />
              <div className="flex items-center justify-between gap-3">
                <p className="eyebrow">Client words</p>
                <SeeAll href={`/work/${proof.slug}`} label="See project" />
              </div>
              <blockquote className="mt-4 font-serif text-[clamp(1.45rem,1.9vw,1.75rem)] leading-[1.15] tracking-[-0.02em] text-fg text-balance">
                <span className="text-accent-ink">&ldquo;</span>
                {pull}
                <span className="text-accent-ink">&rdquo;</span>
              </blockquote>
              <figcaption className="mt-auto max-w-[11rem] pt-6 text-[13px]">
                <span className="block font-medium text-fg">{testimonial.author}</span>
                <span className="block text-fg-muted">
                  {testimonial.role}, {testimonial.business}
                </span>
              </figcaption>
            </figure>
          )}
        </div>
      </div>

      <section
        aria-label="At a glance"
        className="rise grid grid-cols-2 overflow-hidden rounded-[22px] bg-surface shadow-card ring-1 ring-border lg:grid-cols-4"
        style={rise(4)}
      >
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={cn(
              "p-5 sm:p-7",
              i % 2 === 1 && "border-l border-border",
              i >= 2 && "border-t border-border lg:border-t-0",
              i === 2 && "lg:border-l"
            )}
          >
            <p className="font-serif text-[clamp(2.2rem,3.6vw,3.25rem)] leading-none font-light tracking-[-0.03em] text-fg tabular-nums">
              {s.value}
            </p>
            <p className="mt-2 text-[13px] text-fg-muted">{s.label}</p>
          </div>
        ))}
      </section>

      <section className="pt-6 xl:pt-8">
        <div className="rise mb-5 flex items-end justify-between gap-4" style={rise(5)}>
          <div>
            <p className="eyebrow">Featured work</p>
            <h2 className="mt-2 font-serif text-[clamp(1.6rem,2.4vw,2.25rem)] leading-tight tracking-[-0.02em] text-fg">
              Selected projects
            </h2>
          </div>
          <SeeAll href="/work" label={`All ${work.length} projects`} />
        </div>
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:auto-rows-[31rem] xl:grid-cols-12 xl:gap-5">
          {featured.map((w, i) => (
            <li key={w.slug} className={cn("rise", featureSpans[i])} style={rise(6 + i)}>
              <WorkCard
                work={toSummary(w)}
                fill
                sizes="(min-width: 1280px) 50vw, (min-width: 768px) 45vw, 100vw"
              />
            </li>
          ))}
        </ul>
      </section>

      <div className="grid grid-cols-1 gap-4 pt-2 xl:grid-cols-12 xl:gap-5">
        <Panel
          label="Latest role"
          href="/experience"
          linkLabel="Experience"
          index={10}
          className="flex flex-col xl:col-span-7"
        >
          <p className="font-serif text-[1.35rem] leading-snug tracking-[-0.015em] text-fg text-balance">
            {current.title}
          </p>
          <p className="mt-3 max-w-[62ch] text-[14px] text-fg-muted text-pretty">{current.summary}</p>
          <CardFooter>
            <span className="text-fg">{current.company}</span>
            <span className="font-mono text-[12px] text-fg-subtle">
              {current.start} – {current.end}
            </span>
          </CardFooter>
        </Panel>
        <Panel
          label="Core stack"
          href="/skills"
          linkLabel="All skills"
          index={11}
          className="flex flex-col xl:col-span-5"
        >
          <ul className="flex flex-wrap gap-2">
            {coreStack.map((s) => (
              <li key={s}>
                <Chip>{s}</Chip>
              </li>
            ))}
          </ul>
          <CardFooter>
            <span className="text-fg-muted">
              {totalSkills} tools across {skillCategories.length} areas
            </span>
            <span className="font-mono text-[12px] text-fg-subtle">Claude Code daily</span>
          </CardFooter>
        </Panel>
      </div>

      <section
        className="rise relative isolate overflow-hidden rounded-[22px] bg-feature p-7 text-feature-fg ring-1 ring-border shadow-lift sm:p-10"
        style={rise(12)}
      >
        <GlowOrb className="-bottom-32 -left-20 -z-10 h-80 w-80" rest={0.3} />
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-feature-fg/55">Let&apos;s work together</p>
            <h2 className="mt-3 max-w-[22ch] font-serif text-[clamp(1.8rem,3vw,2.75rem)] leading-[1.08] tracking-[-0.025em] text-balance">
              Hiring, or have work your team repeats every day?
            </h2>
            <p className="mt-3 text-[15px] text-feature-fg/65">Book a 30-minute call. No pitch.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <BookCallButton variant="accent" />
            <Magnetic>
              <Link
                href="/contact"
                className="group inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-sm font-medium text-feature-fg/80 ring-1 ring-feature-fg/20 transition-[color,box-shadow,background-color] duration-300 hover:bg-feature-fg/5 hover:text-feature-fg hover:ring-feature-fg/40"
              >
                Send a message
                <ArrowSwap size={15} />
              </Link>
            </Magnetic>
          </div>
        </div>
      </section>
    </div>
  );
}

/** Meta row pinned to the bottom of a card, so cards in one row end on the same line. */
function CardFooter({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-auto pt-6">
      <div className="flex items-center justify-between gap-4 border-t border-border pt-4 text-[13px]">{children}</div>
    </div>
  );
}
