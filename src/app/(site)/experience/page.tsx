import type { Metadata } from "next";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { Chip } from "@/components/ui/chip";
import { PageHeader, Panel } from "@/components/ui/panel";
import { experience, education } from "@/lib/data/experience";

export const metadata: Metadata = {
  title: "Experience",
  description: "Work history and education of Justene Selgas.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader title="Experience" description="GoHighLevel and n8n automation work for SaaS, coaches and agencies." />

      <ol className="space-y-4">
        {experience.map((role) => (
          <li key={role.slug}>
            <Panel>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                <div className="min-w-0">
                  <h2 className="font-serif text-xl font-medium leading-snug text-fg">{role.title}</h2>
                  <p className="mt-1 text-sm text-fg-muted">
                    {role.website ? (
                      <a
                        href={role.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 font-medium text-fg hover:text-accent"
                      >
                        {role.company}
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-medium text-fg">{role.company}</span>
                    )}
                    {" · "}
                    {role.remote ? "Remote" : role.location}
                  </p>
                </div>
                <p className="shrink-0 font-mono text-xs uppercase tracking-wider text-fg-subtle sm:pt-1.5">
                  {role.start} – {role.end}
                </p>
              </div>

              <p className="mt-4 text-fg-muted text-pretty">{role.summary}</p>

              <ul className="mt-3 space-y-1.5">
                {role.highlights.map((h) => (
                  <li key={h} className="flex gap-2.5 text-sm text-fg-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {role.stack.map((s) => (
                  <li key={s}>
                    <Chip>{s}</Chip>
                  </li>
                ))}
              </ul>
            </Panel>
          </li>
        ))}
      </ol>

      <Panel className="mt-4">
        <div className="flex items-start gap-4">
          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
            <GraduationCap size={20} aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-serif text-xl font-medium text-fg">{education.degree}</h2>
            <p className="mt-1 text-sm text-fg-muted">
              {education.school} · Graduated {education.graduation}
            </p>
          </div>
        </div>
      </Panel>
    </>
  );
}
