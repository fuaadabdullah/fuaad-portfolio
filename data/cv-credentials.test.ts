import { describe, expect, it } from "vitest";
import { certifications, ptinNote } from "@/data/credentials";
import { cvData } from "@/data/cv";
import projects from "@/data/projects";
import { resumeData } from "@/data/resume";

describe("content source of truth", () => {
  it("builds CV certifications from shared credentials plus the LinkedIn Learning lines", () => {
    const shared = certifications.map(
      (certification) =>
        `${certification.name} — ${certification.issuer} (${certification.date})`,
    );

    expect(cvData.certifications).toEqual([
      ...shared,
      ptinNote,
      "Excel Quick Tips — LinkedIn Learning (Sep 2025)",
      "Creating Your Personal Brand — LinkedIn Learning (Oct 2025)",
    ]);
  });

  it("keeps RIZZK tech lists in sync between the case study and résumé", () => {
    const project = projects.find((item) => item.slug === "rizzk-calculator");
    const resumeProject = resumeData.projects.items.find(
      (item) => item.title === "RIZZK Calculator",
    );

    expect(resumeProject?.tech).toEqual(project?.tech);
    expect(project?.tech).toEqual(["TypeScript", "Next.js", "Python", "Vitest"]);
  });
});
