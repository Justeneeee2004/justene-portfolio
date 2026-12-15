import {
  LayoutDashboard,
  FolderKanban,
  Clapperboard,
  Briefcase,
  Layers,
  TerminalSquare,
  BookOpen,
  Send,
  type LucideIcon,
} from "lucide-react";

export const profile = {
  name: "Justene Selgas",
  firstName: "Justene",
  role: "Software and Automation Systems Developer",
  specialty: "n8n & Claude AI Specialist",
  pitch: "I build AI agents, n8n automations and web apps that take repetitive work off your team.",
  location: "Davao City, Philippines",
  status: "Available for work",
  email: "justene.dev@gmail.com",
  whatsapp: "09638296973",
  photo: "/profile-v2.png",
  cv: "/Justene_Resume.pdf",
  calendly: "https://calendly.com/justeneselgas2004/30min",
};

export interface SocialLink {
  label: string;
  href: string;
  icon: string;
}

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/Justeneeee2004", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/justene-selgas-152052377/?skipRedirect=true",
    icon: "linkedin",
  },
  { label: "Facebook", href: "https://www.facebook.com/Just10AiAutomation/", icon: "facebook" },
  { label: "WhatsApp", href: "https://wa.me/639638296973", icon: "whatsapp" },
];

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const nav: NavItem[] = [
  { label: "Overview", href: "/", icon: LayoutDashboard },
  { label: "Work", href: "/work", icon: FolderKanban },
  { label: "Videos", href: "/videos", icon: Clapperboard },
  { label: "Experience", href: "/experience", icon: Briefcase },
  { label: "Skills", href: "/skills", icon: Layers },
  { label: "Toolkit", href: "/toolkit", icon: TerminalSquare },
  { label: "Articles", href: "/articles", icon: BookOpen },
  { label: "Contact", href: "/contact", icon: Send },
];

/** True when `href` is the current section (work detail pages count as Work). */
export function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
