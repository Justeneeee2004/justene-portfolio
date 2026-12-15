import type { Metadata } from "next";
import { ArrowSwap } from "@/components/ui/arrow-swap";
import { PageHeader } from "@/components/ui/panel";
import { articles } from "@/lib/data/articles";
import { cn, rise } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Articles",
  description: "Short reading list on how businesses grow with AI, from HBR, McKinsey, BCG and Anthropic.",
  alternates: { canonical: "/articles" },
};

export default function ArticlesPage() {
  // With an odd count, the first article spans both columns so the last row is full.
  const featureFirst = articles.length % 2 === 1;
  return (
    <>
      <PageHeader
        href="/articles"
        eyebrow="Reading list"
        title="Articles"
        description="What I send clients before we start: research on growing with AI."
      />

      <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2 xl:gap-5">
        {articles.map((a, i) => {
          const featured = featureFirst && i === 0;
          return (
            <li key={a.slug} className={cn("rise", featured && "lg:col-span-2")} style={rise(i + 1)}>
              <a
                href={a.url}
                target="_blank"
                rel="noopener noreferrer"
                data-spotlight
                className="group relative flex h-full flex-col rounded-[22px] bg-surface p-6 shadow-card ring-1 ring-border transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <p className="eyebrow">
                    {a.source} · {a.date}
                  </p>
                  <span
                    aria-hidden="true"
                    className="-mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-fg-muted ring-1 ring-border transition-[background-color,color,box-shadow] duration-500 ease-out-expo group-hover:bg-ink group-hover:text-ink-fg group-hover:ring-ink"
                  >
                    <ArrowSwap size={14} />
                  </span>
                </div>
                <div
                  className={cn(
                    "flex flex-1 flex-col",
                    featured && "lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-12"
                  )}
                >
                  <div>
                    <h2
                      className={cn(
                        "mt-3 font-serif tracking-[-0.015em] text-fg text-balance",
                        featured
                          ? "text-[1.35rem] leading-[1.2] lg:text-[2.1rem] lg:leading-[1.1] lg:tracking-[-0.025em]"
                          : "text-[1.35rem] leading-[1.2]"
                      )}
                    >
                      {a.title}
                    </h2>
                    <p
                      className={cn(
                        "mt-3 text-[14px] text-fg-muted text-pretty",
                        featured && "lg:max-w-[60ch] lg:text-[15px]"
                      )}
                    >
                      {a.summary}
                    </p>
                  </div>
                  <div className="mt-auto pt-5">
                    <p
                      className={cn("border-l-2 border-accent pl-3 text-[14px] text-fg", featured && "lg:text-[15px]")}
                    >
                      <span className="eyebrow mb-1 block">My take</span>
                      {a.takeaway}
                    </p>
                  </div>
                </div>
              </a>
            </li>
          );
        })}
      </ul>
    </>
  );
}
