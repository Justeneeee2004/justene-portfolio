"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download } from "lucide-react";
import { nav, profile, socials, isActive } from "@/lib/site";
import { BrandIcon } from "@/components/ui/brand-icon";
import { ButtonIcon, buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { PortraitCover } from "./portrait-cover";
import { LocalTime } from "./local-time";
import { cn, rise } from "@/lib/utils";

/** Portrait, navigation and quick actions. Used by the desktop sidebar and the mobile drawer. */
export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col overflow-y-auto overscroll-contain">
      <Link
        href="/"
        onClick={onNavigate}
        aria-label={`${profile.name}, home`}
        className="block min-h-[15rem] flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <PortraitCover className="h-full" priority sizes="(min-width: 1536px) 352px, (min-width: 1024px) 328px, 86vw">
          <p className="eyebrow">Portfolio</p>
          <p className="mt-1 font-serif text-[1.7rem] leading-[1.1] tracking-[-0.02em] text-fg">{profile.name}</p>
          <p className="mt-1 text-[13px] text-fg-muted">{profile.role}</p>
        </PortraitCover>
      </Link>

      <div className="flex items-center justify-between gap-3 px-5 pt-2 pb-4 text-[12px] text-fg-muted">
        <span className="inline-flex items-center gap-2">
          <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-500 text-emerald-500" aria-hidden="true" />
          {profile.status}
        </span>
        <span className="font-mono text-[11px] tabular-nums text-fg-subtle">
          Davao <LocalTime />
        </span>
      </div>

      <nav aria-label="Main" className="px-3">
        <ul className="space-y-0.5">
          {nav.map((item, i) => {
            const active = isActive(pathname, item.href);
            return (
              <li key={item.href} className="rise" style={rise(i + 1)}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group flex items-center gap-3 rounded-xl px-3 py-2 text-[14px] transition-colors duration-300 ease-out-expo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    active ? "bg-bg-muted text-fg" : "text-fg-muted hover:bg-bg-muted/60 hover:text-fg"
                  )}
                >
                  <span
                    className={cn(
                      "w-5 font-mono text-[10.5px] tabular-nums transition-colors",
                      active ? "text-accent-ink" : "text-fg-subtle group-hover:text-fg-muted"
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-medium">{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "ml-auto h-1.5 w-1.5 rounded-full bg-accent transition-[opacity,transform] duration-300 ease-out-expo",
                      active ? "scale-100 opacity-100" : "scale-50 opacity-0"
                    )}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-4 space-y-3 border-t border-border px-4 py-4">
        <a
          href={profile.cv}
          download
          className={buttonVariants({ variant: "primary", className: "w-full justify-between pr-1.5 pl-5" })}
        >
          Download CV
          <ButtonIcon>
            <Download size={15} strokeWidth={1.75} />
          </ButtonIcon>
        </a>
        <div className="flex items-center justify-between">
          <ul className="flex items-center gap-1.5">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full ring-1 ring-border transition-[background-color,transform] duration-300 ease-out-expo hover:-translate-y-px hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <BrandIcon
                    name={s.icon}
                    size={14}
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
