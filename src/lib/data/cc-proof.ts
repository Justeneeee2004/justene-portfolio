export interface CCProofItem {
  slug: string;
  title: string;
  command: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  description: string;
  highlights: string[];
  link?: { label: string; url: string };
}

/**
 * Real, uncurated screenshots from my Claude Code CLI.
 * Captured 2026-05-06 on a Claude Max plan.
 * Numbers (sessions, tokens, streaks) are cumulative real usage.
 */
export const ccProof: CCProofItem[] = [
  {
    slug: "agents",
    title: "Custom subagent library",
    command: "/agents",
    image: "/cc-proof/agents.png",
    imageWidth: 1383,
    imageHeight: 800,
    description:
      "Eight subagents I wrote under ~/.claude/agents, each with its own system prompt, tool allow-list, and model. They run on every project.",
    highlights: [
      "n8n-workflow-architect · sonnet: turns briefs into validated n8n JSON",
      "automation-architect · opus: designs end-to-end automation systems",
      "code-quality-gatekeeper · sonnet: pre-commit quality gate",
    ],
    link: {
      label: "See toolkit repo →",
      url: "https://github.com/justeneselgas114-lab/claude-code-toolkit",
    },
  },
  {
    slug: "session-stats",
    title: "68 sessions, 11.9M tokens",
    command: "/cost · Stats",
    image: "/cc-proof/cost-stats.png",
    imageWidth: 1383,
    imageHeight: 800,
    description:
      "Real Claude Code activity from my account. Longest single session ran 14 days 7 hours. Daily use, not occasional.",
    highlights: [
      "Active days: 28 / 44",
      "Longest streak: 6 days",
      "Favorite model: Opus 4.7",
    ],
  },
  {
    slug: "session-status",
    title: "Opus 4.7 with 1M context",
    command: "/cost · Status",
    image: "/cc-proof/cost-status.png",
    imageWidth: 1383,
    imageHeight: 800,
    description:
      "My active Claude Code session, with layered settings from user, shared project, and local project config.",
    highlights: [
      "Version: 2.1.128",
      "Login: Claude Max",
      "MCP servers: 3 connected, 4 awaiting auth",
    ],
  },
  {
    slug: "plugins-mcp",
    title: "Plugins and MCP servers",
    command: "/plugin · /plugins",
    image: "/cc-proof/plugins-mcp.png",
    imageWidth: 1383,
    imageHeight: 800,
    description:
      "The skill-creator plugin is installed. n8n-mcp runs locally and powers every n8n case study in this portfolio.",
    highlights: [
      "n8n-mcp: connected locally, feeds the n8n-workflow-architect agent",
      "Supabase MCP: registered for the Octopulse data layer",
      "Gmail + Google Calendar MCPs: registered for client workflows",
    ],
    link: {
      label: "See full skills + MCP inventory →",
      url: "https://github.com/justeneselgas114-lab/claude-code-toolkit/blob/main/skills/README.md",
    },
  },
];
