import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/panel";
import { articles } from "@/lib/data/articles";

export const metadata: Metadata = {
  title: "Articles",
  description: "Short reading list on how businesses grow with AI, from HBR, McKinsey, BCG and Anthropic.",
  alternates: { canonical: "/articles" },
};

export default function ArticlesPage() {
  return (
    <>
      <PageHeader title="Articles" description="What I send clients before we start: research on growing with AI." />

      <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-bg-elevated">
        {articles.map((a) => (
          <li key={a.slug}>
            <a
              href={a.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block p-5 transition-colors hover:bg-bg-muted focus-visible:bg-bg-muted focus-visible:outline-none sm:p-6"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-fg-subtle">
                {a.source} · {a.date} · {a.category}
              </p>
              <h2 className="mt-1.5 flex items-start gap-2 font-serif text-lg font-medium leading-snug text-fg group-hover:text-accent">
                <span className="text-balance">{a.title}</span>
                <ArrowUpRight size={16} aria-hidden="true" className="mt-1 shrink-0 text-fg-subtle group-hover:text-accent" />
              </h2>
              <p className="mt-2 text-sm text-fg-muted text-pretty">{a.summary}</p>
              <p className="mt-2 text-sm text-fg">
                <span className="font-medium text-accent">My take: </span>
                {a.takeaway}
              </p>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
