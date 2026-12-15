import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandIcon } from "@/components/ui/brand-icon";
import { PageHeader } from "@/components/ui/panel";
import { ccProof } from "@/lib/data/cc-proof";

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
        title="Claude Code toolkit"
        description="Real screenshots from my own Claude Code setup."
      >
        <Button variant="outline" size="sm" asChild>
          <a href={TOOLKIT_REPO} target="_blank" rel="noopener noreferrer">
            <BrandIcon name="github" size={14} alt="" className="dark:invert" />
            View on GitHub
          </a>
        </Button>
      </PageHeader>

      <ul className="grid gap-4 lg:grid-cols-2">
        {ccProof.map((item) => (
          <li
            key={item.slug}
            className="flex flex-col overflow-hidden rounded-2xl border border-border bg-bg-elevated"
          >
            <div className="border-b border-border bg-[#141413]">
              <Image
                src={item.image}
                alt={`${item.title}: output of ${item.command}`}
                width={item.imageWidth}
                height={item.imageHeight}
                sizes="(min-width: 1024px) 480px, 100vw"
                className="h-auto w-full"
              />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-serif text-lg font-medium text-fg">{item.title}</h2>
                <code className="rounded-md bg-bg-muted px-2 py-0.5 font-mono text-xs text-accent">
                  {item.command}
                </code>
              </div>
              <p className="mt-2 text-sm text-fg-muted text-pretty">{item.description}</p>
              {item.highlights.length > 0 && (
                <ul className="mt-3 space-y-1">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5 text-sm text-fg-muted">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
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
                  className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-accent hover:text-accent-hover"
                >
                  {item.link.label}
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
