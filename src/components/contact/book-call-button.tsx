"use client";

import { Calendar } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";

declare global {
  interface Window {
    Calendly?: {
      initPopupWidget: (opts: { url: string }) => void;
    };
  }
}

export function BookCallButton({
  className,
  size = "md",
}: {
  className?: string;
  size?: ButtonProps["size"];
}) {
  function open() {
    const url = "https://calendly.com/justeneselgas2004/30min";
    if (window.Calendly?.initPopupWidget) {
      window.Calendly.initPopupWidget({ url });
      return;
    }
    // First click — load script then open
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://assets.calendly.com/assets/external/widget.css";
    document.head.appendChild(link);

    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    script.onload = () => {
      window.Calendly?.initPopupWidget({ url });
    };
    document.body.appendChild(script);
  }

  return (
    <Button onClick={open} size={size} className={className}>
      <Calendar size={16} aria-hidden="true" />
      Book a call
    </Button>
  );
}
