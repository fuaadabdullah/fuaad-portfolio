import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import AboutPage from "./page";

expect.extend(toHaveNoViolations);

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

describe("AboutPage", () => {
  it("renders a single h1", () => {
    render(<AboutPage />);

    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(
      screen.getByRole("heading", { level: 1, name: /Economics student\. Trader\. Builder\./i })
    ).toBeInTheDocument();
  });

  it("states the economics/actuarial path instead of the stale finance label", () => {
    render(<AboutPage />);
    expect(screen.getByText(/GSU economics \(60 of 120 credits/)).toBeInTheDocument();
    expect(screen.getByText(/studying for SOA Exam P/)).toBeInTheDocument();
    expect(screen.queryByText(/GSU Finance/)).not.toBeInTheDocument();
  });

  it("uses the canonical Saudi-raised, Atlanta-based origin line", () => {
    render(<AboutPage />);
    expect(screen.getAllByText(/Saudi raised/i).length).toBeGreaterThan(0);
    expect(screen.queryByText(/Philadelphia/i)).not.toBeInTheDocument();
  });

  it("uses honest photo captions and the professional portrait", () => {
    render(<AboutPage />);
    expect(
      screen.getByRole("img", { name: /Professional portrait of Fuaad Abdullah/i }),
    ).toHaveAttribute("src", "/fuaad-professional-portrait.jpg");
    expect(screen.queryByRole("img", { name: /Portrait photo of Fuaad Abdullah/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("img", { name: /Photo of Fuaad Abdullah/i })).not.toBeInTheDocument();
  });

  it("has no accessibility violations", async () => {
    const { container } = render(<AboutPage />);
    const results = await axe(container, {
      rules: {
        "color-contrast": { enabled: false },
      },
    });
    expect(results).toHaveNoViolations();
  });
});
