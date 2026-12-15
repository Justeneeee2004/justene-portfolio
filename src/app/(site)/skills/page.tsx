import type { Metadata } from "next";
import { BrandIcon } from "@/components/ui/brand-icon";
import { Chip } from "@/components/ui/chip";
import { PageHeader } from "@/components/ui/panel";
import { skillCategories } from "@/lib/data/skills";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Skills",
  description: "Tools and tech stack Justene Selgas works with.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <>
      <PageHeader title="Skills" description="Claude Code is my main tool. Here is the rest of the stack." />

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((c) => (
          <li
            key={c.title}
            className={cn(
              "rounded-2xl border bg-bg-elevated p-5",
              c.primary ? "border-accent/50" : "border-border"
            )}
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-bg-muted">
                <BrandIcon name={c.icon} size={18} alt="" className={c.icon === "github" ? "dark:invert" : undefined} />
              </span>
              <h2 className="font-serif text-lg font-medium text-fg">{c.title}</h2>
              {c.primary && (
                <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-accent">Main</span>
              )}
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {c.skills.map((s) => (
                <li key={s}>
                  <Chip variant={c.primary ? "accent" : "default"}>{s}</Chip>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </>
  );
}
