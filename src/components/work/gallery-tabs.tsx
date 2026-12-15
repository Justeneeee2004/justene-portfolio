"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { WorkImageGroup } from "@/lib/data/work";

/** Screenshot gallery split into sections, with a dropdown to switch section. */
export function GalleryTabs({ groups, workTitle }: { groups: WorkImageGroup[]; workTitle: string }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = groups[active];

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isSingle = current.images.length === 1;

  return (
    <section className="rounded-[22px] bg-surface p-5 shadow-card ring-1 ring-border sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="eyebrow">Gallery</h2>

        {groups.length > 1 && (
          <div ref={ref} className="relative w-full sm:w-auto">
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={open}
              className="flex w-full items-center gap-3 rounded-full bg-bg py-2 pr-3 pl-4 text-left ring-1 ring-border-strong transition-[background-color,box-shadow] duration-300 ease-out-expo hover:bg-surface hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto sm:min-w-[320px]"
            >
              <span className="font-mono text-[10.5px] tabular-nums text-fg-subtle">
                {active + 1}/{groups.length}
              </span>
              <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-fg">{current.label}</span>
              <ChevronDown
                size={15}
                strokeWidth={1.75}
                aria-hidden="true"
                className={cn("shrink-0 text-fg-muted transition-transform duration-300", open && "rotate-180")}
              />
            </button>

            {open && (
              <div
                role="listbox"
                className="absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-2xl bg-surface shadow-lift ring-1 ring-border sm:left-auto sm:w-[380px]"
              >
                <div className="max-h-[60vh] overflow-y-auto p-1.5">
                  {groups.map((g, i) => {
                    const selected = active === i;
                    return (
                      <button
                        key={g.label}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          setActive(i);
                          setOpen(false);
                        }}
                        className={cn(
                          "flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
                          selected ? "bg-bg-muted" : "hover:bg-bg-muted/60"
                        )}
                      >
                        <span
                          className={cn(
                            "mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
                            selected ? "bg-ink text-ink-fg" : "ring-1 ring-border-strong"
                          )}
                        >
                          {selected && <Check size={10} strokeWidth={2.5} aria-hidden="true" />}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[13px] font-medium text-fg">{g.label}</span>
                          {g.description && (
                            <span className="mt-0.5 line-clamp-2 block text-[12px] leading-snug text-fg-muted">
                              {g.description}
                            </span>
                          )}
                        </span>
                        <span className="mt-0.5 font-mono text-[10.5px] text-fg-subtle tabular-nums">
                          {g.images.length}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {current.description && (
        <p className="mb-4 max-w-[70ch] text-[14px] text-fg-muted">{current.description}</p>
      )}

      <div className={cn("grid gap-3 sm:gap-4", isSingle ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2")}>
        {current.images.map((src, i) => (
          <figure key={src} className="group overflow-hidden rounded-[14px] bg-bg-muted ring-1 ring-border">
            <Image
              src={src}
              alt={`${workTitle}, ${current.label}, screenshot ${i + 1}`}
              width={1920}
              height={1200}
              sizes={isSingle ? "(min-width: 1280px) 900px, 100vw" : "(min-width: 1280px) 450px, (min-width: 768px) 50vw, 100vw"}
              className="block h-auto w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.015]"
            />
          </figure>
        ))}
      </div>
    </section>
  );
}
