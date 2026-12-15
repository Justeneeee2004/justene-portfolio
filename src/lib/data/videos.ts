/** Brands the videos were made for, in page order. */
export const videoBrands = [
  {
    key: "tcr",
    name: "TCR",
    full: "The Concept Realty",
    about: "Property management for Auckland landlords, launching soon.",
  },
  {
    key: "quotesmiths",
    name: "QuoteSmiths",
    full: "QuoteSmiths",
    about: "Estimating software for Australian builders: a plan goes in, a priced bill of materials comes out.",
  },
  {
    key: "tct",
    name: "TCT",
    full: "The Concept Trading",
    about: "A funded trading program: weekly market reels and AI-generated ads.",
  },
] as const;

export type VideoBrand = (typeof videoBrands)[number]["key"];

/** How a video was made. The label shows on its card, the detail in the player. */
export const videoMethods = {
  coded: {
    label: "Coded motion",
    detail:
      "One HTML page per video. A render(t) function draws every frame, headless Chromium steps through it at 30 fps and ffmpeg encodes the result.",
  },
  editor: {
    label: "AI video editor",
    detail: "Made in my AI video editor: HyperFrames compositions written and revised with Claude Code.",
  },
  generated: {
    label: "AI-generated",
    detail: "Actors and scenes generated with Higgsfield, then cut in Remotion. Each ad has three opening hooks.",
  },
} as const;

export type VideoMethod = keyof typeof videoMethods;

export interface VideoCut {
  /** Name on the cut switcher, when a video has more than one cut. */
  label: string;
  src: string;
  poster: string;
  /** Length in seconds. */
  duration: number;
}

export interface Video {
  slug: string;
  title: string;
  brand: VideoBrand;
  method: VideoMethod;
  /** Month it was made, as YYYY-MM. */
  made: string;
  aspect: "9:16" | "16:9";
  summary: string;
  /** The first cut is the one the card shows. */
  cuts: VideoCut[];
}

/** A cut whose files sit in /public/videos as `<file>.mp4` and `<file>.jpg`. */
function cut(file: string, duration: number, label = "Full video"): VideoCut {
  return { label, src: `/videos/${file}.mp4`, poster: `/videos/${file}.jpg`, duration };
}

function hooks(file: string, durations: [number, number, number]): VideoCut[] {
  return durations.map((d, i) => cut(`${file}-hook-${i + 1}`, d, `Hook ${i + 1}`));
}

