import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { BrandIcon } from "@/components/ui/brand-icon";
import { PageHeader, Panel } from "@/components/ui/panel";
import { BookCallButton } from "@/components/contact/book-call-button";
import { ContactForm } from "@/components/contact/contact-form";
import { profile, socials } from "@/lib/site";
import { rise } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact",
  description: "Send Justene Selgas a message or book a 30-minute call.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const direct = [
    { label: profile.email, href: `mailto:${profile.email}`, icon: null, external: false },
    ...socials.map((s) => ({
      label: s.label === "WhatsApp" ? `${profile.whatsapp} · WhatsApp` : s.label,
      href: s.href,
      icon: s.icon,
      external: true,
    })),
  ];

  return (
    <>
      <PageHeader
        href="/contact"
        eyebrow="Get in touch"
        title="Contact"
        description="Tell me what takes your team too long. I reply within 24 hours."
      />

      <div className="grid grid-cols-1 items-start gap-4 xl:grid-cols-12 xl:gap-5">
        <Panel label="Send a message" index={1} className="sm:p-8 xl:col-span-7">
          <ContactForm />
        </Panel>

        <div className="space-y-4 xl:col-span-5 xl:space-y-5">
          <section
            className="rise relative isolate overflow-hidden rounded-[22px] bg-feature p-7 text-feature-fg shadow-lift ring-1 ring-border"
            style={rise(2)}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-16 -z-10 h-64 w-64 rounded-full bg-accent/30 blur-3xl"
            />
            <p className="eyebrow text-feature-fg/55">Prefer to talk</p>
            <h2 className="mt-3 font-serif text-[1.9rem] leading-[1.1] tracking-[-0.02em]">Book a 30-minute call</h2>
            <p className="mt-2 text-[14px] text-feature-fg/65">No pitch. Pick a time that suits you.</p>
            <BookCallButton variant="accent" label="Pick a time" className="mt-6" />
          </section>

          <Panel label="Direct" index={3}>
            <ul className="-mx-2">
              {direct.map((d) => (
                <li key={d.href}>
                  <a
                    href={d.href}
                    {...(d.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-3 rounded-xl px-2 py-2.5 text-[14px] text-fg transition-colors hover:bg-bg-muted"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-bg ring-1 ring-border">
                      {d.icon ? (
                        <BrandIcon
                          name={d.icon}
                          size={14}
                          alt=""
                          className={d.icon === "github" ? "dark:invert" : undefined}
                        />
                      ) : (
                        <Mail size={14} strokeWidth={1.75} className="text-fg-muted" aria-hidden="true" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1 truncate">{d.label}</span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="text-fg-subtle transition-transform duration-300 ease-out-expo group-hover:-translate-y-px group-hover:translate-x-px group-hover:text-fg"
                    />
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
