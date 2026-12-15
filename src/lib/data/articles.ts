export interface Article {
  slug: string;
  title: string;
  source: string;
  sourceShort: string;
  url: string;
  date: string;
  category: "Strategy" | "Agentic AI" | "Productivity" | "Customer Experience" | "Implementation";
  summary: string;
  takeaway: string;
  featured?: boolean;
}

/**
 * Curated reading list: real articles from HBR, McKinsey, BCG, MIT Sloan
 * and Anthropic on how businesses grow with AI. URLs verified live May 2026.
 */
export const articles: Article[] = [
  {
    slug: "bcg-ai-leaders-revenue-growth",
    title: "AI Leaders Outpace Laggards with Double the Revenue Growth and 40% More Cost Savings",
    source: "Boston Consulting Group",
    sourceShort: "BCG",
    url: "https://www.bcg.com/press/30september2025-ai-leaders-outpace-laggards-revenue-growth-cost-savings",
    date: "Sep 30, 2025",
    category: "Strategy",
    summary:
      "BCG finds companies that scale AI across the business grow revenue 2x faster and cut costs 40% more than those still piloting.",
    takeaway:
      "Pilots don't move revenue. AI built into daily operations does.",
    featured: true,
  },
  {
    slug: "hbr-7-factors-ai-roi",
    title: "7 Factors That Drive Returns on AI Investments, According to a New Survey",
    source: "Harvard Business Review",
    sourceShort: "HBR",
    url: "https://hbr.org/2026/03/7-factors-that-drive-returns-on-ai-investments-according-to-a-new-survey",
    date: "Mar 2026",
    category: "Strategy",
    summary:
      "HBR looks at $37B of 2025 corporate AI spend and names seven factors behind real ROI, including workflow integration.",
    takeaway:
      "Returns go to teams that redesign the workflow first, then add the model.",
    featured: true,
  },
  {
    slug: "hbr-designing-agentic-ai",
    title: "Designing a Successful Agentic AI System",
    source: "Harvard Business Review",
    sourceShort: "HBR",
    url: "https://hbr.org/2025/10/designing-a-successful-agentic-ai-system",
    date: "Oct 2025",
    category: "Agentic AI",
    summary:
      "A practical framework for agents that finish real work: tool use, memory, evaluation, and where humans stay in the loop.",
    takeaway:
      "An agent is not a chatbot with extra steps. Octopulse follows this design discipline.",
  },
  {
    slug: "mckinsey-state-of-ai-2025",
    title: "The State of AI in 2025: Agents, Innovation, and Transformation",
    source: "McKinsey & Company",
    sourceShort: "McKinsey",
    url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai",
    date: "2025",
    category: "Strategy",
    summary:
      "McKinsey's annual AI report. 88% of companies use AI somewhere, but only the few with deep workflow integration see bottom-line impact.",
    takeaway:
      "Adoption is no longer the moat. Operationalization is.",
    featured: true,
  },
  {
    slug: "mckinsey-seizing-agentic-advantage",
    title: "Seizing the Agentic AI Advantage",
    source: "McKinsey & Company",
    sourceShort: "McKinsey",
    url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/seizing-the-agentic-ai-advantage",
    date: "2025",
    category: "Agentic AI",
    summary:
      "23% of organizations already scale agentic AI and 39% are experimenting. McKinsey covers the org and governance changes agents need first.",
    takeaway:
      "Agents work best when given a real job, not a feature flag.",
  },
  {
    slug: "mckinsey-agents-for-growth",
    title: "Agents for Growth: Turning AI Promise into Impact",
    source: "McKinsey & Company",
    sourceShort: "McKinsey",
    url: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights/agents-for-growth-turning-ai-promise-into-impact",
    date: "2025",
    category: "Agentic AI",
    summary:
      "In marketing and sales, agentic AI with tools and customer data raised outreach volume 25× and more than doubled click-through rates.",
    takeaway:
      "Octopulse uses this pattern: grounded agents beat manual reps at scale.",
    featured: true,
  },
  {
    slug: "mckinsey-agentic-customer-experience",
    title: "Agentic AI and the Future of Customer Experience",
    source: "McKinsey & Company",
    sourceShort: "McKinsey",
    url: "https://www.mckinsey.com/capabilities/operations/our-insights/the-future-of-customer-experience-embracing-agentic-ai",
    date: "2025",
    category: "Customer Experience",
    summary:
      "One enterprise automated 80% of customer requests, moved 50% of agent capacity to higher-value work, and raised CSAT to 4.8/5.",
    takeaway:
      "The bar moved from \"can the bot answer?\" to \"can it finish the job?\"",
  },
  {
    slug: "mit-sloan-agentic-ai-explained",
    title: "Agentic AI, Explained",
    source: "MIT Sloan",
    sourceShort: "MIT Sloan",
    url: "https://mitsloan.mit.edu/ideas-made-to-matter/agentic-ai-explained",
    date: "2025",
    category: "Agentic AI",
    summary:
      "A plain-English primer on what makes AI agentic: planning, tool use, observing, adjusting, repeating. Good to share with non-technical stakeholders.",
    takeaway:
      "If a client asks for a chatbot, send this first. Then pitch an agent.",
  },
  {
    slug: "anthropic-building-effective-agents",
    title: "Building Effective AI Agents",
    source: "Anthropic",
    sourceShort: "Anthropic",
    url: "https://www.anthropic.com/research/building-effective-agents",
    date: "2024",
    category: "Implementation",
    summary:
      "Anthropic's guide to building agents: prompt chains versus agentic loops, tool design, and when to keep humans in the loop.",
    takeaway:
      "Most \"agent\" projects should start as a prompt chain. It's why I don't over-engineer.",
    featured: true,
  },
  {
    slug: "anthropic-productivity-gains",
    title: "Estimating AI Productivity Gains from Claude Conversations",
    source: "Anthropic",
    sourceShort: "Anthropic",
    url: "https://www.anthropic.com/research/estimating-productivity-gains",
    date: "2025",
    category: "Productivity",
    summary:
      "Real Claude conversations show tasks of ~90 minutes finished ~80% faster. Anthropic projects 1.8% annual US labor productivity growth from current models.",
    takeaway:
      "When a client asks \"how much faster?\", send this. It's measured, not marketing.",
  },
  {
    slug: "anthropic-transforming-work",
    title: "How AI Is Transforming Work at Anthropic",
    source: "Anthropic",
    sourceShort: "Anthropic",
    url: "https://www.anthropic.com/research/how-ai-is-transforming-work-at-anthropic",
    date: "2025",
    category: "Productivity",
    summary:
      "Anthropic staff report using Claude in 60% of their work for a 50% productivity boost, 2-3× the prior year.",
    takeaway:
      "The team building Claude uses Claude this much. That's the proof point.",
  },
];

export const featuredArticles = (): Article[] =>
  articles.filter((a) => a.featured);

export const articlesByCategory = (): Record<string, Article[]> => {
  return articles.reduce<Record<string, Article[]>>((acc, a) => {
    (acc[a.category] ||= []).push(a);
    return acc;
  }, {});
};

export const getArticleBySlug = (slug: string): Article | undefined =>
  articles.find((a) => a.slug === slug);
