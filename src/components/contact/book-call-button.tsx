"use client";

import { ArrowUpRight } from "lucide-react";
import { Button, ButtonIcon, type ButtonProps } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { profile } from "@/lib/site";

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (opts: { url: string }) => void;
    };
  }
}

/** Opens the Calendly booking popup. Loads Calendly's script on first click. */
export function BookCallButton({
  className,
  variant = "primary",
  label = "Book a call",
}: {
  className?: string;
  variant?: ButtonProps["variant"];
  label?: string;
}) {
  function open() {
    const url = profile.calendly;
    if (window.Calendly?.initPopupWidget) {
      window.Calendly.initPopupWidget({ url });
      return;
    }
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://assets.calendly.com/assets/external/widget.css";
    document.head.appendChild(link);

    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    script.onload = () => window.Calendly?.initPopupWidget({ url });
    document.body.appendChild(script);
  }

  return (
    <Magnetic className={className}>
      <Button onClick={open} variant={variant} className="pr-1.5 pl-5">
        {label}
        <ButtonIcon>
          <ArrowUpRight size={15} strokeWidth={1.75} />
        </ButtonIcon>
      </Button>
    </Magnetic>
  );
}
