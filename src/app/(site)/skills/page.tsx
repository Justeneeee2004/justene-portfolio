import type { Metadata } from "next";
import { BrandIcon } from "@/components/ui/brand-icon";
import { Chip } from "@/components/ui/chip";
import { GlowOrb } from "@/components/ui/glow-orb";
import { PageHeader } from "@/components/ui/panel";
import { skillCategories } from "@/lib/data/skills";
import { cn, rise } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Skills",
  description: "Tools and tech stack Justene Selgas works with.",
  alternates: { canonical: "/skills" },
};

// Bento placement on xl: the main category takes a tall half, the rest fill around it.
const spans = [
  "xl:col-span-6 xl:row-span-2",
  "xl:col-span-6",
  "xl:col-span-3",
  "xl:col-span-3",
  "xl:col-span-6",
  "xl:col-span-6",
];

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        href="/skills"
        eyebrow="Stack"
        title="Skills"
        description="Claude Code is my main tool. Here is the rest of the stack."
      />

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-12 xl:gap-5">
        {skillCategories.map((c, i) => (
          <li
            key={c.title}
            className={cn(
              "group rise relative flex flex-col overflow-hidden rounded-[22px] p-6 shadow-card ring-1 transition-shadow duration-500 ease-out-expo hover:shadow-lift sm:p-7",
              c.primary ? "bg-feature text-feature-fg ring-border sm:col-span-2 xl:col-span-6" : "bg-surface ring-border",
              spans[i]
            )}
            style={rise(i + 1)}
            // The dark card has its own glow that follows the pointer.
            data-spotlight={c.primary ? undefined : true}
          >
            {c.primary && (
              <GlowOrb className="-top-24 -right-16 h-72 w-72" rest={0.25} />
            )}
            <div className="relative flex items-center gap-3">
              <span
                className={cn(
                  "inline-flex h-10 w-10 items-center justify-center rounded-xl ring-1 transition-transform duration-500 ease-out-expo group-hover:-rotate-6 group-hover:scale-110",
                  c.primary ? "bg-feature-fg/10 ring-feature-fg/15" : "bg-bg ring-border"
                )}
              >
                <BrandIcon
                  name={c.icon}
                  size={18}
                  alt=""
                  className={c.icon === "github" ? "dark:invert" : undefined}
                />
              </span>
              <h2 className="font-serif text-[1.3rem] tracking-[-0.015em]">{c.title}</h2>
              <span className={cn("eyebrow ml-auto", c.primary && "text-feature-fg/50")}>
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            {c.primary && (
              <p className="relative mt-6 max-w-[40ch] font-serif text-[clamp(1.5rem,2.2vw,2.1rem)] leading-[1.15] tracking-[-0.02em] text-balance">
                Agents, skills, MCP servers and hooks I build and use every day.
              </p>
            )}

            <ul className={cn("relative flex flex-wrap gap-2", c.primary ? "mt-auto pt-8" : "mt-5")}>
              {c.skills.map((s) => (
                <li key={s}>
                  <Chip
                    className={
                      c.primary ? "bg-feature-fg/10 px-3 py-1.5 text-[13px] leading-[1.6] text-feature-fg ring-feature-fg/15" : undefined
                    }
                  >
                    {s}
                  </Chip>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </>
  );
}
