import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ArrowSwap } from "@/components/ui/arrow-swap";
import { Magnetic } from "@/components/ui/magnetic";
import { ButtonIcon, buttonVariants } from "@/components/ui/button";
import { Bullet, PageHeader } from "@/components/ui/panel";
import { ccProof } from "@/lib/data/cc-proof";
import { rise } from "@/lib/utils";

const TOOLKIT_REPO = "https://github.com/justeneselgas114-lab/claude-code-toolkit";

export const metadata: Metadata = {
  title: "Claude Code toolkit",
  description: "The agents, skills, MCP servers and hooks Justene Selgas uses in Claude Code.",
  alternates: { canonical: "/toolkit" },
};

export default function ToolkitPage() {
  return (
    <>
      <PageHeader
        href="/toolkit"
        eyebrow="Claude Code"
        title="Toolkit"
        description="Real screenshots from my own Claude Code setup."
      >
        <Magnetic>
          <a
            href={TOOLKIT_REPO}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "outline", className: "pr-1.5 pl-5" })}
          >
            View on GitHub
            <ButtonIcon>
              <ArrowUpRight size={15} strokeWidth={1.75} />
            </ButtonIcon>
          </a>
        </Magnetic>
      </PageHeader>

      <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:gap-5 min-[1800px]:grid-cols-3">
        {ccProof.map((item, i) => (
          <li
            key={item.slug}
            className="group/card rise relative flex flex-col rounded-[22px] bg-surface p-2 shadow-card ring-1 ring-border transition-shadow duration-500 ease-out-expo hover:shadow-lift"
            style={rise(i + 1)}
            data-spotlight
          >
            <figure className="overflow-hidden rounded-[16px] bg-[#141413] ring-1 ring-border">
              <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="h-2 w-2 rounded-full bg-white/15" aria-hidden="true" />
                ))}
                <code className="ml-3 font-mono text-[11px] text-white/55">{item.command}</code>
              </div>
              <Image
                src={item.image}
                alt={`${item.title}: output of ${item.command}`}
                width={item.imageWidth}
                height={item.imageHeight}
                sizes="(min-width: 1800px) 30vw, (min-width: 1024px) 45vw, 100vw"
                className="h-auto w-full transition-transform duration-[1200ms] ease-out-expo group-hover/card:scale-[1.025]"
              />
            </figure>
            <div className="flex flex-1 flex-col px-4 pt-5 pb-4">
              <h2 className="font-serif text-[1.3rem] leading-snug tracking-[-0.015em] text-fg">{item.title}</h2>
              <p className="mt-2 text-[14px] text-fg-muted text-pretty">{item.description}</p>
              {item.highlights.length > 0 && (
                <ul className="mt-4 space-y-1.5">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-[13.5px] text-fg">
                      <Bullet />
                      {h}
                    </li>
                  ))}
                </ul>
              )}
              {item.link && (
                <a
                  href={item.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-auto inline-flex items-center gap-1 self-start pt-5 text-[13px] font-medium text-fg-muted transition-colors hover:text-fg"
                >
                  <span className="link-draw">{item.link.label}</span>
                  <ArrowSwap size={14} />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
