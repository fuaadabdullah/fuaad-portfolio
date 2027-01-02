import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import RizzkCalculator from "@/components/RizzkCalculator";

/**
 * Native RIZZK demo (Dec 31, 2026 executive decision): the calculator now
 * lives on the portfolio instead of Streamlit/Hugging Face — same math as
 * the Python original (lib/rizzk.ts, parity-tested against rizzk_core.py).
 */
export const metadata: Metadata = {
  title: "RIZZK Calculator — Live Demo - Fuaad Abdullah",
  description:
    "Interactive position-sizing and risk/reward calculator for day traders: account risk, entry, stop loss, share count, and 1:1 / 2:1 targets. Not financial advice.",
  alternates: { canonical: "/tools/rizzk" },
  openGraph: { url: "/tools/rizzk", images: ["/opengraph-image"] },
  robots: { index: true, follow: true },
};

export default function RizzkDemoPage(): React.JSX.Element {
  return (
    <section className="page-shell">
      <PageHeader label="Live demo" title="RIZZK Calculator">
        <p>
          Refined risk, raw edge: position sizing for traders who know their
          RIZZ. Set your account, risk, entry, and stop — get share count,
          dollar risk, and 1:1 / 2:1 targets instantly. Example numbers;
          tune to your own playbook.
        </p>
      </PageHeader>

      <RizzkCalculator />

      <footer className="mt-14 border-t border-[var(--color-border)] pt-8">
        <p className="leading-relaxed text-[var(--color-muted)]">
          RIZZK is a calculator, not a crystal ball. Nothing here is
          financial advice. Built by Fuaad Abdullah — read the{" "}
          <Link
            href="/portfolio/rizzk-calculator"
            className="underline decoration-[var(--color-accent)] underline-offset-4"
          >
            RIZZK case study
          </Link>{" "}
          or the{" "}
          <a
            href="https://github.com/fuaadabdullah/rr-calculator"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-[var(--color-accent)] underline-offset-4"
            aria-label="RIZZK source code on GitHub (opens in a new tab)"
          >
            Python source on GitHub
          </a>
          .
        </p>
      </footer>
    </section>
  );
}
