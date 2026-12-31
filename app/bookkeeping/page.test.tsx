import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { axe, toHaveNoViolations } from "jest-axe";
import BookkeepingPage, { metadata } from "./page";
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

vi.mock("@/components/ContactForm", () => ({
  default: () => (
    <form aria-label="Contact form">
      <button type="submit">Send Message</button>
    </form>
  ),
}));

describe("BookkeepingPage (unlisted)", () => {
  it("is noindex and absent from the sitemap", () => {
    expect(metadata.robots).toEqual({ index: false, follow: false });
    const urls = sitemap().map((entry) => entry.url);
    expect(urls.some((url) => url.includes("/bookkeeping"))).toBe(false);
  });

  it("renders services, starting-from price, credentials, and FAQ", () => {
    render(<BookkeepingPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: /books you can trust/i }),
    ).toBeInTheDocument();
    expect(screen.getByText("$300")).toBeInTheDocument();
    expect(screen.getAllByText(/quickbooks certification level 1/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/ptin holder/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/no paid tax seasons yet/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/are you a cpa/i)).toBeInTheDocument();
    const consultLinks = screen.getAllByRole("link", {
      name: /free consultation/i,
    });
    expect(consultLinks.length).toBeGreaterThan(0);
    for (const link of consultLinks) {
      expect(link).toHaveAttribute("href", "/contact");
    }
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<BookkeepingPage />);
    const results = await axe(container, {
      rules: {
        "color-contrast": { enabled: false },
      },
    });
    expect(results).toHaveNoViolations();
  });
});
