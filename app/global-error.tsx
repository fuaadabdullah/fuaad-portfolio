"use client";
import type { ReactElement } from "react";

export default function GlobalError({ reset }: { reset: () => void }): ReactElement {
  return (
    <html lang="en"><body style={{ background: "#0b0d0c", color: "#f4f6f1", fontFamily: "sans-serif", padding: 48 }}>
      <h1>Something went wrong</h1>
      <p>The site hit an unexpected error.</p>
      <button onClick={reset} style={{ marginRight: 16 }}>Try again</button>
      <a href="/" style={{ color: "#c5f58b" }}>Go home</a>
    </body></html>
  );
}
