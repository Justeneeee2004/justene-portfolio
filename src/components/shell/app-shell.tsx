import { SidebarContent } from "./sidebar-content";
import { MobileNav } from "./mobile-nav";
import { MotionProvider } from "./motion-provider";
import { SmoothScroll } from "./smooth-scroll";
import { Spotlight } from "./spotlight";

/** Dashboard frame: sticky sidebar on desktop, top bar with a menu drawer on smaller screens. */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <SmoothScroll />
      <Spotlight />
      <div className="min-h-dvh w-full lg:grid lg:grid-cols-[20.5rem_minmax(0,1fr)] 2xl:grid-cols-[22rem_minmax(0,1fr)]">
        <aside className="sticky top-0 hidden h-dvh border-r border-border bg-surface lg:block">
          <SidebarContent />
        </aside>

        <div className="flex min-h-dvh min-w-0 flex-col">
          <MobileNav />
          <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
            <div className="mx-auto w-full max-w-[1680px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10 2xl:px-14">
              {children}
            </div>
          </main>
          <footer className="border-t border-border">
            <div className="mx-auto flex w-full max-w-[1680px] flex-wrap items-center justify-between gap-2 px-5 py-5 text-[12px] text-fg-subtle sm:px-8 lg:px-10 2xl:px-14">
              <p>© {new Date().getFullYear()} Justene Selgas · Davao City, Philippines</p>
              <p>Built with Next.js and Claude Code</p>
            </div>
          </footer>
        </div>
      </div>
    </MotionProvider>
  );
}
