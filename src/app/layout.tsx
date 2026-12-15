import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import { ThemeProvider } from "@/components/site/theme-provider";
import { env } from "@/lib/env";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: {
    default: "Justene Selgas — Software and Automation Systems Developer & Claude AI Specialist",
    template: "%s · Justene Selgas",
  },
  description:
    "Software and Automation Systems Developer, n8n Integrations Specialist, and Claude AI Specialist based in Davao City, Philippines. Building Claude-powered AI agents, n8n automations, and modern full-stack apps with Next.js + React.",
  keywords: [
    "Claude Code",
    "AI Specialist",
    "n8n",
    "Automation",
    "GoHighLevel",
    "Make",
    "Web Developer",
    "React",
    "Next.js",
    "Davao City",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: env.NEXT_PUBLIC_SITE_URL,
    siteName: "Justene Selgas",
    title: "Justene Selgas — Software and Automation Systems Developer & Claude AI Specialist",
    description:
      "Software and Automation Systems Developer, n8n Integrations Specialist, and Claude AI Specialist based in Davao City, Philippines.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Justene Selgas — Software and Automation Systems Developer & Claude AI Specialist",
    description:
      "Building Claude-powered AI agents, n8n automations, and Next.js apps from Davao City.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${fraunces.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-bg text-fg" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
        >
          Skip to content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
