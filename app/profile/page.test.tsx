import { describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import ProfilePage from "./page";

expect.extend(toHaveNoViolations);

vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: { href: string; children: ReactNode }) => (
    <a href={href} {...props}>{children}</a>
  ),
}));

vi.mock("next/image", () => ({
  default: ({ src, alt, ...props }: { src: string; alt: string; [key: string]: unknown }) => (
    <img src={src} alt={alt} {...props} />
  ),
}));

vi.mock("@/components/CredlyBadge", () => ({
  default: () => <div data-testid="credly-badge" />,
}));

describe("ProfessionalProfile", () => {
  it("shows the professional identity and three intended audiences", () => {
    render(<ProfilePage />);
    expect(screen.getByRole("link", { name: /ayahos\.dev@gmail\.com — email the ayahos professional account/i })).toHaveAttribute("href", "mailto:ayahos.dev@gmail.com");
    expect(screen.getByRole("heading", { level: 1, name: /Fuaad Abdullah/i })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /Professional portrait of Fuaad Abdullah/i })).toHaveAttribute("src", "/fuaad-professional-portrait.jpg");
    expect(screen.getByRole("heading", { name: /For customers/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /For employers/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /For schools/i })).toBeInTheDocument();
  });
  it("routes clients, employers, and schools to the right evidence and contact paths", () => {
    render(<ProfilePage />);
    expect(screen.getByRole("link", { name: /Discuss a project/i })).toHaveAttribute("href", "/contact");
    expect(screen.getByRole("link", { name: /Read my résumé/i })).toHaveAttribute("href", "/resume");
    expect(screen.getByRole("link", { name: /Review academic profile/i })).toHaveAttribute("href", "/cv");
    expect(screen.getByRole("link", { name: /See client services/i })).toHaveAttribute("href", "/services");
    expect(screen.getByRole("link", { name: /Customers/i })).toHaveAttribute("href", "#customers");
    expect(screen.getByRole("link", { name: /Employers/i })).toHaveAttribute("href", "#employers");
    expect(screen.getByRole("link", { name: /Schools/i })).toHaveAttribute("href", "#schools");
    expect(screen.getByRole("link", { name: /personal story/i })).toHaveAttribute("href", "/about");
    expect(screen.getByRole("link", { name: /the lore/i })).toHaveAttribute("href", "/lore");
  });

  it("shows availability, certifications, and the actuarial study status", () => {
    render(<ProfilePage />);
    expect(screen.getByRole("heading", { name: /currently available/i })).toBeInTheDocument();
    expect(screen.getByText(/20–30 hrs\/week · remote or atlanta-hybrid/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /certifications & actuarial path/i })).toBeInTheDocument();
    expect(screen.getByText(/intuit tax exam level 1/i)).toBeInTheDocument();
    expect(screen.getAllByText(/studying for soa exam p/i).length).toBeGreaterThan(0);
    expect(screen.getByTestId("credly-badge")).toBeInTheDocument();
  });

  it("describes enrollment as current rather than a finished degree", () => {
    render(<ProfilePage />);
    expect(screen.getByText(/undergraduate student at Georgia State University/i)).toBeInTheDocument();
    expect(screen.getByText(/My degree remains in progress/i)).toBeInTheDocument();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<ProfilePage />);
    const results = await axe(container, {
      rules: { "color-contrast": { enabled: false } },
    });
    expect(results).toHaveNoViolations();
  });
});
