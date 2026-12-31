import type { ReactElement } from "react";

export default function Loading(): ReactElement {
  return (
    <main className="page-shell" aria-busy="true" aria-label="Loading page">
      <div className="eyebrow">Loading</div>
      <div className="mt-6 h-14 max-w-xl rounded-2xl bg-[var(--color-coal)]" />
      <div className="mt-6 h-6 max-w-2xl rounded bg-[var(--color-coal)]" />
      <div className="mt-3 h-6 max-w-lg rounded bg-[var(--color-coal)]" />
    </main>
  );
}
