"use client";

import { useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import { profile } from "@/lib/site";
import { SidebarContent } from "./sidebar-content";

/** Top bar with a burger menu, shown below the lg breakpoint. */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-border bg-bg/85 px-4 backdrop-blur-md sm:px-6 lg:hidden">
      <Link href="/" className="font-serif text-lg text-fg">
        {profile.firstName}
        <span className="text-accent">.</span>
      </Link>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label="Open menu"
            className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-lg text-fg transition-colors hover:bg-bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="overlay-fade fixed inset-0 z-50 bg-fg/30 backdrop-blur-sm" />
          <Dialog.Content className="drawer-slide fixed inset-y-0 left-0 z-50 w-[min(18rem,85vw)] border-r border-border bg-bg-elevated shadow-xl focus:outline-none">
            <Dialog.Title className="sr-only">Menu</Dialog.Title>
            <Dialog.Description className="sr-only">Pages of this portfolio</Dialog.Description>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close menu"
                className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg text-fg-muted transition-colors hover:bg-bg-muted hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </Dialog.Close>
            <SidebarContent onNavigate={() => setOpen(false)} />
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </header>
  );
}
