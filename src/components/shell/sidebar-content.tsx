"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download } from "lucide-react";
import { nav, profile, socials, isActive } from "@/lib/site";
import { BrandIcon } from "@/components/ui/brand-icon";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { cn } from "@/lib/utils";

/** Profile, navigation and quick actions. Used by the desktop sidebar and the mobile drawer. */
export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <Link
        href="/"
        onClick={onNavigate}
        className="flex items-center gap-3 px-5 pt-6 pb-4 pr-12 lg:pr-5"
      >
        <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-accent-soft/40">
          <Image
            src={profile.photo}
            alt=""
            fill
            sizes="44px"
            className="object-cover object-top"
          />
        </span>
        <span className="min-w-0">
          <span className="block font-serif text-lg leading-tight text-fg">{profile.name}</span>
          <span className="block truncate text-xs text-fg-muted">{profile.role}</span>
        </span>
      </Link>

      <p className="mx-5 mb-5 inline-flex items-center gap-2 text-xs text-fg-muted">
        <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
        {profile.status}
      </p>

      <nav aria-label="Main" className="flex-1 overflow-y-auto px-3">
        <ul className="space-y-1">
          {nav.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active
                      ? "bg-accent/10 text-accent"
                      : "text-fg-muted hover:bg-bg-muted hover:text-fg"
                  )}
                >
                  <item.icon size={18} aria-hidden="true" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="space-y-3 border-t border-border p-4">
        <a
          href={profile.cv}
          download
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-accent text-sm font-medium text-bg transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
        >
          <Download size={16} aria-hidden="true" />
          Download CV
        </a>
        <div className="flex items-center justify-between">
          <ul className="flex items-center gap-1">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <BrandIcon
                    name={s.icon}
                    size={16}
                    alt=""
                    className={s.icon === "github" ? "dark:invert" : undefined}
                  />
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
