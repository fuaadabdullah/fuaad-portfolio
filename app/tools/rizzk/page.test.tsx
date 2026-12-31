import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { axe, toHaveNoViolations } from "jest-axe";
import RizzkDemoPage, { metadata } from "./page";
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

describe("RizzkDemoPage (native live demo)", () => {
  it("is indexable and present in the sitemap", () => {
    expect(metadata.robots).toEqual({ index: true, follow: true });
    const urls = sitemap().map((entry) => entry.url);
    expect(urls.some((url) => url.endsWith("/tools/rizzk"))).toBe(true);
  });

  it("calculates the default long trade live", () => {
    render(<RizzkDemoPage />);

    expect(
      screen.getByRole("heading", { level: 1, name: /rizzk calculator/i })
    ).toBeInTheDocument();
    // Default: $10,000 account, 1% risk, entry 100, stop 95 → 20 shares.
    expect(screen.getByText("20 shares")).toBeInTheDocument();
    expect(screen.getAllByText("$100.00").length).toBeGreaterThan(0);
    expect(screen.getByText("$105.00")).toBeInTheDocument();
    expect(screen.getByText(/nothing here is financial advice/i)).toBeInTheDocument();
  });

  it("shows friendly validation errors", () => {
    render(<RizzkDemoPage />);

    fireEvent.change(screen.getByLabelText(/stop loss price/i), {
      target: { value: "105" },
    });
    expect(screen.getByRole("alert")).toHaveTextContent(
      /entry price must be higher than stop loss for long positions/i
    );
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<RizzkDemoPage />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
