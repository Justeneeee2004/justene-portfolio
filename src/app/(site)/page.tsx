import Image from "next/image";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Panel, SeeAll } from "@/components/ui/panel";
import { BookCallButton } from "@/components/contact/book-call-button";
import { WorkCard } from "@/components/work/work-card";
import { toSummary } from "@/lib/work-media";
import { profile } from "@/lib/site";
import { work } from "@/lib/data/work";
import { experience } from "@/lib/data/experience";
import { skillCategories } from "@/lib/data/skills";

/** Whole years since the earliest role start ("Feb 2024" style dates). */
function yearsOfExperience() {
  const starts = experience.map((r) => new Date(`1 ${r.start}`).getTime()).filter(Number.isFinite);
  const years = (Date.now() - Math.min(...starts)) / (365.25 * 24 * 3600 * 1000);
  return Math.max(1, Math.floor(years));
}

export default function OverviewPage() {
  const featured = work.filter((w) => w.featured);
  const automations = work.filter((w) => w.type === "automation").length;
  const webApps = work.filter((w) => w.type === "web").length;
  const current = experience[0];
  const coreStack = [
    ...skillCategories[0].skills.slice(0, 4),
    ...skillCategories[1].skills.slice(0, 3),
    ...skillCategories[2].skills.slice(0, 3),
  ];

  const stats = [
    { value: String(work.length), label: "Projects shipped" },
    { value: String(automations), label: "Automations" },
    { value: String(webApps), label: "Web apps" },
    { value: `${yearsOfExperience()}+ yrs`, label: "Experience" },
  ];

  return (
    <>
      <section className="grid items-center gap-6 rounded-2xl border border-border bg-bg-elevated p-5 sm:p-8 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="order-2 md:order-1">
          <p className="inline-flex items-center gap-2 text-sm text-fg-muted">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            {profile.status} · {profile.location}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-fg sm:text-5xl">
            Hi, I&apos;m <span className="text-accent">{profile.firstName}</span>.
          </h1>
          <p className="mt-2 text-fg-muted">
            {profile.role} · {profile.specialty}
          </p>
          <p className="mt-4 max-w-xl text-lg text-fg text-pretty">{profile.pitch}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <BookCallButton />
            <Button variant="outline" asChild>
              <a href={profile.cv} download>
                <Download size={16} aria-hidden="true" />
                Download CV
              </a>
            </Button>
          </div>
        </div>
        <div className="relative order-1 h-40 w-40 overflow-hidden rounded-2xl bg-accent-soft/40 sm:h-52 sm:w-52 md:order-2">
          <Image
            src={profile.photo}
            alt={`Portrait of ${profile.name}`}
            fill
            sizes="208px"
            className="object-cover object-top"
            priority
          />
        </div>
      </section>

      <section aria-label="At a glance" className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-bg-elevated p-4 sm:p-5">
            <p className="font-serif text-3xl font-medium tabular-nums text-fg">{s.value}</p>
            <p className="mt-1 text-sm text-fg-muted">{s.label}</p>
          </div>
        ))}
      </section>

      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-serif text-2xl font-medium text-fg">Featured work</h2>
          <SeeAll href="/work" label="All projects" />
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {featured.map((w, i) => (
            <li key={w.slug}>
              <WorkCard work={toSummary(w)} priority={i < 2} />
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        <Panel title="Latest role" href="/experience" linkLabel="Experience">
          <p className="font-medium text-fg">{current.title}</p>
          <p className="mt-1 text-sm text-fg-muted">
            {current.company} · {current.start} – {current.end}
          </p>
          <p className="mt-3 text-sm text-fg-muted text-pretty">{current.summary}</p>
        </Panel>
        <Panel title="Core stack" href="/skills" linkLabel="All skills">
          <ul className="flex flex-wrap gap-2">
            {coreStack.map((s) => (
              <li key={s}>
                <Chip>{s}</Chip>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
