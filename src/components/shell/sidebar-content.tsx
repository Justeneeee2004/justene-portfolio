"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGroup, motion } from "framer-motion";
import { Download } from "lucide-react";
import { nav, profile, socials, isActive } from "@/lib/site";
import { BrandIcon } from "@/components/ui/brand-icon";
import { ButtonIcon, buttonVariants } from "@/components/ui/button";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { PortraitCover } from "./portrait-cover";
import { LocalTime } from "./local-time";
import { cn, rise } from "@/lib/utils";

const glide = { type: "spring", stiffness: 520, damping: 42, mass: 0.7 } as const;

/**
 * Portrait, navigation and quick actions. Used by the desktop sidebar and the mobile
 * drawer; `id` keeps their animations apart when both are mounted.
 */
export function SidebarContent({ id = "aside", onNavigate }: { id?: string; onNavigate?: () => void }) {
  const pathname = usePathname();
  const [hovered, setHovered] = useState<string | null>(null);
  const activeHref = nav.find((item) => isActive(pathname, item.href))?.href ?? null;
  // One highlight glides to the hovered item and settles back on the current page.
  const highlighted = hovered ?? activeHref;

  return (
    <div className="flex h-full flex-col overflow-y-auto overscroll-contain">
      <Link
        href="/"
        onClick={onNavigate}
        aria-label={`${profile.name}, home`}
        className="group block min-h-[15rem] flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <PortraitCover
          className="h-full"
          // The desktop sidebar is hidden below lg, so it asks for a tiny file there; the drawer copy loads on open.
          eager={id === "aside"}
          sizes={id === "aside" ? "(min-width: 1536px) 352px, (min-width: 1024px) 328px, 1px" : "min(20rem, 86vw)"}
        >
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

      <LayoutGroup id={id}>
        {/* layoutRoot: measure the glide inside the sticky sidebar, not against the scrolled page. */}
        <motion.nav layoutRoot aria-label="Main" className="px-3">
          <ul className="space-y-0.5" onMouseLeave={() => setHovered(null)}>
            {nav.map((item, i) => {
              const active = item.href === activeHref;
              return (
                <li key={item.href} className="rise" style={rise(i + 1)}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    onMouseEnter={() => setHovered(item.href)}
                    onFocus={() => setHovered(item.href)}
                    onBlur={() => setHovered(null)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative isolate flex items-center gap-3 rounded-xl px-3 py-2 text-[14px] transition-colors duration-300 ease-out-expo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      active ? "text-fg" : "text-fg-muted hover:text-fg"
                    )}
                  >
                    {highlighted === item.href && (
                      <motion.span
                        layoutId="nav-highlight"
                        aria-hidden="true"
                        transition={glide}
                        className={cn(
                          "absolute inset-0 -z-10 rounded-xl transition-colors duration-300",
                          active ? "bg-bg-muted" : "bg-bg-muted/70"
                        )}
                      />
                    )}
                    <span
                      className={cn(
                        "w-5 font-mono text-[10.5px] tabular-nums transition-colors",
                        active ? "text-accent-ink" : "text-fg-subtle group-hover:text-fg-muted"
                      )}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-medium transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
                      {item.label}
                    </span>
                    {active && (
                      <motion.span
                        layoutId="nav-dot"
                        aria-hidden="true"
                        transition={glide}
                        className="ml-auto h-1.5 w-1.5 rounded-full bg-accent"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </motion.nav>
      </LayoutGroup>

      <div className="mt-4 space-y-3 border-t border-border px-4 py-4">
        <a
          href={profile.cv}
          download
          className={buttonVariants({ variant: "primary", className: "w-full justify-between pr-1.5 pl-5" })}
        >
          Download CV
          <ButtonIcon direction="down">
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
