export interface ExperienceRole {
  slug: string;
  company: string;
  website?: string;
  title: string;
  location: string;
  remote: boolean;
  start: string;
  end: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export const experience: ExperienceRole[] = [
  {
    slug: "zappify",
    company: "Zappify.io",
    website: "https://zappify.io/",
    title: "GoHighLevel Automation Specialist & Strategic Operations Partner",
    location: "Davao City, Philippines",
    remote: true,
    start: "May 2024",
    end: "Feb 2026",
    summary:
      "Strategic partner to the CEO of a digital networking platform. Owned GoHighLevel + n8n automation for lead intake, customer success, and ops.",
    highlights: [
      "Cut manual admin work by ~95% with always-on workflows",
      "Built GoHighLevel lead intake and customer success pipelines, bridged into n8n by webhook",
      "Co-developed go-to-market strategy and led cross-functional teams to quarterly KPIs",
    ],
    stack: [
      "GoHighLevel (GHL)",
      "n8n",
      "Webhooks",
      "REST APIs",
      "Google Workspace",
      "Slack",
    ],
  },
  {
    slug: "propulseva",
    company: "PropulseVA.com",
    website: "https://propulseva.com/",
    title: "CRM Automation Specialist (GoHighLevel)",
    location: "Davao City, Philippines",
    remote: true,
    start: "Feb 2024",
    end: "Jan 2026",
    summary:
      "Built GoHighLevel CRM automation for coaches and agencies, from pipelines and funnels to reporting dashboards and SOPs.",
    highlights: [
      "Increased client sales by 10% with tighter lead-to-close automation",
      "Wrote SOPs and dashboards so clients ran the systems without hand-holding",
      "Connected GHL to Sheets, email, and SMS through webhooks and custom logic",
    ],
    stack: [
      "GoHighLevel (GHL)",
      "Funnel Builder",
      "Pipelines",
      "Webhooks",
      "Google Sheets",
      "SMS / Email automation",
    ],
  },
];

export const education = {
  school: "Davao Del Norte State College",
  degree: "Bachelor of Science in Information Technology",
  location: "Davao City, Philippines",
  graduation: "June 2025",
};
