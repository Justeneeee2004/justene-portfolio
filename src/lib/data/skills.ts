export interface SkillCategory {
  title: string;
  icon: string;
  skills: string[];
  primary?: boolean;
}

export const skillCategories: SkillCategory[] = [
  {
    title: "AI & Claude Code",
    icon: "claude",
    primary: true,
    skills: [
      "Claude Code",
      "MCP Servers",
      "Claude Plugins & Skills",
      "Prompt Engineering",
      "AI Agent Architecture",
      "Anthropic API",
      "OpenAI",
      "Google Gemini",
    ],
  },
  {
    title: "Automation",
    icon: "n8n",
    skills: [
      "n8n (Advanced)",
      "GoHighLevel",
      "Make",
      "Zapier",
      "Webhooks",
      "REST APIs",
      "Vapi Voice AI",
      "Twilio SMS",
    ],
  },
  {
    title: "Frontend",
    icon: "react",
    skills: ["React 19", "Next.js 16", "TypeScript", "Tailwind CSS 4", "shadcn/ui", "Framer Motion"],
  },
  {
    title: "Backend & Data",
    icon: "postgresql",
    skills: ["Node.js", "Express", "Server Actions", "PostgreSQL", "Supabase", "MongoDB", "Prisma", "Zod"],
  },
  {
    title: "Integrations",
    icon: "slack",
    skills: ["Google Workspace", "Slack", "HubSpot", "Stripe", "Resend", "Crisp", "SerpAPI"],
  },
  {
    title: "DevOps & Tools",
    icon: "github",
    skills: ["Git / GitHub", "Vercel", "Docker", "Turbopack", "Postman", "Figma"],
  },
];
