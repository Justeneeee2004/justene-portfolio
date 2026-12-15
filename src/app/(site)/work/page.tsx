import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/panel";
import { WorkBrowser } from "@/components/work/work-browser";
import { toSummary } from "@/lib/work-media";
import { work } from "@/lib/data/work";

export const metadata: Metadata = {
  title: "Work",
  description: "AI agents, n8n automations and web apps built by Justene Selgas.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHeader
        href="/work"
        eyebrow="Selected projects"
        title="Work"
        description="AI agents, automations and web apps I designed, built and shipped."
      />
      <WorkBrowser items={work.map(toSummary)} />
    </>
  );
}