/** Finished videos only: drafts that still wait on the client stay off the site. */
export const videos: Video[] = [
  {
    slug: "tcr-platform-demo",
    title: "Platform demo",
    brand: "tcr",
    method: "coded",
    made: "2026-11",
    aspect: "16:9",
    summary:
      "Two minutes on the TCR platform: enquiries, room-by-room photo inspections, findings to accept or reject, maintenance and disputes. Voice-over with captions.",
    cuts: [cut("tcr-platform-demo", 124)],
  },
  {
    slug: "tcr-switching",
    title: "Switching doesn't have to be complicated",
    brand: "tcr",
    method: "editor",
    made: "2026-12",
    aspect: "9:16",
    summary: "A type-led ad in black and white, no footage, for landlords unhappy with their property manager.",
    cuts: [cut("tcr-switching", 18)],
  },
  {
    slug: "tcr-with-people",
    title: "Technology, with people",
    brand: "tcr",
    method: "editor",
    made: "2026-12",
    aspect: "9:16",
    summary: "A type-led ad: smarter inspections, each one reviewed by a TCR property manager.",
    cuts: [cut("tcr-with-people", 16.8)],
  },
  {
    slug: "tcr-explainer",
    title: "Four things just changed your year",
    brand: "tcr",
    method: "coded",
    made: "2026-11",
    aspect: "9:16",
    summary: "An explainer for Auckland landlords: four changes this year, and how TCR handles each one.",
    cuts: [cut("tcr-explainer", 55)],
  },
  {
    slug: "tcr-landlords",
    title: "Auckland landlords, read this",
    brand: "tcr",
    method: "coded",
    made: "2026-11",
    aspect: "9:16",
    summary: "A collage reel of halftone cut-outs, rent and tribunal figures, and a ticker of the week's stories.",
    cuts: [cut("tcr-landlords", 36)],
  },
  {
    slug: "tcr-inside-your-rental",
    title: "What's really happening inside your rental?",
    brand: "tcr",
    method: "coded",
    made: "2026-11",
    aspect: "9:16",
    summary: "A seamless loop on pet bonds, meth rules and tribunal fines that ends on TCR's fixed fee.",
    cuts: [cut("tcr-inside-your-rental", 34)],
  },
  {
    slug: "tcr-teaser",
    title: "Pre-launch teaser",
    brand: "tcr",
    method: "coded",
    made: "2026-11",
    aspect: "9:16",
    summary: "The launch teaser: smarter systems, simpler management and one record of every property.",
    cuts: [cut("tcr-teaser", 30)],
  },
  {
    slug: "tcr-teaser-loop",
    title: "The future of property management",
    brand: "tcr",
    method: "coded",
    made: "2026-11",
    aspect: "9:16",
    summary: "A looping cut of the teaser for social feeds, in the brand's blue.",
    cuts: [cut("tcr-teaser-loop", 28.1)],
  },
  {
    slug: "qs-product-demo",
    title: "Product demo",
    brand: "quotesmiths",
    method: "editor",
    made: "2026-12",
    aspect: "16:9",
    summary:
      "Two and a half minutes in the app: a plan goes in, the take-off reads the quantities and a priced bill of materials comes out.",
    cuts: [cut("qs-product-demo", 155.6)],
  },
  {
    slug: "qs-explainer",
    title: "Platform explainer",
    brand: "quotesmiths",
    method: "coded",
    made: "2026-11",
    aspect: "9:16",
    summary: "The whole product in 45 seconds: plan in, drawing read, bill of materials priced and orders raised from it.",
    cuts: [cut("qs-explainer", 45)],
  },
  {
    slug: "qs-problem",
    title: "Costs climb before you break ground",
    brand: "quotesmiths",
    method: "coded",
    made: "2026-11",
    aspect: "9:16",
    summary: "A seamless loop on rising costs, the shortage of estimators and the margin one missed wall can cost.",
    cuts: [cut("qs-problem", 30)],
  },
  {
    slug: "qs-tender-clock",
    title: "The tender clock",
    brand: "quotesmiths",
    method: "coded",
    made: "2026-11",
    aspect: "9:16",
    summary: "A seamless loop: the drawings are in, the clock is running and last quarter's rates are already stale.",
    cuts: [cut("qs-tender-clock", 30)],
  },
  {
    slug: "qs-quote-tonight",
    title: "Quote it tonight",
    brand: "quotesmiths",
    method: "coded",
    made: "2026-11",
    aspect: "9:16",
    summary: "Quoting is unpaid work. A plan goes in and is priced from your own catalogue, on laptop and phone.",
    cuts: [cut("qs-quote-tonight", 30)],
  },
  {
    slug: "qs-rates-moved",
    title: "Rates moved",
    brand: "quotesmiths",
    method: "coded",
    made: "2026-11",
    aspect: "9:16",
    summary: "Material prices don't move together, so every line of the quote is re-priced from today's catalogue.",
    cuts: [cut("qs-rates-moved", 30)],
  },
  {
    slug: "qs-in-house-takeoff",
    title: "In-house take-off",
    brand: "quotesmiths",
    method: "coded",
    made: "2026-11",
    aspect: "9:16",
    summary: "No estimator and jobs still waiting: bring the take-off in-house.",
    cuts: [cut("qs-in-house-takeoff", 30)],
  },
  {
    slug: "qs-every-quote-lands",
    title: "Every quote lands",
    brand: "quotesmiths",
    method: "coded",
    made: "2026-11",
    aspect: "9:16",
    summary: "Guess low and you wear the cost. Every quantity comes from the plan.",
    cuts: [cut("qs-every-quote-lands", 45)],
  },
  {
    slug: "qs-one-in-four",
    title: "One in four",
    brand: "quotesmiths",
    method: "coded",
    made: "2026-11",
    aspect: "9:16",
    summary: "Nearly one in four company collapses is a builder. Price the job right before you sign.",
    cuts: [cut("qs-one-in-four", 45)],
  },
  {
    slug: "tct-market-wrap",
    title: "This just in: market wrap",
    brand: "tct",
    method: "coded",
    made: "2026-11",
    aspect: "9:16",
    summary: "Friday's market in 30 seconds: seven stories with stat cards, a ticker tape and 3D motion.",
    cuts: [cut("tct-market-wrap", 30)],
  },
  {
    slug: "tct-weekly-recap",
    title: "This week's market recap",
    brand: "tct",
    method: "coded",
    made: "2026-11",
    aspect: "9:16",
    summary: "A week of markets in 30 seconds, in the same system with new stories, objects and music.",
    cuts: [cut("tct-weekly-recap", 30)],
  },
  {
    slug: "tct-week-ahead",
    title: "What to watch this week",
    brand: "tct",
    method: "coded",
    made: "2026-11",
    aspect: "9:16",
    summary: "The week ahead, day by day: the data releases and earnings worth watching.",
    cuts: [cut("tct-week-ahead", 30)],
  },
  {
    slug: "tct-legit",
    title: "Is this actually legit?",
    brand: "tct",
    method: "generated",
    made: "2026-11",
    aspect: "9:16",
    summary: "A skeptic checks the program's rules on his laptop before he signs up.",
    cuts: hooks("tct-legit", [56, 50.9, 53.1]),
  },
  {
    slug: "tct-wishes",
    title: "Three wishes",
    brand: "tct",
    method: "generated",
    made: "2026-11",
    aspect: "9:16",
    summary: "A genie grants a trader three wishes, and each one is a rule of the program.",
    cuts: hooks("tct-wishes", [62.2, 65.4, 61.1]),
  },
];

/** Number of video files, counting every cut. */
export function countCuts(list: Video[]) {
  return list.reduce((n, v) => n + v.cuts.length, 0);
}

/** "0:56", "2:04" */
export function formatDuration(seconds: number) {
  const s = Math.round(seconds);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** "Nov 2026" */
export function formatMonth(made: string) {
  const [y, m] = made.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
