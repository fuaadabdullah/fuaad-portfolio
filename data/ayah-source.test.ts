import { describe, expect, it } from "vitest";
import projects from "@/data/projects";
import { resumeData } from "@/data/resume";
import { projectContent } from "@/data/site_content";

const canonicalAyahSource = "https://github.com/fuaadabdullah/ayah-assistant";

describe("AyahOS source of truth", () => {
  it("uses the canonical repository across portfolio and resume data", () => {
    const project = projects.find((item) => item.slug === "ayah-assistant");
    const resumeProject = resumeData.projects.items.find(
      (item) => item.title === "Ayah Assistant"
    );
    const assistantContent = projectContent.find(
      (item) => item.slug === "ayah-assistant"
    );

    expect(project?.links?.source).toBe(canonicalAyahSource);
    expect(resumeProject?.links?.source).toBe(canonicalAyahSource);
    expect(assistantContent?.keyPoints).toContain(
      "Canonical repository: github.com/fuaadabdullah/ayah-assistant"
    );
  });
});
