import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { PageHeader, Panel } from "@/components/ui/panel";
import { BookCallButton } from "@/components/contact/book-call-button";
import { ContactForm } from "@/components/contact/contact-form";
import { profile, socials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send Justene Selgas a message or book a 30-minute call.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Contact" description="Tell me what takes your team too long. I reply within 24 hours." />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <Panel title="Send a message">
          <ContactForm />
        </Panel>

        <div className="space-y-4">
          <Panel title="Book a call">
            <p className="mb-4 text-sm text-fg-muted">30 minutes. No pitch.</p>
            <BookCallButton className="w-full" />
          </Panel>

          <Panel title="Direct">
            <ul className="space-y-1">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-fg-muted transition-colors hover:bg-bg-muted hover:text-fg"
                >
                  <Mail size={16} className="text-accent" aria-hidden="true" />
                  {profile.email}
                </a>
              </li>
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-fg-muted transition-colors hover:bg-bg-muted hover:text-fg"
                  >
                    <BrandIcon name={s.icon} size={16} alt="" className={s.icon === "github" ? "dark:invert" : undefined} />
                    {s.label === "WhatsApp" ? `${profile.whatsapp} (WhatsApp)` : s.label}
                  </a>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </>
  );
}
