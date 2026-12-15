import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Bullet, PageHeader, Panel } from "@/components/ui/panel";
import { experience, education } from "@/lib/data/experience";
import { work } from "@/lib/data/work";
import { rise } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Experience",
  description: "Work history and education of Justene Selgas.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  const tools = Array.from(new Set(experience.flatMap((r) => r.stack))).slice(0, 8);

  return (
    <>
      <PageHeader
        href="/experience"
        eyebrow="Career"
        title="Experience"
        description="GoHighLevel and n8n automation work for SaaS teams, coaches and agencies."
      />

      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-12 xl:gap-5">
        <ol className="rise overflow-hidden rounded-[22px] bg-surface shadow-card ring-1 ring-border xl:col-span-8" style={rise(1)}>
          {experience.map((role) => (
            <li
              key={role.slug}
              className="grid grid-cols-1 gap-4 border-b border-border p-6 last:border-b-0 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-8 sm:p-8"
            >
              <div className="sm:pt-1.5">
                <p className="font-mono text-[11.5px] text-fg tabular-nums">
                  {role.start} – {role.end}
                </p>
                <p className="eyebrow mt-1.5">{role.remote ? "Remote" : role.location}</p>
              </div>
              <div className="min-w-0">
                <h2 className="font-serif text-[1.45rem] leading-snug tracking-[-0.015em] text-fg text-balance">
                  {role.title}
                </h2>
                <p className="mt-1 text-[14px]">
                  {role.website ? (
                    <a
                      href={role.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-0.5 font-medium text-fg-muted transition-colors hover:text-fg"
                    >
                      {role.company}
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className="transition-transform duration-300 ease-out-expo group-hover:-translate-y-px group-hover:translate-x-px"
                      />
                    </a>
                  ) : (
                    <span className="font-medium text-fg-muted">{role.company}</span>
                  )}
                </p>
                <p className="mt-4 max-w-[62ch] text-[15px] text-fg-muted text-pretty">{role.summary}</p>
                <ul className="mt-4 space-y-2">
                  {role.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-[14px] text-fg">
                      <Bullet />
                      {h}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 font-mono text-[11px] leading-relaxed text-fg-subtle">{role.stack.join("  ·  ")}</p>
              </div>
            </li>
          ))}
        </ol>

        <aside className="space-y-4 xl:sticky xl:top-10 xl:col-span-4 xl:space-y-5">
          <Panel label="In short" index={2}>
            <dl className="grid grid-cols-2 gap-4">
              <div>
                <dt className="text-[13px] text-fg-muted">Roles</dt>
                <dd className="mt-1 font-serif text-[2rem] leading-none font-light tracking-[-0.02em] text-fg">
                  {experience.length}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] text-fg-muted">Projects</dt>
                <dd className="mt-1 font-serif text-[2rem] leading-none font-light tracking-[-0.02em] text-fg">
                  {work.length}
                </dd>
              </div>
            </dl>
            <p className="mt-5 text-[13px] text-fg-muted">Tools used most</p>
            <p className="mt-1.5 text-[14px] leading-relaxed text-fg">{tools.join(", ")}</p>
          </Panel>

          <Panel label="Education" index={3}>
            <p className="font-serif text-[1.2rem] leading-snug tracking-[-0.01em] text-fg">{education.degree}</p>
            <p className="mt-1.5 text-[14px] text-fg-muted">{education.school}</p>
            <p className="eyebrow mt-3">Graduated {education.graduation}</p>
          </Panel>
        </aside>
      </div>
    </>
  );
}
