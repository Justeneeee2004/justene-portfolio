"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { profile } from "@/lib/site";
import { SidebarContent } from "./sidebar-content";

/** Top bar with a menu button, shown below the lg breakpoint. Opens the sidebar as a drawer. */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur-xl lg:hidden">
      <div className="flex h-16 items-center justify-between px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="relative h-9 w-9 overflow-hidden rounded-full bg-[var(--cover-from)] ring-1 ring-border">
            <Image
              src={profile.photo}
              alt=""
              fill
              sizes="36px"
              className="origin-top scale-[1.9] object-cover object-top"
            />
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-[17px] tracking-[-0.01em] text-fg">{profile.name}</span>
            <span className="block text-[11.5px] text-fg-muted">{profile.specialty}</span>
          </span>
        </Link>

        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <button
              type="button"
              aria-label="Open menu"
              className="group inline-flex h-10 items-center gap-2.5 rounded-full bg-surface pl-4 pr-3 text-[13px] font-medium text-fg shadow-card ring-1 ring-border transition-transform duration-300 ease-out-expo active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Menu
              <span aria-hidden="true" className="flex w-4 flex-col gap-[5px]">
                <span className="h-px w-4 bg-current" />
                <span className="h-px w-2.5 self-end bg-current transition-[width] duration-300 group-hover:w-4" />
              </span>
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="overlay-fade fixed inset-0 z-50 bg-ink/25 backdrop-blur-sm" />
            <Dialog.Content className="drawer-slide fixed inset-y-0 left-0 z-50 w-[min(20rem,86vw)] bg-surface shadow-lift ring-1 ring-border focus:outline-none">
              <Dialog.Title className="sr-only">Menu</Dialog.Title>
              <Dialog.Description className="sr-only">Pages of this portfolio</Dialog.Description>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close menu"
                  className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-surface/85 text-fg shadow-card ring-1 ring-border backdrop-blur transition-transform duration-300 ease-out-expo hover:rotate-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <X size={16} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </Dialog.Close>
              <SidebarContent id="drawer" onNavigate={() => setOpen(false)} />
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
