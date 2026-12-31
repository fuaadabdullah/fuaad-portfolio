import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { axe, toHaveNoViolations } from "jest-axe";
import ServicesPage from "./page";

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
    src,
    alt,
    ...props
  }: {
    src: string;
    alt: string;
    [key: string]: unknown;
  }) => <img src={src} alt={alt} {...props} />,
}));

vi.mock("@/components/ContactForm", () => ({
  default: () => <form aria-label="Contact form"><button type="submit">Send Message</button></form>,
}));

vi.mock("@/components/JsonLd", () => ({
  default: () => null,
}));

describe("ServicesPage", () => {
  it("renders delivery speed proof and testimonial content", () => {
    render(<ServicesPage />);

    expect(screen.getAllByText(/1 week/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/4 weeks/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Fuaad built our site in a week, clean and fast\./i).length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /open contact page/i })).toHaveAttribute("href", "/contact");
  });

  it("renders the three starting-from packages with process and FAQ", () => {
    render(<ServicesPage />);

    expect(screen.getByRole("heading", { name: /small-business website/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /automation \/ dashboard build/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /quickbooks setup \/ cleanup/i })).toBeInTheDocument();
    expect(screen.getByText("$750")).toBeInTheDocument();
    expect(screen.getByText("$500")).toBeInTheDocument();
    expect(screen.getByText("$300")).toBeInTheDocument();
    expect(screen.getAllByText(/starting from/i).length).toBeGreaterThanOrEqual(3);
    expect(screen.getByRole("heading", { name: /how working together goes/i })).toBeInTheDocument();
    expect(screen.getByText(/what does .starting from. mean/i)).toBeInTheDocument();
    expect(screen.getByText(/are you a cpa/i)).toBeInTheDocument();
    const consultLinks = screen.getAllByRole("link", { name: /free consultation/i });
    expect(consultLinks.length).toBeGreaterThan(0);
    for (const link of consultLinks) {
      expect(link).toHaveAttribute("href", "/contact");
    }
  });
  it("has no accessibility violations", async () => {
    const { container } = render(<ServicesPage />);
    const results = await axe(container, {
      rules: { "color-contrast": { enabled: false } },
    });
    expect(results).toHaveNoViolations();
  });
});
