import type { ReactElement } from "react";

export default function Logo({
  className = "h-10 w-10",
}: {
  className?: string;
}): ReactElement {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="64" height="64" rx="14" fill="#c5f58b" />
      <g fill="none" stroke="#0b0d0c" strokeLinecap="square">
        <path d="M15 50 V15 H35" strokeWidth="7" />
        <path d="M15 32 H29" strokeWidth="7" />
        <path d="M28 50 L41.5 15 L54 50" strokeWidth="7" strokeLinejoin="bevel" />
        <path d="M33.5 38 H48.5" strokeWidth="6" />
      </g>
    </svg>
  );
}
