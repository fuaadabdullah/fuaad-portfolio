import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { axe, toHaveNoViolations } from "jest-axe";
import LorePage, { metadata } from "./page";
import sitemap from "@/app/sitemap";

expect.extend(toHaveNoViolations);

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: ReactNode;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("next/image", () => ({
  default: ({ alt }: { alt: string }) => <span role="img" aria-label={alt} />,
}));

describe("Lore page", () => {
  it("tells the story in chapters with spot-on facts", () => {
    render(<LorePage />);
    expect(
      screen.getByRole("heading", { level: 1, name: /previously, on fuaad/i }),
    ).toBeTruthy();
    expect(screen.getByText(/chapter 01 · jeddah/i)).toBeTruthy();
    expect(screen.getByText(/60 of 120 credits/i)).toBeTruthy();
    expect(screen.getByText(/zero paid tax seasons/i)).toBeTruthy();
    expect(screen.getByText(/studying for soa exam p/i)).toBeTruthy();
  });

  it("has canonical metadata and a sitemap entry", () => {
    expect(metadata.alternates.canonical).toBe("/lore");
    expect(metadata.openGraph.url).toBe("/lore");
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain("https://heyimfuaad.is-a.dev/lore");
  });

  it("has no axe violations", async () => {
    const { container } = render(<LorePage />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
