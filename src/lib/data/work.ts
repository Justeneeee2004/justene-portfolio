export type WorkType = "automation" | "web" | "tool";

export const workTypeLabel: Record<WorkType, string> = {
  automation: "Automation",
  web: "Web app",
  tool: "Dev tool",
};

export interface WorkAgent {
  name: string;
  role: string;
  description: string;
}

export interface WorkTestimonial {
  quote: string;
  author: string;
  role: string;
  business: string;
}

export interface WorkImageGroup {
  label: string;
  description?: string;
  images: string[];
}

export interface ClaudeCodeStack {
  summary: string;
  agents?: string[];
  skills?: string[];
  mcps?: string[];
  hooks?: string[];
}

export interface WorkDetail {
  slug: string;
  title: string;
  type: WorkType;
  shortDescription: string;
  thumbnail: string;
  images: string[];
  tags: string[];
  year: number;
  liveUrl?: string;
  /** Public source code, shown as a second button next to the live site. */
  repoUrl?: string;
  nodes?: number;
  problem: string;
  solution: string;
  results: string[];
  techStack: string[];
  role?: string;
  /** Position on the overview's featured grid (1 to 4). */
  featured?: number;
  status?: string;
  agents?: WorkAgent[];
  testimonials?: WorkTestimonial[];
  imageGroups?: WorkImageGroup[];
  thumbnailWidth?: number;
  thumbnailHeight?: number;
  claudeCode?: ClaudeCodeStack;
}

