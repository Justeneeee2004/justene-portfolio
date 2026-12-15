import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function WorkNotFound() {
  return (
    <div className="flex min-h-[50dvh] flex-col items-center justify-center text-center">
      <p className="font-mono text-xs uppercase tracking-wider text-accent">404</p>
      <h1 className="mt-2 font-serif text-3xl font-medium text-fg sm:text-4xl">Project not found</h1>
      <p className="mt-2 text-fg-muted">This project does not exist or was renamed.</p>
      <Button asChild className="mt-6">
        <Link href="/work">View all work</Link>
      </Button>
    </div>
  );
}
