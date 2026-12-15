import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { nav } from "@/lib/site";
import { cn, rise } from "@/lib/utils";

/** Two-digit section number for a route, matching the sidebar ("02" for Work). */
export function sectionNumber(href: string) {
  const i = nav.findIndex((n) => n.href === href);
  return String(i + 1).padStart(2, "0");
}

/** Page title row: numbered eyebrow, serif h1, one-line description, optional actions. */
export function PageHeader({
  href,
  eyebrow,
  title,
  description,
  children,
}: {
  href: string;
  /** Short label after the section number, e.g. "Selected projects". */
  eyebrow: string;
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="rise mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between lg:mb-10">
      <div className="min-w-0">
        <p className="eyebrow">
          <span className="text-accent-ink">{sectionNumber(href)}</span>
          <span className="mx-2 text-border-strong">/</span>
          {eyebrow}
        </p>
        <h1 className="mt-3 font-serif text-[clamp(2.1rem,3.4vw,3.25rem)] leading-[1.04] font-normal tracking-[-0.025em] text-fg text-balance">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-[52ch] text-[15px] text-fg-muted text-pretty">{description}</p>
        )}
      </div>
      {children && <div className="flex shrink-0 flex-wrap gap-2">{children}</div>}
    </header>
  );
}

/** Surface card. `label` renders as a small eyebrow; `href` adds a quiet link in the corner. */
export function Panel({
  label,
  href,
  linkLabel = "View all",
  index,
  className,
  children,
}: {
  label?: string;
  href?: string;
  linkLabel?: string;
  /** Position in the page's entrance cascade. */
  index?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className={cn(
        "rounded-[22px] bg-surface p-5 shadow-card ring-1 ring-border sm:p-6",
        index !== undefined && "rise",
        className
      )}
      style={index !== undefined ? rise(index) : undefined}
    >
      {(label || href) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {label && <h2 className="eyebrow">{label}</h2>}
          {href && <SeeAll href={href} label={linkLabel} />}
        </div>
      )}
      {children}
    </section>
  );
}

export function SeeAll({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="group inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-fg-muted transition-colors hover:text-fg"
    >
      {label}
      <ArrowUpRight
        size={14}
        strokeWidth={1.75}
        aria-hidden="true"
        className="transition-transform duration-300 ease-out-expo group-hover:-translate-y-px group-hover:translate-x-px"
      />
    </Link>
  );
}

/** Numbered list bullet used for highlights and results. */
export function Bullet() {
  return <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />;
}
