import Image from "next/image";
import { profile } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Cut-out portrait on a soft tonal backdrop, fading into the surface below.
 * Fills its container, so the parent sets the size. Optional children sit on the fade.
 */
export function PortraitCover({
  className,
  eager,
  sizes = "320px",
  children,
}: {
  className?: string;
  /** Load at once with high priority: set it where the portrait is the first thing seen. */
  eager?: boolean;
  sizes?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={cn("relative isolate overflow-hidden", className)}>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(120%_90%_at_72%_12%,var(--cover-from),var(--cover-to)_72%)]"
      />
      <div
        aria-hidden="true"
        className="bg-grid-dots absolute inset-0 -z-10 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_65%)]"
      />
      <div className="absolute inset-x-0 top-3 bottom-0">
        <Image
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          className="object-cover object-top transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.035]"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-surface from-12% via-surface/80 to-transparent"
      />
      {children && <div className="absolute inset-x-0 bottom-0 px-5 pb-4">{children}</div>}
    </div>
  );
}
