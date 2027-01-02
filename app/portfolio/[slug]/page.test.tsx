import { describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import type { ReactNode } from "react";
import ProjectPage, { generateMetadata } from "./page";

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
    expect(screen.getByTestId("architecture-diagram")).toBeInTheDocument();
    expect(screen.getByTestId("routing-sequence")).toBeInTheDocument();

    // 10x scale items render
    expect(screen.getAllByTestId("at-scale-item").length).toBe(6);

    // Observability screenshots render with descriptive alt text
    expect(
      screen.getByAltText(/control panel showing status/i)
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
    expect(screen.queryByTestId("architecture-diagram")).not.toBeInTheDocument();
  });

  it("embeds the RIZZK demo video and links the native live demo instead of Azure", async () => {
    const page = await ProjectPage({
      params: Promise.resolve({ slug: "rizzk-calculator" }),
    });
    const { container } = render(page);

    const video = container.querySelector("video");
    expect(video).not.toBeNull();
    expect(video).toHaveAttribute("controls");
    expect(video).toHaveAttribute("preload", "none");
    expect(video).toHaveAttribute("poster", "/videos/rizzk-calculator-poster.jpg");
    expect(video).not.toHaveAttribute("autoplay");
    expect(video?.getAttribute("aria-label")).toMatch(/RIZZK Calculator/i);
    expect(
      container.querySelector('source[src="/videos/rizzk-calculator-demo.mp4"]')
    ).not.toBeNull();
    expect(screen.getByText(/Recorded walkthrough \(1:18\)/i)).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Live Demo — .*RIZZK Calculator/i })
    ).toHaveAttribute("href", "/tools/rizzk");
    expect(container.innerHTML).not.toContain("azurewebsites.net");
  });

  it("embeds the Ayah Assistant demo video with poster and caption", async () => {
    const page = await ProjectPage({
      params: Promise.resolve({ slug: "ayah-assistant" }),
    });
    const { container } = render(page);

    const video = container.querySelector("video");
    expect(video).not.toBeNull();
    expect(video).toHaveAttribute("controls");
    expect(video).toHaveAttribute("preload", "none");
    expect(video).toHaveAttribute("poster", "/videos/ayah-assistant-poster.jpg");
    expect(video).not.toHaveAttribute("autoplay");
    expect(
      container.querySelector('source[src="/videos/ayah-assistant-demo.mp4"]')
    ).not.toBeNull();
    expect(screen.getByText(/Recorded walkthrough \(0:15\)/i)).toBeInTheDocument();
  });

  it("lets leftover odd proof tiles and a single observability shot use the full content width", async () => {
    const page = await ProjectPage({
      params: Promise.resolve({ slug: "ayah-assistant" }),
    });
    const { container } = render(page);

    const tiles = container.querySelectorAll('[data-testid="project-proof-tile"]');
    expect(tiles).toHaveLength(4);
    expect(tiles[0]?.className).toMatch(/md:col-span-2/);
    expect(tiles[1]?.className).not.toMatch(/md:col-span-2/);
    expect(tiles[2]?.className).not.toMatch(/md:col-span-2/);
    expect(tiles[3]?.className).toMatch(/md:col-span-2/);

    const shot = container.querySelector('[data-testid="observability-shot"]');
    expect(shot?.parentElement?.className).not.toMatch(/md:grid-cols-2/);
  });

  it("renders the Actuarial Loss Simulator case study with honest exam framing", async () => {
    const page = await ProjectPage({
      params: Promise.resolve({ slug: "actuarial-loss-simulator" }),
    });
    const { container } = render(page);

    expect(
      screen.getByRole("heading", { name: /Actuarial Loss Simulator/i })
    ).toBeInTheDocument();
    expect(screen.getAllByText(/studying for SOA Exam P/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/not passed any actuarial exams/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/not actuarial advice/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/\$18,406/).length).toBeGreaterThan(0);
    expect(
      screen.getByAltText(/aggregate loss distribution for Poisson\(3\)/i)
    ).toBeInTheDocument();
    expect(container.innerHTML).toContain(
      "https://github.com/fuaadabdullah/actuarial-loss-simulator"
    );
  });

  it("labels the ShopMindAI live demo offline with no dead link", async () => {
    const page = await ProjectPage({
      params: Promise.resolve({ slug: "shopmind-ai" }),
    });
    const { container } = render(page);

    expect(
      screen.getByRole("link", { name: /Live demo offline — see the screenshots/i })
    ).toHaveAttribute("href", "#demo-walkthrough");
    expect(container.innerHTML).not.toContain("azurewebsites.net");
  });

  it.each(["ayah-assistant", "rizzk-calculator"])(
    "uses one case-study chrome for %s",
    async (slug) => {
      const page = await ProjectPage({
        params: Promise.resolve({ slug }),
      });

      render(page);

      const toc = screen.getByRole("navigation", { name: /Case study sections/i });
      expect(
        within(toc)
          .getAllByRole("link")
          .map((link) => link.textContent),
      ).toEqual(["Overview", "Demo", "Problem", "Tech stack"]);

      const heading = screen.getByRole("heading", { level: 1 });
      expect(heading.className).toContain("text-4xl");
      expect(heading.className).toContain("md:text-5xl");

      const overview = screen.getByRole("heading", { name: /^Overview$/i });
      const demo = screen.getByRole("heading", { name: /Demo walkthrough/i });
      const problem = screen.getByRole("heading", {
        level: 2,
        name: /Problem & approach/i,
      });
      const stack = screen.getByRole("heading", { level: 2, name: /^Tech stack$/i });
      expect(
        overview.compareDocumentPosition(demo) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      expect(
        demo.compareDocumentPosition(problem) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
      expect(
        problem.compareDocumentPosition(stack) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).toBeTruthy();
    },
  );

  it("points social previews at the generated project cards", async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({ slug: "rizzk-calculator" }),
    });

    expect(metadata.openGraph?.images).toEqual(["/portfolio/rizzk-calculator/opengraph-image"]);
    expect(metadata.twitter?.images).toEqual(["/portfolio/rizzk-calculator/twitter-image"]);
  });

  it.each(["ayah-assistant", "rizzk-calculator", "actuarial-loss-simulator", "shopmind-ai"])(
    "has no axe violations on the %s case study",
    async (slug) => {
      const page = await ProjectPage({ params: Promise.resolve({ slug }) });
      const { container } = render(page);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    }
  );
});
