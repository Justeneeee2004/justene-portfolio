import { SidebarContent } from "./sidebar-content";
import { MobileNav } from "./mobile-nav";

/** Dashboard frame: fixed sidebar on desktop, top bar with burger menu on smaller screens. */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full min-h-dvh lg:grid lg:grid-cols-[17rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-dvh border-r border-border bg-bg-elevated lg:block">
        <SidebarContent />
      </aside>

      <div className="flex min-h-dvh min-w-0 flex-col">
        <MobileNav />
        <main id="main" tabIndex={-1} className="flex-1 px-4 py-8 focus:outline-none sm:px-6 lg:px-12 lg:py-12">
          <div className="mx-auto w-full max-w-5xl">{children}</div>
        </main>
        <footer className="border-t border-border px-4 py-5 sm:px-6 lg:px-12">
          <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-2 text-xs text-fg-subtle">
            <p>© {new Date().getFullYear()} Justene Selgas</p>
            <p>Built with Next.js and Claude Code</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
