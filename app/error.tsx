"use client";

import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}): React.JSX.Element {
  console.error("Page error:", error);
  return (
    <section
      role="alert"
      className="mx-auto flex min-h-[60vh] max-w-3xl flex-col justify-center px-6 py-16"
    >
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-red-300">
        Something broke
      </p>
      <h1 className="mt-3 page-heading">
        This page failed to load.
      </h1>
      <p className="mt-4 max-w-xl text-white/70">
        The site is still online, but this view hit an unexpected error. Try again, or use the navigation to keep browsing.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={reset}
          className="w-fit button button-primary"
        >
          Try again
        </button>
        <Link href="/" className="w-fit button button-secondary">
          Go home
        </Link>
        <Link href="/contact" className="w-fit button button-secondary">
          Contact
        </Link>
      </div>
    </section>
  );
}
