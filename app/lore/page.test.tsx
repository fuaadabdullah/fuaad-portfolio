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
  default: ({
    alt,
    priority,
  }: {
    alt: string;
    priority?: boolean;
  }) => (
    <span
      role="img"
      aria-label={alt}
      data-priority={priority === true ? "true" : "false"}
    />
  ),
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
    expect(urls).not.toContain("https://heyimfuaad.is-a.dev/fuaad");
  });

  it("captions gallery photos honestly and prioritizes only the first image", () => {
    render(<LorePage />);
    expect(
      screen.getByRole("img", { name: /Professional portrait of Fuaad Abdullah/i }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("img", { name: /Photo of Fuaad Abdullah/i }),
    ).not.toBeInTheDocument();
    const images = screen.getAllByRole("img");
    const prioritized = images.filter(
      (image) => image.getAttribute("data-priority") === "true",
    );
    expect(prioritized).toHaveLength(1);
  });

  it("has no axe violations", async () => {
    const { container } = render(<LorePage />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
