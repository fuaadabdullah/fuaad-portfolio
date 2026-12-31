import type { JSX } from "react";
export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * FAQ rendered with native <details>/<summary> so every answer is
 * reachable by keyboard and screen reader without JavaScript.
 */
export default function FaqList({ items }: { items: FaqItem[] }): JSX.Element {
  return (
    <div className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
      {items.map((item) => (
        <details key={item.question} className="group py-4">
          <summary className="flex items-center justify-between gap-4 font-medium text-[var(--color-sand)]">
            {item.question}
            <span
              aria-hidden="true"
              className="shrink-0 text-[var(--color-accent)] transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-[70ch] leading-relaxed text-[var(--color-muted)]">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
