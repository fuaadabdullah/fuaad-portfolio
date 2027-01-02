import { describe, expect, it } from "vitest";
import projects from "@/data/projects";
import { resumeData } from "@/data/resume";
import { projectContent } from "@/data/site_content";
import { cvData } from "@/data/cv";

describe("RIZZK live-tool facts", () => {
  it("describes the native TypeScript demo as the current product", () => {
    const project = projects.find((item) => item.slug === "rizzk-calculator");
    const resumeProject = resumeData.projects.items.find(
      (item) => item.title === "RIZZK Calculator",
    );
    const assistantContent = projectContent.find(
      (item) => item.slug === "rizzk-calculator",
    );
    const cvProject = cvData.projects.find(
      (item) => item.title === "RIZZK Calculator",
    );

    expect(project?.description).not.toMatch(/Built with Python and Streamlit/);
    expect(project?.tech).toEqual(
      expect.arrayContaining(["TypeScript", "Next.js"]),
    );
    expect(project?.links?.live).toBe("/tools/rizzk");
    expect(project?.features?.join(" ")).not.toMatch(/Dockerized|side-by-side charting/i);
    expect(project?.demoVideo?.caption).toMatch(/original Streamlit/i);
    expect(project?.proofMedia?.[0]?.alt).toMatch(/original Streamlit/i);
    expect(resumeProject?.tech).toEqual(project?.tech);
    expect(assistantContent?.keyPoints.join(" ")).not.toMatch(
      /^Built with Python and Streamlit$/,
    );
    expect(cvProject?.approach).not.toMatch(/walkthrough below/i);
  });
});
