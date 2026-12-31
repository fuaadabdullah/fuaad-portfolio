import type { JSX } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { availability } from "@/data/credentials";

/**
 * Static availability strip shown on the home and profile pages.
 * Plain section with a heading and list — no animation, no dismiss
 * control, nothing that needs JavaScript to read.
 */
export default function AvailabilityBanner(): JSX.Element {
  return (
    <section
      className="surface mt-12 p-6 md:p-8"
      aria-labelledby="availability-heading"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 id="availability-heading" className="availability text-base font-semibold text-[var(--color-sand)]">
          {availability.heading}
        </h2>
        <p className="text-sm text-[var(--color-muted)]">{availability.summary}</p>
      </div>
      <ul className="mt-5 grid gap-5 md:grid-cols-2">
        {availability.lanes.map((lane) => (
          <li key={lane.title} className="border-t border-[var(--color-border)] pt-4">
            <p className="font-medium text-[var(--color-sand)]">{lane.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--color-muted)]">
              {lane.detail}
            </p>
          </li>
        ))}
      </ul>
      <Link href="/contact" className="text-link mt-5">
        Get in touch <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </section>
  );
}
