import React from "react";

function clsx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

type Variant = "default" | "success" | "outline";

const base = "inline-flex items-center rounded-full border border-[var(--color-border)] text-xs px-2.5 py-1";
const variants: Record<Variant, string> = {
  default: "bg-[var(--color-coal)] text-[var(--color-muted)]",
  success: "bg-[color:var(--color-accent)]/20 text-[color:var(--color-accent)]",
  outline: "text-[var(--color-sand)]",
};

export default function Badge({
  className,
  variant = "default",
  children,
}: {
  className?: string;
  variant?: Variant;
  children: React.ReactNode;
}): React.JSX.Element {
  return <span className={clsx(base, variants[variant], className)}>{children}</span>;
}
