import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import FaqList from "@/components/FaqList";
import CertificationsBlock from "@/components/CertificationsBlock";
import {
  bookkeepingFaq,
  bookkeepingProcess,
  bookkeepingServices,
} from "@/data/bookkeeping";
import { bookingCta, bookingLink } from "@/data/contact";

/**
 * Public bookkeeping landing page (launched Dec 31, 2026 by executive
 * decision): linked from nav, footer, and services; in the sitemap.
 * Starting-from price ($300) is Fuaad's published rate.
 */
export const metadata: Metadata = {
  title: "Bookkeeping & QuickBooks Help - Fuaad Abdullah",
  description:
    "QuickBooks Online setup, cleanup, and monthly bookkeeping support for small businesses, starting from $300. Free consultation.",
  alternates: { canonical: "/bookkeeping" },
  openGraph: { url: "/bookkeeping", images: ["/opengraph-image"] },
  robots: { index: true, follow: true },
};

export default function BookkeepingPage(): React.JSX.Element {
  return (
    <section className="page-shell">
      <PageHeader label="Bookkeeping & QuickBooks" title="Books you can trust">
        <p>
          QuickBooks Online setup, cleanup, and monthly bookkeeping support
          for small businesses — scoped in writing, quoted fixed, starting
          from $300.
        </p>
      </PageHeader>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/contact" className="button button-primary">
          Free consultation
        </Link>
        <a
          href={bookingLink}
          target="_blank"
          rel="noopener noreferrer"
          className="button button-secondary"
          aria-label={`${bookingCta.shortLabel} (opens in a new tab)`}
        >
          {bookingCta.shortLabel}
        </a>
      </div>

      <section
        className="mt-14 border-t border-[var(--color-border)] pt-10"
        aria-labelledby="bookkeeping-services-heading"
      >
        <h2 id="bookkeeping-services-heading" className="section-title">
          What I can do for your books
        </h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {bookkeepingServices.map((service) => (
            <li key={service.title} className="surface p-6">
              <h3 className="text-lg font-semibold">{service.title}</h3>
              <p className="mt-2 leading-relaxed text-[var(--color-muted)]">
                {service.detail}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-[70ch] leading-relaxed text-[var(--color-muted)]">
          <span className="text-xs uppercase tracking-[0.15em] text-white/55">
            Starting from{" "}
          </span>
          <span className="text-2xl font-semibold text-[color:var(--color-accent)]">
            $300
          </span>
          <span className="mt-2 block">
            That covers a typical small setup or light cleanup. Anything
            heavier is quoted fixed against a written scope after a free
            review of the books — before any work starts, so there are no
            surprise invoices.
          </span>
        </p>
      </section>

      <section
        className="mt-16 border-t border-[var(--color-border)] pt-10"
        aria-labelledby="bookkeeping-credentials-heading"
      >
        <h2 id="bookkeeping-credentials-heading" className="section-title">
          Credentials, stated plainly
        </h2>
        <p className="mt-4 max-w-[70ch] leading-relaxed text-[var(--color-muted)]">
          I&apos;m Intuit-certified in QuickBooks and bookkeeping and I hold a
          PTIN. I&apos;m not a CPA, my certifications are recent (Nov 2026),
          and I have no paid tax seasons yet — you should know that before
          you hire me, not after.
        </p>
        <div className="mt-8">
          <CertificationsBlock showActuarial={false} />
        </div>
      </section>

      <section
        className="mt-16 border-t border-[var(--color-border)] pt-10"
        aria-labelledby="bookkeeping-process-heading"
      >
        <h2 id="bookkeeping-process-heading" className="section-title">
          How it works
        </h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {bookkeepingProcess.map((step, index) => (
            <li key={step.title} className="surface p-5">
              <p className="text-sm text-[var(--color-accent)]">
                Step {index + 1}
              </p>
              <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                {step.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section
        className="mt-16 border-t border-[var(--color-border)] pt-10"
        aria-labelledby="bookkeeping-faq-heading"
      >
        <h2 id="bookkeeping-faq-heading" className="section-title">
          Questions, answered straight
        </h2>
        <div className="mt-8">
          <FaqList items={bookkeepingFaq} />
        </div>
      </section>

      <section
        className="mt-16 border-t border-white/10 pt-16"
        aria-labelledby="bookkeeping-contact-heading"
      >
        <h2
          id="bookkeeping-contact-heading"
          className="text-2xl md:text-4xl font-semibold tracking-tight"
        >
          Start with a free consultation
        </h2>
        <p className="text-white/80 mt-2 mb-6">
          Tell me where your books stand. I&apos;ll reply with whether
          I&apos;m the right fit and what a scoped quote would look like —
          no charge for the conversation.
        </p>
        <div className="mb-6 flex flex-wrap gap-3">
          <Link href="/contact" className="button button-primary">
            Open contact page
          </Link>
          <a
            href={bookingLink}
            target="_blank"
            rel="noopener noreferrer"
            className="button button-secondary"
            aria-label={`${bookingCta.shortLabel} (opens in a new tab)`}
          >
            {bookingCta.shortLabel}
          </a>
        </div>
        <ContactForm />
      </section>
    </section>
  );
}
