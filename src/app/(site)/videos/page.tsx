import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/panel";
import { VideoBrowser } from "@/components/videos/video-browser";
import { videos } from "@/lib/data/videos";

export const metadata: Metadata = {
  title: "Videos",
  description: "Ads, market reels and product demos for TCR, QuoteSmiths and TCT, made with code and AI by Justene Selgas.",
  alternates: { canonical: "/videos" },
};

export default function VideosPage() {
  return (
    <>
      <PageHeader
        href="/videos"
        eyebrow="Motion work"
        title="Videos"
        description="Ads, market reels and product demos I made for three brands, with code and AI."
      />
      <VideoBrowser videos={videos} />
    </>
  );
}
