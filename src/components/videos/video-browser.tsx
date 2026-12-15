"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import {
  countCuts,
  formatDuration,
  formatMonth,
  videoBrands,
  videoMethods,
  type Video,
  type VideoBrand,
} from "@/lib/data/videos";
import { cn, rise } from "@/lib/utils";

type Filter = "all" | VideoBrand;

/** Which video the player shows, and which of its cuts. */
interface Selection {
  slug: string;
  cut: number;
}

/** Videos grouped by brand, with a brand filter and a full-screen player. */
export function VideoBrowser({ videos }: { videos: Video[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState(false);
  // Kept after closing, so the player can fade out with its content still in place.
  const [selection, setSelection] = useState<Selection | null>(null);

  const sections = videoBrands
    .filter((b) => filter === "all" || b.key === filter)
    .map((brand) => ({ brand, items: videos.filter((v) => v.brand === brand.key) }));
  // The player steps through the cards in the order the page shows them.
  const playlist = sections.flatMap((s) => s.items);

  const play = (slug: string) => {
    setSelection({ slug, cut: 0 });
    setOpen(true);
  };

  const filters: { key: Filter; label: string; count: number }[] = [
    { key: "all", label: "All", count: countCuts(videos) },
    ...videoBrands.map((b) => ({
      key: b.key,
      label: b.name,
      count: countCuts(videos.filter((v) => v.brand === b.key)),
    })),
  ];

  return (
    <>
      <div
        role="group"
        aria-label="Filter videos by brand"
        className="rise mb-8 inline-flex max-w-full overflow-x-auto rounded-full bg-surface p-1 shadow-card ring-1 ring-border [scrollbar-width:none]"
        style={rise(1)}
      >
        {filters.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.key)}
              className={cn(
                "inline-flex h-9 shrink-0 items-center gap-2 rounded-full px-3 text-[13px] font-medium sm:px-4 transition-[background-color,color] duration-300 ease-out-expo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                active ? "bg-ink text-ink-fg" : "text-fg-muted hover:text-fg"
              )}
            >
              {f.label}
              <span
                className={cn("font-mono text-[10.5px] tabular-nums", active ? "text-ink-fg/60" : "text-fg-subtle")}
              >
                {f.count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-14 lg:gap-16">
        {sections.map(({ brand, items }, s) => {
          const wide = items.filter((v) => v.aspect === "16:9");
          const tall = items.filter((v) => v.aspect === "9:16");
          return (
            <section key={brand.key} aria-labelledby={`videos-${brand.key}`}>
              <div className="rise mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-1 border-b border-border pb-4" style={rise(2 + s)}>
                <div className="min-w-0">
                  <h2
                    id={`videos-${brand.key}`}
                    className="font-serif text-[1.75rem] leading-[1.1] tracking-[-0.02em] text-fg"
                  >
                    {brand.name}
                    {brand.full !== brand.name && (
                      <span className="ml-3 align-middle font-sans text-[13px] tracking-normal text-fg-subtle">
                        {brand.full}
                      </span>
                    )}
                  </h2>
                  <p className="mt-2 max-w-[62ch] text-[14px] text-fg-muted text-pretty">{brand.about}</p>
                </div>
                <p className="font-mono text-[11px] text-fg-subtle tabular-nums">{countCuts(items)} videos</p>
              </div>

              {wide.map((v) => (
                <div key={v.slug} className="rise mb-4" style={rise(3 + s)}>
                  <FeatureCard video={v} onPlay={() => play(v.slug)} />
                </div>
              ))}

              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4 min-[1800px]:grid-cols-5">
                {tall.map((v, i) => (
                  <li key={v.slug} className="rise" style={rise(Math.min(3 + s + i, 10))}>
                    <VideoCard video={v} eager={s === 0 && i < 4} onPlay={() => play(v.slug)} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <Player
        open={open}
        onOpenChange={setOpen}
        playlist={playlist}
        selection={selection}
        onSelect={setSelection}
      />
    </>
  );
}

/** Id of a card's play button, where focus returns when the player closes. */
function playButtonId(slug: string) {
  return `play-${slug}`;
}

/** Plays a muted preview while a mouse rests on a card. Off for touch and reduced motion. */
function useHoverPreview() {
  const [active, setActive] = useState(false);
  const [playing, setPlaying] = useState(false);
  const timer = useRef(0);

  const start = useCallback((event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setActive(true), 220);
  }, []);

  const stop = useCallback(() => {
    window.clearTimeout(timer.current);
    setActive(false);
    setPlaying(false);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return { active, playing, start, stop, onPlaying: () => setPlaying(true) };
}

function PreviewLayer({ src, preview }: { src: string; preview: ReturnType<typeof useHoverPreview> }) {
  if (!preview.active) return null;
  return (
    <video
      src={src}
      muted
      loop
      playsInline
      autoPlay
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={preview.onPlaying}
      className={cn(
        "absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 ease-out-expo",
        preview.playing && "opacity-100"
      )}
    />
  );
}

function DurationChip({ seconds, className }: { seconds: number; className?: string }) {
  return (
    <span
      className={cn(
        "pointer-events-none inline-flex items-center gap-1.5 rounded-full bg-black/65 py-1 pr-2 pl-1.5 font-mono text-[10.5px] leading-none text-white tabular-nums",
        className
      )}
    >
      <Play size={10} fill="currentColor" strokeWidth={0} aria-hidden="true" />
      {formatDuration(seconds)}
    </span>
  );
}

/** Vertical video card. The title button covers the whole card. */
function VideoCard({ video, eager, onPlay }: { video: Video; eager?: boolean; onPlay: () => void }) {
  const preview = useHoverPreview();
  const first = video.cuts[0];

  return (
    <article
      data-spotlight
      onPointerEnter={preview.start}
      onPointerLeave={preview.stop}
      className="group relative flex h-full flex-col rounded-[20px] bg-surface p-1.5 shadow-card ring-1 ring-border transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring"
    >
      <div className="relative aspect-[9/16] overflow-hidden rounded-[15px] bg-bg-muted ring-1 ring-border">
        <Image
          src={first.poster}
          alt=""
          fill
          sizes="(min-width: 1800px) 300px, (min-width: 1280px) 22vw, (min-width: 1024px) 24vw, (min-width: 640px) 31vw, 47vw"
          loading={eager ? "eager" : "lazy"}
          className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.03]"
        />
        <PreviewLayer src={first.src} preview={preview} />
        <DurationChip seconds={first.duration} className="absolute bottom-2 left-2" />
        {video.cuts.length > 1 && (
          <span className="pointer-events-none absolute top-2 left-2 rounded-full bg-black/65 px-2 py-1 font-mono text-[10.5px] leading-none text-white">
            {video.cuts.length} hooks
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2 pt-3 pb-2 sm:px-2.5">
        <p className="eyebrow">{videoMethods[video.method].label}</p>
        <h3 className="mt-1.5 font-serif text-[1.02rem] leading-[1.25] tracking-[-0.01em] text-fg text-balance">
          <button
            id={playButtonId(video.slug)}
            type="button"
            onClick={onPlay}
            className="text-left after:absolute after:inset-0 after:rounded-[20px] after:content-[''] focus-visible:outline-none"
          >
            {video.title}
            <span className="sr-only">, play video, {formatDuration(first.duration)}</span>
          </button>
        </h3>
      </div>
    </article>
  );
}

/** Wide (16:9) demo card: video on the left, its story on the right. */
function FeatureCard({ video, onPlay }: { video: Video; onPlay: () => void }) {
  const preview = useHoverPreview();
  const first = video.cuts[0];

  return (
    <article
      data-spotlight
      onPointerEnter={preview.start}
      onPointerLeave={preview.stop}
      className="group relative grid rounded-[22px] bg-surface p-1.5 shadow-card ring-1 ring-border transition-[transform,box-shadow] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-lift has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]"
    >
      <div className="relative aspect-video overflow-hidden rounded-[16px] bg-bg-muted ring-1 ring-border">
        <Image
          src={first.poster}
          alt=""
          fill
          sizes="(min-width: 1280px) 52vw, (min-width: 1024px) 50vw, 100vw"
          loading="eager"
          className="object-cover transition-transform duration-[1200ms] ease-out-expo group-hover:scale-[1.02]"
        />
        <PreviewLayer src={first.src} preview={preview} />
        <DurationChip seconds={first.duration} className="absolute bottom-3 left-3" />
      </div>

      <div className="flex flex-col justify-between gap-5 px-3 pt-4 pb-3 sm:px-4 lg:p-6">
        <div>
          <p className="eyebrow">
            {videoMethods[video.method].label} · {formatMonth(video.made)}
          </p>
          <h3 className="mt-2 font-serif text-[1.5rem] leading-[1.15] tracking-[-0.02em] text-fg text-balance">
            <button
              id={playButtonId(video.slug)}
              type="button"
              onClick={onPlay}
              className="text-left after:absolute after:inset-0 after:rounded-[22px] after:content-[''] focus-visible:outline-none"
            >
              {video.title}
              <span className="sr-only">, play video, {formatDuration(first.duration)}</span>
            </button>
          </h3>
          <p className="mt-3 max-w-[48ch] text-[14px] leading-relaxed text-fg-muted text-pretty">{video.summary}</p>
        </div>
        <span
          aria-hidden="true"
          className="inline-flex items-center gap-2 self-start rounded-full bg-ink py-2 pr-4 pl-3 text-[13px] font-medium text-ink-fg transition-transform duration-500 ease-out-expo group-hover:translate-x-0.5"
        >
          <Play size={13} fill="currentColor" strokeWidth={0} />
          Watch · {formatDuration(first.duration)}
        </span>
      </div>
    </article>
  );
}

/** Full-screen player. Arrow keys and the buttons step through the playlist. */
function Player({
  open,
  onOpenChange,
  playlist,
  selection,
  onSelect,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  playlist: Video[];
  selection: Selection | null;
  onSelect: (selection: Selection) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const index = selection ? playlist.findIndex((v) => v.slug === selection.slug) : -1;
  const video = index >= 0 ? playlist[index] : null;

  const step = (by: number) => {
    if (index < 0) return;
    const next = playlist[(index + by + playlist.length) % playlist.length];
    onSelect({ slug: next.slug, cut: 0 });
  };

  const close = (next: boolean) => {
    if (!next) videoRef.current?.pause();
    onOpenChange(next);
  };

  if (!video || !selection) return null;

  const cut = video.cuts[Math.min(selection.cut, video.cuts.length - 1)];
  const brand = videoBrands.find((b) => b.key === video.brand) ?? videoBrands[0];
  const method = videoMethods[video.method];
  const wide = video.aspect === "16:9";

  const onKeyDown = (event: React.KeyboardEvent) => {
    // The video's own controls use the arrow keys to seek.
    if (event.target instanceof HTMLVideoElement) return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  };

  const navButton =
    "inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition-[background-color,transform] duration-300 ease-out-expo hover:bg-white/20 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white";

  return (
    <Dialog.Root open={open} onOpenChange={close}>
      <Dialog.Portal>
        <Dialog.Overlay className="overlay-fade fixed inset-0 z-50 bg-[#0d0b0a]/90" />
        <Dialog.Content
          onKeyDown={onKeyDown}
          // There is no Dialog.Trigger, so hand focus back to the card of the video shown last.
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            document.getElementById(playButtonId(video.slug))?.focus();
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) close(false);
          }}
          className="player-pop fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overscroll-contain px-4 pt-16 pb-6 focus:outline-none sm:px-8 lg:px-12 lg:py-10"
        >
          <div
            className={cn(
              "flex w-full flex-col items-center gap-6",
              wide ? "max-w-[1120px]" : "lg:w-auto lg:flex-row lg:items-center lg:gap-10"
            )}
          >
            <video
              key={cut.src}
              ref={videoRef}
              src={cut.src}
              poster={cut.poster}
              controls
              autoPlay
              playsInline
              preload="auto"
              className={cn(
                "block shrink-0 rounded-[14px] bg-black shadow-lift",
                wide
                  ? "aspect-video w-[min(100%,calc((100dvh-16rem)*16/9))]"
                  : "aspect-[9/16] h-[min(calc(100dvh-19rem),1280px)] max-w-full sm:h-[min(calc(100dvh-17rem),1280px)] lg:h-[min(calc(100dvh-5rem),920px)]"
              )}
            >
              Your browser can&apos;t play this video. <a href={cut.src}>Download it</a> instead.
            </video>

            <div
              className={cn(
                "w-full text-white",
                wide
                  ? "flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
                  : "max-w-[440px] lg:w-[320px] lg:max-w-none"
              )}
            >
              <div className="min-w-0">
                <p className="font-mono text-[10.5px] tracking-[0.16em] text-white/55 uppercase">
                  {brand.name} · {formatMonth(video.made)} · {formatDuration(cut.duration)}
                </p>
                <Dialog.Title className="mt-2 font-serif text-[1.55rem] leading-[1.15] font-normal tracking-[-0.02em] text-balance text-white lg:text-[1.75rem]">
                  {video.title}
                </Dialog.Title>
                <Dialog.Description className="mt-2.5 max-w-[60ch] text-[14px] leading-relaxed text-white/75 text-pretty">
                  {video.summary}
                </Dialog.Description>
                <p className="mt-3 hidden max-w-[60ch] text-[12.5px] leading-relaxed text-white/50 sm:block">
                  <span className="text-white/70">{method.label}.</span> {method.detail}
                </p>

                {video.cuts.length > 1 && (
                  <div role="group" aria-label="Opening hook" className="mt-4 inline-flex rounded-full bg-white/10 p-1 ring-1 ring-white/15">
                    {video.cuts.map((c, i) => {
                      const active = c.src === cut.src;
                      return (
                        <button
                          key={c.src}
                          type="button"
                          aria-pressed={active}
                          onClick={() => onSelect({ slug: video.slug, cut: i })}
                          className={cn(
                            "h-8 rounded-full px-3 text-[12.5px] font-medium transition-[background-color,color] duration-300 ease-out-expo focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white",
                            active ? "bg-white text-[#0d0b0a]" : "text-white/70 hover:text-white"
                          )}
                        >
                          {c.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className={cn("flex items-center gap-2", wide ? "shrink-0" : "mt-6")}>
                <button type="button" aria-label="Previous video" onClick={() => step(-1)} className={navButton}>
                  <ChevronLeft size={18} strokeWidth={1.75} aria-hidden="true" />
                </button>
                <span className="min-w-[4.5ch] text-center font-mono text-[11px] text-white/55 tabular-nums">
                  {index + 1} / {playlist.length}
                </span>
                <button type="button" aria-label="Next video" onClick={() => step(1)} className={navButton}>
                  <ChevronRight size={18} strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <Dialog.Close asChild>
            <button
              type="button"
              aria-label="Close video"
              className="fixed top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition-[background-color,transform] duration-300 ease-out-expo hover:rotate-90 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:top-6 sm:right-6"
            >
              <X size={18} strokeWidth={1.75} aria-hidden="true" />
            </button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