export const work: WorkDetail[] = [
  {
    slug: "octopulse",
    title: "Octopulse — Multi-tenant AI Ops Platform",
    type: "web",
    shortDescription:
      "Multi-tenant SaaS where AI agents turn Facebook ads into booked appointments for Filipino service businesses.",
    thumbnail: "/octopulse/05-dashboard.png",
    thumbnailWidth: 1440,
    thumbnailHeight: 900,
    images: [
      "/octopulse/05-dashboard.png",
      "/octopulse/06-overview.png",
      "/octopulse/07-agents.png",
      "/octopulse/08-catalog.png",
      "/octopulse/09-appointments.png",
      "/octopulse/11-conversations.png",
      "/octopulse/12-leads.png",
      "/octopulse/13-ads.png",
      "/octopulse/14-analytics.png",
      "/octopulse/15-insights.png",
      "/octopulse/18-settings-billing.png",
      "/octopulse/19-settings-integrations-facebook.png",
      "/octopulse/02-operation-overview.png",
      "/octopulse/03-operation-tenants.png",
      "/octopulse/04-operation-tenant-detail.png",
      "/octopulse/05-operation-webhooks.png",
      "/octopulse/06-operation-evals.png",
      "/octopulse/07-operation-flags.png",
      "/octopulse/08-operation-audit.png",
    ],
    tags: ["Next.js 16", "AI Agents", "Multi-tenant", "pgvector", "Meta API"],
    year: 2026,
    status: "In development · 2 paying users",
    role: "Solo developer: design, architecture, engineering",
    problem:
      "Filipino service businesses (clinics, salons, repair shops) pay for Facebook ads but lose most leads. DMs go unanswered after hours, qualifying is manual, and bookings slip. Calendars stay half-empty.",
    solution:
      "Built a multi-tenant Next.js 16 platform. Each business connects its Facebook Page. Four AI agents answer, sell, close, and book, with PayMongo deposits. Replies draw on the owner's own docs, stored in pgvector. An operator console has kill switches, evals, and an audit log.",
    results: [
      "Every comment and DM gets an AI reply in under a second",
      "AI agents handle 90%+ of inquiries alone. Only edge cases reach the owner.",
      "2 paying tenants live in production",
    ],
    agents: [
      {
        name: "Inquiry Agent",
        role: "Front-line responder",
        description:
          "Answers every comment and DM in under a second, in English or Tagalog.",
      },
      {
        name: "Sales Agent",
        role: "Lead qualifier + ad amplifier",
        description:
          "Spots buying intent in ad comments, opens a DM, and qualifies the lead.",
      },
      {
        name: "Closer Agent",
        role: "Deal-maker",
        description:
          "Handles objections, presents the offer, and asks for the booking. Tuned per tenant.",
      },
      {
        name: "Reservation Agent",
        role: "Calendar filler",
        description:
          "Checks Google Calendar, books the slot, takes a PayMongo deposit, and sends reminders.",
      },
    ],
    testimonials: [
      {
        quote:
          "Before Octopulse, our Facebook ads were just collecting comments we never answered. Now every single one becomes a real conversation, and most end up booked. Our calendar has never been this full.",
        author: "Maria L.",
        role: "Owner",
        business: "Aesthetic Clinic, Davao City",
      },
      {
        quote:
          "I used to stay up until midnight replying to DMs. Octopulse handles all of it now — and honestly, the AI replies sound better than mine. Bookings doubled in the first month.",
        author: "Joshua R.",
        role: "Founder",
        business: "Salon & Spa, Panabo City",
      },
    ],
    techStack: [
      "Next.js 16 + Turbopack",
      "React 19",
      "TypeScript",
      "PostgreSQL 16 + pgvector (HNSW)",
      "Drizzle ORM",
      "BullMQ + Redis",
      "Better Auth",
      "Anthropic Claude (Sonnet/Haiku)",
      "Google Gemini (embeddings + Pro/Flash)",
      "Meta Graph API v19",
      "PayMongo",
      "Resend",
    ],
    claudeCode: {
      summary:
        "Built daily in Claude Code with skills for Next.js, migrations, UI, and security review. The four production agents are versioned files, tested before every ship.",
      skills: [
        "nextjs-turbopack",
        "frontend-design",
        "ui-ux-pro-max",
        "database-migrations",
        "postgres-patterns",
        "api-design",
        "browser-qa",
        "tdd-workflow",
        "verification-loop",
        "security-review",
        "repo-scan",
      ],
    },
    imageGroups: [
      {
        label: "Tenant Workspace",
        description:
          "What business owners see: login, agents, leads, and bookings.",
        images: [
          "/octopulse/01-login.png",
          "/octopulse/02-register.png",
          "/octopulse/03-forgot-password.png",
          "/octopulse/04-reset-password.png",
          "/octopulse/05-dashboard.png",
          "/octopulse/06-overview.png",
          "/octopulse/07-agents.png",
          "/octopulse/08-catalog.png",
          "/octopulse/09-appointments.png",
          "/octopulse/10-contacts.png",
          "/octopulse/11-conversations.png",
          "/octopulse/12-leads.png",
          "/octopulse/13-ads.png",
          "/octopulse/14-analytics.png",
          "/octopulse/15-insights.png",
          "/octopulse/16-profile.png",
          "/octopulse/17-settings.png",
          "/octopulse/18-settings-billing.png",
          "/octopulse/19-settings-integrations-facebook.png",
        ],
      },
      {
        label: "Operator Console",
        description:
          "Admin-only view: cross-tenant pulse, kill switches, evals, webhook log, and audit trail.",
        images: [
          "/octopulse/01-operation-login.png",
          "/octopulse/02-operation-overview.png",
          "/octopulse/03-operation-tenants.png",
          "/octopulse/04-operation-tenant-detail.png",
          "/octopulse/05-operation-webhooks.png",
          "/octopulse/06-operation-evals.png",
          "/octopulse/07-operation-flags.png",
          "/octopulse/08-operation-audit.png",
        ],
      },
    ],
    featured: 4,
  },
  {
    slug: "maxicare-aria",
    title: "Maxicare Aria — Health Insurance AI Agent",
    type: "automation",
    shortDescription:
      "AI agent that answers Facebook DMs, finds accredited doctors, and files leads for a Maxicare + Manulife brokerage.",
    thumbnail: "/maxicare-aria/01-fb-lead-notify.png",
    thumbnailWidth: 1920,
    thumbnailHeight: 1080,
    images: [
      "/maxicare-aria/01-fb-lead-notify.png",
      "/maxicare-aria/02-submit-lead-notify.png",
      "/maxicare-aria/03-kb-ingestion.png",
      "/maxicare-aria/04-lab-followup-cron.png",
      "/maxicare-aria/05-find-doctor.png",
    ],
    tags: ["AI Agent", "Supabase Vector", "Meta Graph API", "Postgres", "Gmail"],
    year: 2026,
    nodes: 32,
    problem:
      "A Maxicare + Manulife brokerage lost Facebook inquiries after hours. Its agents retyped plan explainers, searched a 5,000-row doctor spreadsheet, and forgot Stage-3 lab follow-ups. Missed replies meant lost commissions.",
    solution:
      "Built Aria in n8n. The core agent answers Messenger DMs from a Supabase pgvector knowledge base. Two tools find accredited doctors and email lead packets to agents. The broker adds policy PDFs through an upload form. A daily cron sends Stage-3 lab follow-ups.",
    results: [
      "Every Facebook DM answered in under 1 second, 24/7, in English or Tagalog",
      "Doctor lookup cut from 3-5 minutes to under 200 ms",
      "Zero forgotten Stage-3 lab follow-ups since the cron shipped",
    ],
    techStack: [
      "n8n",
      "OpenAI (Chat + Embeddings)",
      "Supabase pgvector",
      "Postgres Chat Memory",
      "Meta Graph API (FB Messenger)",
      "Gmail OAuth2",
      "Cron Schedule (Asia/Manila)",
      "AI Agent with Tools",
    ],
    featured: 1,
    claudeCode: {
      summary:
        "The n8n-workflow-architect agent scaffolded all five workflows in Claude Code. n8n-validation-expert checked tool schemas and webhook verification before deploy. postgres-patterns tuned pgvector retrieval.",
      agents: ["n8n-workflow-architect"],
      skills: [
        "n8n-auto-build",
        "n8n-workflow-patterns",
        "n8n-node-configuration",
        "n8n-validation-expert",
        "n8n-expression-syntax",
        "postgres-patterns",
      ],
      mcps: ["n8n-mcp-tools"],
    },
    imageGroups: [
      {
        label: "Aria Core — FB Webhook → AI Agent → Reply",
        description:
          "Verifies the Meta webhook, runs the AI agent, and sends the reply.",
        images: ["/maxicare-aria/01-fb-lead-notify.png"],
      },
      {
        label: "Submit Lead — Tool Workflow",
        description:
          "Saves the lead, emails the agent, and sends the patient's application form.",
        images: ["/maxicare-aria/02-submit-lead-notify.png"],
      },
      {
        label: "KB Ingestion — Drag-and-Drop Policy PDFs",
        description:
          "Chunks uploaded policy PDFs, embeds them, and stores them in Supabase.",
        images: ["/maxicare-aria/03-kb-ingestion.png"],
      },
      {
        label: "Stage-3 Lab-Result Follow-up — Daily 10 AM MNL Cron",
        description:
          "Sends eligible Stage-3 leads a Facebook DM and emails Ops a summary.",
        images: ["/maxicare-aria/04-lab-followup-cron.png"],
      },
      {
        label: "Find Doctor — Accredited-Physician Tool",
        description:
          "Agent tool that queries the accredited-physician registry in Postgres.",
        images: ["/maxicare-aria/05-find-doctor.png"],
      },
    ],
  },
  {
    slug: "ai-property-inspection",
    title: "AI Property Inspection Platform",
    type: "web",
    shortDescription:
      "Rental inspections on a guided phone camera. AI marks damage live and builds the condition report.",
    thumbnail: "",
    images: [],
    tags: ["AI Vision", "FastAPI", "Next.js", "Expo"],
    year: 2026,
    status: "Beta · launch planned for early 2027",
    role: "Built v1 solo, then one of three developers",
    problem:
      "Move-in and move-out inspections are slow and manual. When a tenant disputes damage, the manager has little photo evidence to back the claim.",
    solution:
      "Tenants or inspectors walk the property with a guided phone camera. A custom detector and a vision model mark damage on screen and capture the evidence. Managers review inspections, maintenance, and disputes in a web console. Owners and contractors get their own portals.",
    results: [
      "Built the first full version solo in 6 weeks",
      "Custom damage detector trained on 12,522 images across 8 damage classes",
      "Damage boxes in about 30 ms per frame, with a full AI scan every 4–5 s",
      "In beta with testers, with launch planned for early 2027",
    ],
    techStack: [
      "Python + FastAPI",
      "Redis (arq worker)",
      "Supabase (Postgres, Auth, Storage)",
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Expo React Native",
      "RF-DETR (custom detector)",
      "Qwen vision via OpenRouter",
      "Docker",
    ],
    claudeCode: {
      summary:
        "Built with Claude Code as a pair programmer. 1,063 of the 1,216 commits in the first version are co-authored with Claude.",
    },
  },
  {
    slug: "rallyo",
    title: "Rallyo — Pickleball Community Platform",
    type: "web",
    shortDescription:
      "Davao City pickleball site where hosts run open plays, tournaments, and court shares, and players join, check in, and see results.",
    thumbnail: "/rallyo/01-home.jpg",
    images: [
      "/rallyo/01-home.jpg",
      "/rallyo/02-court.png",
      "/rallyo/03-host-desk.png",
      "/rallyo/04-map.jpg",
      "/rallyo/05-pricing.png",
      "/rallyo/06-partners.png",
    ],
    tags: ["Next.js 16", "Prisma", "PostgreSQL", "Playwright"],
    year: 2026,
    liveUrl: "https://rallyo.ph",
    status: "Pre-launch",
    role: "Solo developer: design, build, testing",
    problem:
      "Running a pickleball night means juggling sign-ups, payments, check-in, the court queue, and scores. Players also need one place to find games and courts near them.",
    solution:
      "Built one site for the whole event day. Players get a Player ID with email-code sign-in, find games and courts on a map, and join. Hosts create events, approve players, take GCash or cash, run the court queue from a host desk, and publish results. Tournaments get a console and a phone page for court scorers.",
    results: [
      "4,420 unit and database tests plus 895 browser tests passing",
      "268 screens checked for accessibility, with no serious issues",
      "43 pages and 19 API routes on 38 database models",
      "1,012 commits in 3 months, built solo",
    ],
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Prisma",
      "PostgreSQL 16 (Neon)",
      "Vercel",
      "Resend",
      "MapTiler",
      "Sentry",
      "Vitest",
      "Playwright",
      "axe-core",
    ],
  },
  {
    slug: "marketing-agent-platform",
    title: "Marketing Agent Platform",
    type: "web",
    shortDescription:
      "A console to build, test, and ship marketing AI agents, and a workspace where marketers brief them and make ads.",
    thumbnail: "",
    images: [],
    tags: ["AI Agents", "Node.js", "PostgreSQL", "OpenRouter"],
    year: 2026,
    status: "In production",
    role: "Main developer since day one (Jul 2026)",
    problem:
      "A small marketing team needs copy, briefs, and ad creatives without waiting on a developer. Agents still in testing must never reach live accounts.",
    solution:
      "Built a console to create agents, test them, and promote them from dev to beta to production. It shows the fleet, a trace timeline, failure triage, and run comparisons, updated live. Marketers get a plain workspace: brief an agent, generate on-brand image and video ads, keep approved files in a library, and schedule posts.",
    results: [
      "7 AI agents in production, from strategy to ad video",
      "About 5,200 automated tests; every pull request is tested and staging deploys itself",
      "Image ads in 4:5, 9:16, and 1:1",
      "251 releases since July 2026",
    ],
    techStack: [
      "Node 24 + TypeScript",
      "PostgreSQL",
      "Vanilla JS (JSDoc-checked)",
      "OpenClaw agent runtime",
      "OpenRouter (Gemini 2.5 Flash, GPT Image)",
      "Kling, Seedance, Veo (video)",
      "n8n",
      "MCP",
      "GitHub Actions",
    ],
    claudeCode: {
      summary:
        "Agent-driven development: I direct Claude Code, review every change, and ship. Nearly all of the 2,855 commits were written this way.",
    },
  },
  {
    slug: "praise-apostolic",
    title: "Praise Apostolic Pentecostals",
    type: "web",
    shortDescription:
      "Church website with service times, sermons, events, ministries, and online giving, plus an admin dashboard for staff.",
    thumbnail: "/praise-apostolic/01-home.jpg",
    images: [
      "/praise-apostolic/01-home.jpg",
      "/praise-apostolic/02-about.jpg",
      "/praise-apostolic/03-service-info.jpg",
      "/praise-apostolic/04-ministries.png",
      "/praise-apostolic/05-connect.png",
      "/praise-apostolic/06-give.png",
    ],
    tags: ["React", "NestJS", "MySQL", "Tailwind CSS"],
    year: 2026,
    liveUrl: "https://praise-apostolic.vercel.app",
    role: "Designer + Developer",
    problem:
      "A Pasig City church needed one site for visitors and members: service times, directions, sermons, events, and ways to give. Staff needed to update it without a developer.",
    solution:
      "Designed and built a nine-page React site with a NestJS and MySQL backend. Staff sign in to an admin dashboard to post sermons, events, ministries, pastors, and photo albums. Visitors can plan a visit, ask for counseling, or join a Bible study from the Connect page.",
    results: [
      "Nine public pages, from service times with a map to online giving",
      "Admin dashboard with sign-in for sermons, events, ministries, pastors, and photos",
      "Visits, counseling, and Bible study requests start from one Connect page",
    ],
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS 4",
      "Motion",
      "React Router",
      "NestJS",
      "TypeORM",
      "MySQL",
      "JWT auth (Passport)",
    ],
  },
  {
    slug: "marketing-ops-automation",
    title: "Marketing Ops Follow-ups & Morning Brief",
    type: "automation",
    shortDescription:
      "ClickUp rules and an n8n workflow that chase task owners and send the marketing lead one brief each morning.",
    thumbnail: "",
    images: [],
    tags: ["n8n", "ClickUp", "Docker", "Telegram"],
    year: 2026,
    nodes: 15,
    status: "In production since Dec 2026",
    role: "Owner: design, build, tests, deploy",
    problem:
      "The marketing lead kept chasing people for updates. 21 of 24 open tasks had no due date, and 10 had no owner.",
    solution:
      "Set up the ClickUp workspace with fields, views, an intake form, and rules that remind owners about due dates and go-lives. An n8n workflow sends the lead one message each weekday morning with only what needs them: going live soon, missed, overdue, waiting on them, or missing an owner or date.",
    results: [
      "One morning brief instead of chasing people for updates",
      "63 unit tests, and 7 paths tested live before launch",
      "Scheduled run finishes in 1.8 s",
      "Hosted n8n with a local standby and a one-command switch-over",
    ],
    techStack: [
      "n8n 2.x",
      "ClickUp API + Automations",
      "ClickUp Forms",
      "Node.js",
      "Docker Compose",
      "Dokploy",
      "PostgreSQL",
      "Telegram (error alerts)",
    ],
  },
  {
    slug: "zappify-funnel",
    title: "Zappify Sales Funnel",
    type: "web",
    shortDescription:
      "One-page sales funnel for a done-for-you automation service. Every sign-up goes straight to GoHighLevel.",
    thumbnail: "/zappify/01-hero.jpg",
    images: [
      "/zappify/01-hero.jpg",
      "/zappify/02-pain-gap.png",
      "/zappify/03-value-stack.png",
      "/zappify/04-faq.png",
    ],
    tags: ["React", "Tailwind CSS", "GoHighLevel", "Motion"],
    year: 2026,
    liveUrl: "https://zappify-sales-funnel.vercel.app",
    role: "Designer + Developer",
    problem:
      "Zappify sells a done-for-you automation setup with a free first month. It needed a page that explains the offer and turns visitors into leads.",
    solution:
      "Designed and built a one-page funnel. It walks through the problem, an 8-day setup roadmap, the value stack, a guarantee, and an FAQ. The lead form posts straight to a GoHighLevel webhook. A countdown and a sticky footer keep the call to action in view.",
    results: [
      "Sign-ups land in GoHighLevel through a webhook, ready for follow-up",
      "Offer, roadmap, guarantee, and FAQ on one page",
      "Countdown and sticky call-to-action bar keep the offer in view",
    ],
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS 4", "Motion", "GoHighLevel webhook", "Vercel"],
  },
  {
    slug: "automation-discovery-worksheet",
    title: "Automation Discovery Worksheet",
    type: "web",
    shortDescription:
      "No-login form where staff map their repetitive work, with autosave, resume links, and Word export.",
    thumbnail: "",
    images: [],
    tags: ["Cloudflare Workers", "D1", "Vanilla JS"],
    year: 2026,
    status: "Live",
    role: "Built with Claude Code and deployed",
    problem:
      "Discovery ran on a Google Form. Answers came back loose and hard to compare, so it was hard to decide what to automate first.",
    solution:
      "Built a single-page form with no login. Staff describe repetitive work across 9 task areas, then list ideas, a top five, and constraints. It saves on every change and to the server every 30 s, gives a link to resume later, and exports each submission to Word in the printed worksheet's layout.",
    results: [
      "Its answers set the team's automation priorities",
      "Under 100 KB with no build step, on Cloudflare's edge",
      "Each submission exports to Word in the worksheet's layout",
      "IP addresses are stored only as salted hashes",
    ],
    techStack: ["Cloudflare Workers", "Cloudflare D1", "Vanilla JS", "docx.js", "JSZip"],
  },
  {
    slug: "claude-video-studio",
    title: "Claude Video Studio",
    type: "tool",
    shortDescription:
      "Marketing videos as code. Claude turns a brief into Remotion settings, and one script renders every format.",
    thumbnail: "",
    images: [],
    tags: ["Remotion", "Claude Code", "FFmpeg", "TypeScript"],
    year: 2026,
    repoUrl: "https://github.com/Justeneeee2004/claude-video-studio",
    role: "Solo developer",
    problem:
      "A screenshot-slideshow video workflow broke when its tool stopped working. The replacement had to render the same video every time.",
    solution:
      "Built a Remotion project driven by Claude Code skills. You fill in a brief, Claude turns it into typed settings, and you preview it in Remotion Studio. One script renders 16:9, 9:16, and 1:1, and a QA script checks the output.",
    results: [
      "One brief renders in 16:9, 9:16, and 1:1",
      "79 compositions, including a 62-second Rallyo reel and an 8-card carousel",
      "Captions from Whisper, final passes with FFmpeg",
    ],
    techStack: ["Remotion 4", "React 19", "TypeScript", "Zod", "Whisper", "FFmpeg", "PowerShell"],
    claudeCode: {
      summary:
        "Claude Code runs the pipeline. Skills turn a brief into typed props, and 12 official Remotion skills guide the scenes.",
    },
  },
  {
    slug: "claude-code-setup",
    title: "Claude Code Setup",
    type: "tool",
    shortDescription:
      "My full Claude Code environment in one repo, rebuilt on any machine by one installer.",
    thumbnail: "",
    images: [],
    tags: ["Claude Code", "MCP", "Bash", "PowerShell"],
    year: 2026,
    repoUrl: "https://github.com/Justeneeee2004/claude-code-setup",
    role: "Author",
    problem:
      "Rebuilding a heavily customized Claude Code setup by hand is slow, and copying config files around risks leaking keys.",
    solution:
      "Packed skills, plugins, subagents, commands, hooks, and MCP servers into one repo. One installer, for Bash or PowerShell, backs up first and never overwrites settings.json. A Node generator lists everything and blanks out any key, token, or password.",
    results: [
      "53 skills, 13 plugins, 8 subagents, one installer",
      "9 MCP servers across 4 scopes",
      "Keys, tokens, and passwords blanked out before anything is shared",
    ],
    techStack: ["Claude Code", "Node.js", "Bash", "PowerShell", "MCP"],
  },
  {
    slug: "claude-account-switch",
    title: "Claude Code Account Switch & Usage Bar",
    type: "tool",
    shortDescription:
      "A /switch command that changes Claude accounts mid-conversation, and a status line with live usage bars.",
    thumbnail: "",
    images: [],
    tags: ["Claude Code", "Node.js", "CLI"],
    year: 2026,
    role: "Extended a teammate's multi-account launcher",
    problem:
      "Working across several Claude accounts, I needed to change accounts without restarting a conversation, and to see how much of each usage limit was left.",
    solution:
      "Added a /switch command that moves the current conversation to another account. Rebuilt the status line to show the model, context, git branch, the active account, and 5-hour and 7-day usage bars with reset times.",
    results: [
      "Switch accounts without leaving the conversation",
      "Usage limits and reset times always in view",
      "In daily use across 4 Claude accounts",
    ],
    techStack: ["Node.js", "Bash", "Windows batch", "claude-powerline"],
  },
  {
    slug: "ai-receptionist",
    title: "AI Receptionist + Lead Qualification System",
    type: "automation",
    shortDescription:
      "24/7 AI receptionist that scores a business's leads in seconds, then calls, texts, or nurtures them.",
    thumbnail: "/ai-receptionist.png",
    thumbnailWidth: 1703,
    thumbnailHeight: 699,
    images: ["/ai-receptionist.png"],
    tags: ["AI Agent", "Vapi", "Twilio", "Google Sheets"],
    year: 2025,
    nodes: 15,
    problem:
      "The business lost leads to slow manual qualification. Leads piled up from several sources with no scoring or follow-up.",
    solution:
      "Built an n8n webhook flow. Gemini 2.0 Flash scores each lead 0-100. HOT leads (70+) get an instant Vapi voice call and a Google Calendar booking. WARM leads (40-69) get a Twilio SMS. COLD leads go to nurture. Everything logs to Google Sheets.",
    results: [
      "100% of leads qualified within seconds, 24/7",
      "Hot leads get an AI voice call instantly, with no human delay",
      "Lead conversion rose 45% with scoring-based routing",
    ],
    techStack: ["n8n", "Google Gemini 2.0 Flash", "Vapi AI Voice", "Twilio SMS", "Google Calendar", "Google Sheets", "Webhook"],
    featured: 2,
    claudeCode: {
      summary:
        "Built end-to-end in Claude Code. The n8n-workflow-architect agent scaffolded the workflow, Sonnet helped iterate the scoring prompt, and the n8n MCP wired credentials.",
      agents: ["n8n-workflow-architect"],
      skills: ["n8n-auto-build", "n8n-node-configuration", "n8n-validation-expert", "n8n-expression-syntax"],
      mcps: ["n8n-mcp-tools"],
    },
  },
  {
    slug: "ai-call-followup",
    title: "AI Call Follow-Up & Scheduling System",
    type: "automation",
    shortDescription:
      "Automated AI voice calls for sales follow-ups, with retries, calendar booking, and email confirmations.",
    thumbnail: "/auto-call-followup.png",
    thumbnailWidth: 1099,
    thumbnailHeight: 733,
    images: ["/auto-call-followup.png"],
    tags: ["Vapi AI", "Google Calendar", "Gmail", "Schedule"],
    year: 2025,
    nodes: 18,
    problem:
      "Reps missed follow-up calls and lost track of retries. Confirmations went out by hand, which led to no-shows and lost deals.",
    solution:
      "Built two flows. One runs every 10 minutes, scans a Google Sheet for leads, and starts Vapi voice calls. The other handles results: confirmed bookings go to Google Calendar, and the lead and admin get an email. No-answers retry next day at 10 AM.",
    results: [
      "Zero missed follow-up calls. Every lead gets contacted.",
      "No-show rate down 40% with calendar sync and email confirmations",
      "AI handles 50+ calls per hour. Reps no longer dial by hand.",
    ],
    techStack: ["n8n", "Vapi AI Voice", "Google Calendar", "Gmail", "Google Sheets", "Cron Schedule", "Webhook"],
    featured: 3,
    claudeCode: {
      summary:
        "Designed the cron scanner and webhook callback flows in Claude Code. The n8n-workflow-architect agent generated the Vapi tool schema and retry logic.",
      agents: ["n8n-workflow-architect"],
      skills: ["n8n-auto-build", "n8n-workflow-patterns", "n8n-validation-expert", "n8n-expression-syntax"],
      mcps: ["n8n-mcp-tools"],
    },
  },
  {
    slug: "bigboss-buffet",
    title: "BigBoss Buffet",
    type: "web",
    shortDescription:
      "Website for an eat-all-you-can buffet in Panabo City, with the menu, prices, a gallery, and table bookings sent to WhatsApp.",
    thumbnail: "/bigboss-buffet/01-home.jpg",
    images: [
      "/bigboss-buffet/01-home.jpg",
      "/bigboss-buffet/02-menu.jpg",
      "/bigboss-buffet/03-reservations.png",
      "/bigboss-buffet/04-gallery.jpg",
      "/bigboss-buffet/05-about.jpg",
      "/bigboss-buffet/06-contact.png",
    ],
    tags: ["React", "Vite", "Framer Motion", "WhatsApp"],
    year: 2025,
    liveUrl: "https://bigboss-buffet.vercel.app",
    role: "Designer + Developer",
    problem: "BigBoss Buffet needed one place online for its menu, prices, opening hours, and table bookings.",
    solution:
      "Designed and built a six-page site: home, menu, reservations, gallery, about, and contact. The menu shows prices for adults and kids and filters dishes by category. The booking and contact forms open WhatsApp with the details filled in, so requests go straight to the staff.",
    results: [
      "Table bookings reach WhatsApp with date, time, and party size filled in",
      "Prices up front: ₱399 adults, ₱199 kids, free under 3 ft",
      "Six pages with a map, opening hours, and guest reviews",
    ],
    techStack: [
      "React",
      "TypeScript",
      "Vite",
      "React Router",
      "Framer Motion",
      "Google Maps embed",
      "WhatsApp click-to-chat",
      "Vercel",
    ],
  },
  {
    slug: "allys-buffet",
    title: "Ally's Buffet & Grill",
    type: "web",
    shortDescription:
      "Website for a Panabo City buffet restaurant with table reservations, menu, gallery, and event booking.",
    thumbnail: "/allys-buffet.png",
    images: [
      "/allys-buffet.png",
      "/allys-menu.png",
      "/allys-gallery.png",
      "/allys-events.png",
      "/allys-location.png",
      "/allys-reservation.png",
    ],
    tags: ["Next.js", "React", "Tailwind CSS", "Vercel"],
    year: 2025,
    liveUrl: "https://allys-buffet.vercel.app",
    role: "Designer + Developer",
    problem:
      "Ally's Buffet & Grill in Panabo City needed a premium website with online reservations.",
    solution:
      "Designed and built a dark, gold-accented site. It has table reservations with time slots and guest count, a group booking flow for events, the full menu, a photo gallery, and Google Maps with parking info.",
    results: [
      "Main booking channel: 60% of reservations now arrive online",
      "More walk-ins from diners who find the menu and gallery online",
      "More group event inquiries through the event booking flow",
    ],
    techStack: ["Next.js", "React", "Tailwind CSS", "Vercel", "Google Maps API"],
  },
  {
    slug: "napmi",
    title: "North American Pilates (NAPMI)",
    type: "web",
    shortDescription:
      "Website for an international Pilates certification institute, with standards, a global instructor registry, and an inquiry form.",
    thumbnail: "/napmi-hero.png",
    images: [
      "/napmi-hero.png",
      "/napmi-about.png",
      "/napmi-standards.png",
      "/napmi-contact.png",
      "/napmi-footer.png",
    ],
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    year: 2025,
    liveUrl: "https://napmi-website.vercel.app",
    role: "Designer + Developer",
    problem:
      "NAPMI needed a website that showed academic authority and credibility as an international Pilates certification body.",
    solution:
      "Built an institutional site with classical typography and warm, earthy colors. It covers certification pathways, methods (Classical Pilates, STOTT, BASI), a global instructor registry with a world map, accreditation (NPCP, PMA, STOTT), an inquiry form, and WhatsApp support.",
    results: [
      "Inquiry submissions up 150% after launch",
      "Prospective instructors applied from California, Eastern Europe, Maldives, Singapore, and the Philippines",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Crisp Chat"],
  },
  {
    slug: "lead-researcher-sdr",
    title: "Autonomous Lead Researcher & SDR Agent",
    type: "automation",
    shortDescription:
      "AI agent that researches prospects for sales reps, finds decision makers, and suggests outreach angles.",
    thumbnail: "/auto-lead-researcher.png",
    thumbnailWidth: 1407,
    thumbnailHeight: 723,
    images: ["/auto-lead-researcher.png"],
    tags: ["AI Agent", "OpenAI", "SerpAPI", "Google Sheets"],
    year: 2025,
    nodes: 7,
    problem:
      "Sales reps spent 30+ minutes researching each prospect by hand: company info, decision makers on LinkedIn, and a personal outreach message.",
    solution:
      "Built an AI SDR agent in n8n. It reads company names from a Google Sheet and runs 3-4 Google searches per company. It picks the best decision maker for the company's size, suggests an outreach angle, and writes results back to the sheet.",
    results: [
      "Research time cut from 30 minutes to under 60 seconds per company",
      "Sales team processes 50+ companies per hour instead of 2",
    ],
    techStack: ["n8n", "OpenAI GPT-4", "SerpAPI", "Google Sheets", "AI Agent with Memory & Tools"],
    claudeCode: {
      summary:
        "Designed the search tools and agent prompt in Claude Code with the n8n-workflow-architect agent. n8n-validation-expert checked tool schemas before deploy.",
      agents: ["n8n-workflow-architect"],
      skills: ["n8n-auto-build", "n8n-validation-expert", "n8n-workflow-patterns"],
      mcps: ["n8n-mcp-tools"],
    },
  },
  {
    slug: "social-media-lead-capture",
    title: "Social Media Lead Capture System",
    type: "automation",
    shortDescription:
      "Lead capture for sales teams: catches buying-intent social comments, replies publicly, sends a DM, and logs the lead.",
    thumbnail: "/auto-social-lead.png",
    thumbnailWidth: 1431,
    thumbnailHeight: 601,
    images: ["/auto-social-lead.png"],
    tags: ["Facebook API", "AI Agent", "Slack", "Webhook"],
    year: 2025,
    nodes: 11,
    problem:
      "Customers commented 'How much is this?' on social posts. The team replied too slowly and lost those leads to competitors.",
    solution:
      "Built a webhook flow that reads Facebook and Instagram comments. An AI intent analyzer flags buying signals. The system replies on the post, DMs the commenter, logs the lead to Google Sheets, and alerts sales in Slack.",
    results: [
      "Every buying-intent comment answered in under 30 seconds",
      "Social media lead capture up 300%",
    ],
    techStack: ["n8n", "OpenAI", "Facebook Graph API", "Google Sheets", "Slack", "Webhook"],
    claudeCode: {
      summary:
        "Built with Claude Code. The n8n-workflow-architect agent generated the comment-to-DM funnel. n8n-expression-syntax caught typing bugs before deploy.",
      agents: ["n8n-workflow-architect"],
      skills: ["n8n-auto-build", "n8n-expression-syntax", "n8n-node-configuration"],
      mcps: ["n8n-mcp-tools"],
    },
  },
  {
    slug: "ai-sales-followup",
    title: "AI Sales Follow-Up Engine",
    type: "automation",
    shortDescription:
      "AI-personalized 7-day email sequence that nurtures a sales team's leads and stops when they reply.",
    thumbnail: "/auto-sales-followup.png",
    thumbnailWidth: 1679,
    thumbnailHeight: 545,
    images: ["/auto-sales-followup.png"],
    tags: ["AI Agent", "Gmail", "Google Sheets", "Slack"],
    year: 2025,
    nodes: 16,
    problem:
      "Follow-ups were inconsistent. Reps forgot them, sent generic templates, and could not track which lead got which email.",
    solution:
      "Built a webhook-triggered drip engine. When a qualified lead enters, AI writes 4 personalized emails using the lead's name, company, and interest. They go out on days 1, 3, 5, and 7. A reply stops the sequence.",
    results: [
      "Follow-up consistency went from 40% to 100%",
      "Open rates up 35% with AI-personalized subject lines",
      "Pipeline velocity up 28% with structured nurture timing",
    ],
    techStack: ["n8n", "OpenAI", "Gmail OAuth2", "Google Sheets", "Slack", "Wait Nodes"],
    claudeCode: {
      summary:
        "Designed the 4-step sequence with Claude Code. Tested personalization prompts against an eval set. Tuned wait-node timing with n8n-workflow-patterns.",
      agents: ["n8n-workflow-architect"],
      skills: ["n8n-auto-build", "n8n-workflow-patterns", "n8n-expression-syntax"],
      mcps: ["n8n-mcp-tools"],
    },
  },
  {
    slug: "competitor-intel",
    title: "Competitor & Market Intelligence Automation",
    type: "automation",
    shortDescription:
      "Daily competitor-website scan that sends leadership an AI intel report in Slack and email.",
    thumbnail: "/auto-competitor-intel.png",
    thumbnailWidth: 1689,
    thumbnailHeight: 628,
    images: ["/auto-competitor-intel.png"],
    tags: ["Schedule", "AI Agent", "Slack", "Gmail"],
    year: 2025,
    nodes: 12,
    problem:
      "Leadership had no system for tracking competitors. Manual checks were sporadic and slow, so the team kept reacting instead of anticipating.",
    solution:
      "Built a daily 9 AM pipeline. It fetches each competitor's site, pricing, and blog pages and strips them to clean text. An AI market-analyst agent writes a structured report for Slack and email, and Google Sheets keeps the archive.",
    results: [
      "Competitor intel delivered daily at 9 AM with zero manual effort",
      "Leadership spots pricing, feature, and positioning changes within 24 hours",
    ],
    techStack: ["n8n", "OpenAI", "HTTP Request", "Google Sheets", "Slack", "Gmail", "Cron Schedule"],
    claudeCode: {
      summary:
        "Built the cron pipeline and HTML-to-text step in Claude Code. Tuned the market-analyst prompt on real competitor pages.",
      agents: ["n8n-workflow-architect"],
      skills: ["n8n-auto-build", "n8n-workflow-patterns", "n8n-validation-expert"],
      mcps: ["n8n-mcp-tools"],
    },
  },
  {
    slug: "ai-chatbot-sales",
    title: "AI Chatbot Sales Assistant",
    type: "automation",
    shortDescription:
      "24/7 AI sales chatbot for website, Messenger, and Instagram that qualifies leads and hands off to humans.",
    thumbnail: "/auto-chatbot-sales.png",
    thumbnailWidth: 1396,
    thumbnailHeight: 643,
    images: ["/auto-chatbot-sales.png"],
    tags: ["AI Agent", "Webhook", "Slack", "Google Sheets"],
    year: 2025,
    nodes: 13,
    problem:
      "Website and social inquiries went unanswered after hours. When staff did reply, repetitive questions ate the time meant for closing deals.",
    solution:
      "Built an AI sales assistant for web chat, Facebook Messenger, and Instagram. It keeps 15 messages of context, collects name, email, and phone, and detects buying intent. Leads go to Google Sheets and Slack. If a chat needs a human, it escalates in Slack.",
    results: [
      "24/7 sales coverage with no missed after-hours inquiries",
      "65% of common questions handled without a human",
      "Chat lead capture up 80% with natural info collection",
    ],
    techStack: ["n8n", "OpenAI", "Chat Memory", "Webhook", "Google Sheets", "Slack"],
    claudeCode: {
      summary:
        "Built the multi-channel agent with Claude Code. Tuned the memory window and intent detection with the n8n-workflow-architect agent.",
      agents: ["n8n-workflow-architect"],
      skills: ["n8n-auto-build", "n8n-node-configuration", "n8n-workflow-patterns"],
      mcps: ["n8n-mcp-tools"],
    },
  },
  {
    slug: "lead-qualification-crm",
    title: "AI Lead Qualification & Smart CRM Pipeline",
    type: "automation",
    shortDescription:
      "Scores every lead with AI and routes it into HubSpot so sales reps reach hot leads first.",
    thumbnail: "/auto-lead-qualification.png",
    thumbnailWidth: 1683,
    thumbnailHeight: 736,
    images: ["/auto-lead-qualification.png"],
    tags: ["AI Agent", "HubSpot", "Slack", "Google Sheets"],
    year: 2025,
    nodes: 11,
    problem:
      "The CRM treated every lead the same. Reps spent time on cold leads while hot prospects waited and went cold.",
    solution:
      "Built an AI qualifier that takes leads from any source by webhook. It scores each lead and upserts it into HubSpot with tags. HOT leads trigger urgent Slack alerts, WARM leads normal alerts, COLD leads go to nurture. Google Sheets keeps a backup.",
    results: [
      "Reps now spend 80% of their time on HOT leads, up from 30%",
      "High-value lead response time cut from hours to minutes",
    ],
    techStack: ["n8n", "OpenAI", "HubSpot CRM", "Slack", "Google Sheets", "Webhook"],
    claudeCode: {
      summary:
        "Built the scoring rubric and HubSpot upsert flow with Claude Code. The n8n-workflow-architect agent generated the routing branches.",
      agents: ["n8n-workflow-architect"],
      skills: ["n8n-auto-build", "n8n-validation-expert", "n8n-workflow-patterns"],
      mcps: ["n8n-mcp-tools"],
    },
  },
  {
    slug: "receipt-extractor",
    title: "Receipt Extractor AI Agent",
    type: "automation",
    shortDescription:
      "AI agent that reads receipt images and PDFs and logs date, vendor, items, and amounts to Google Sheets.",
    thumbnail: "/auto-receipt-extractor.png",
    thumbnailWidth: 1311,
    thumbnailHeight: 713,
    images: ["/auto-receipt-extractor.png"],
    tags: ["Gemini AI", "Google Sheets", "Webhook", "API"],
    year: 2025,
    nodes: 8,
    problem:
      "Staff typed receipt data into spreadsheets by hand. It took hours each week and caused errors.",
    solution:
      "Built a receipt extractor on Google Gemini 2.0 Flash. Users upload images or PDFs by webhook. The AI pulls date, vendor, totals, and line items with confidence scores. The flow normalizes and deduplicates the data, then saves it to Google Sheets.",
    results: [
      "Processing time cut from 5 minutes to 3 seconds per receipt",
      "Data accuracy 95%+, versus 80% with manual entry",
    ],
    techStack: ["n8n", "Google Gemini 2.0 Flash", "Google Sheets", "Webhook", "File Validation"],
    claudeCode: {
      summary:
        "Wrote the Gemini extraction prompt and ISO normalization rules with Claude Code. n8n-validation-expert checked the confidence-score schema.",
      agents: ["n8n-workflow-architect"],
      skills: ["n8n-auto-build", "n8n-validation-expert", "n8n-expression-syntax"],
      mcps: ["n8n-mcp-tools"],
    },
  },
];

export const getWorkBySlug = (slug: string): WorkDetail | undefined =>
  work.find((w) => w.slug === slug);

export const getAllSlugs = (): string[] => work.map((w) => w.slug);

export const getWorkByType = (type?: WorkType): WorkDetail[] =>
  type ? work.filter((w) => w.type === type) : work;

/** Featured projects in their overview order. */
export const getFeaturedWork = (): WorkDetail[] =>
  work.filter((w) => w.featured).sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));
