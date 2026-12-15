import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Page title row: h1, one-line description, optional actions on the right. */
export function PageHeader({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-10">
      <div className="min-w-0">
        <h1 className="font-serif text-3xl font-medium tracking-tight text-fg text-balance sm:text-4xl">
          {title}
        </h1>
        {description && <p className="mt-2 max-w-prose text-fg-muted text-pretty">{description}</p>}
      </div>
      {children && <div className="flex shrink-0 flex-wrap gap-2">{children}</div>}
    </header>
  );
}

/** Bordered dashboard card with an optional title and "see all" link. */
export function Panel({
  title,
  href,
  linkLabel = "View all",
  className,
  children,
}: {
  title?: string;
  href?: string;
  linkLabel?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={cn("rounded-2xl border border-border bg-bg-elevated p-5 sm:p-6", className)}>
      {(title || href) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h2 className="font-serif text-xl font-medium text-fg">{title}</h2>}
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
      className="group inline-flex shrink-0 items-center gap-1 text-sm font-medium text-accent hover:text-accent-hover"
    >
      {label}
      <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
