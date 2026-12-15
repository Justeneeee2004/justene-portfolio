import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function WorkNotFound() {
  return (
    <div className="flex min-h-[60dvh] flex-col items-center justify-center text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-3 font-serif text-[clamp(2rem,4vw,3rem)] tracking-[-0.025em] text-fg">Project not found</h1>
      <p className="mt-2 text-fg-muted">This project does not exist or was renamed.</p>
      <Link href="/work" className={buttonVariants({ className: "mt-7" })}>
        View all work
      </Link>
    </div>
  );
}
