import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-5 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 font-serif text-[clamp(2.4rem,6vw,4.5rem)] leading-none tracking-[-0.03em] text-fg">
        Page not found
      </h1>
      <p className="mt-4 text-fg-muted">This page does not exist.</p>
      <Link href="/" className={buttonVariants({ className: "mt-8" })}>
        Back to overview
      </Link>
    </main>
  );
}
