import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import ProjectPage from "./page";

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
    src,
    alt,
    ...props
  }: {
    src: string;
    alt: string;
    [key: string]: unknown;
  }) => <img src={src} alt={alt} {...props} />,
}));

vi.mock("next/navigation", () => ({
  notFound: vi.fn(() => {
    throw new Error("notFound called");
  }),
}));

describe("Project detail route", () => {
  it("renders results and demo walkthrough sections", async () => {
    const page = await ProjectPage({
      params: Promise.resolve({ slug: "rizzk-calculator" }),
    });

    render(page);

    expect(
      screen.getByRole("heading", { name: /^Results$/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /^Challenges$/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/self-reported estimates/i).length).toBeGreaterThan(0);
    expect(
      screen.getByRole("heading", { name: /Demo walkthrough/i })
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Tech stack/i })).toBeInTheDocument();
  });

  it("renders architecture highlights for AyahOS", async () => {
    const page = await ProjectPage({
      params: Promise.resolve({ slug: "ayah-assistant" }),
    });

    render(page);
    expect(
      screen.getByRole("heading", { name: /System architecture/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/PostgreSQL keeps durable records; Redis backs cache/i)
    ).toBeInTheDocument();
  });

  it("renders the flagship systems sections for AyahOS", async () => {
    const page = await ProjectPage({
      params: Promise.resolve({ slug: "ayah-assistant" }),
    });

    render(page);

    expect(
      screen.getByRole("heading", { name: /Observability/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /System architecture/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /Provider routing architecture/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /What changes at 10× scale/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /^Results$/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /^Challenges$/i })
    ).toBeInTheDocument();
    expect(screen.getByText(/don't publish user counts/i)).toBeInTheDocument();

    // Diagrams render with accessible names
    expect(screen.getByTestId("goblin-architecture-diagram")).toBeInTheDocument();
    expect(screen.getByTestId("goblin-routing-sequence")).toBeInTheDocument();

    // 10x scale items render
    expect(screen.getAllByTestId("at-scale-item").length).toBe(6);

    // Observability screenshots render with descriptive alt text
    expect(
      screen.getByAltText(/control panel showing status/i)
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(/chat workspace with guest mode/i)
    ).toBeInTheDocument();
    expect(
      screen.getByAltText(/agent workflow execution page showing task intake/i)
    ).toBeInTheDocument();
  });

  it("does not render flagship systems sections for other projects", async () => {
    const page = await ProjectPage({
      params: Promise.resolve({ slug: "rizzk-calculator" }),
    });

    render(page);

    expect(
      screen.queryByRole("heading", { name: /Production observability/i })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: /Incident postmortem/i })
    ).not.toBeInTheDocument();
    expect(screen.queryByTestId("goblin-architecture-diagram")).not.toBeInTheDocument();
  });
});
