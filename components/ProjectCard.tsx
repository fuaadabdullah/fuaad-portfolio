import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CardVariant } from "./Card";
import Badge from "./Badge";
import type { Project } from "@/data/projects";
import ProjectPreview from "./ProjectPreview";
import ProjectResultChips from "./ProjectResultChips";
import { isInternalHref, present, siteHref } from "@/lib/present";

interface ProjectCardProps {
  project: Project;
  variant?: CardVariant;
}

export default function ProjectCard({
  project,
  variant = "default",
}: ProjectCardProps): React.JSX.Element {
  const compact = variant === "compact";
  return (
    <article className={`project-entry${compact ? " project-entry-compact" : ""}`}>
      {!compact && (
        <Link
          href={`/portfolio/${project.slug}`}
          className="project-preview mb-6"
          aria-label={`Explore ${project.title}`}
        >
          <ProjectPreview project={project} decorative />
        </Link>
      )}
      <h2>
        <Link
          href={`/portfolio/${project.slug}`}
          className="flex items-center justify-between gap-4 hover:text-[var(--color-accent)]"
        >
          {project.title}
          <ArrowUpRight size={22} aria-hidden="true" />
        </Link>
      </h2>
      {!compact && (
        <>
          <p className="mt-3 text-[var(--color-muted)]">{project.tagline}</p>
          <ProjectResultChips
            className="project-results mt-5"
            results={project.results}
          />
          <div className="mt-5 flex flex-wrap items-center gap-5 text-sm">
            <Link className="text-link" href={`/portfolio/${project.slug}`}>
              View details <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            {present(project.links?.live) && (
              isInternalHref(project.links.live) ? (
                <Link
                  className="text-link"
                  href={siteHref(project.links.live)}
                >
                  Live demo
                </Link>
              ) : (
                <a
                  className="text-link"
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Live demo — ${project.title} (opens in a new tab)`}
                >
                  Live demo
                </a>
              )
            )}
            {project.demoOfflineNote !== undefined && (
              <Link
                className="text-link"
                href={`/portfolio/${project.slug}${project.demoVideo !== undefined ? "#demo-video" : "#demo-walkthrough"}`}
                aria-label={`${project.demoVideo !== undefined ? "Video walkthrough" : "Demo screenshots"} — ${project.title} (live demo offline)`}
              >
                {project.demoVideo !== undefined ? "Video walkthrough" : "Demo screenshots"}
              </Link>
            )}
            {present(project.links?.source) && (
              <a
                className="text-link"
                href={project.links.source}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Source code — ${project.title} (opens in a new tab)`}
              >
                Source code
              </a>
            )}
          </div>
        </>
      )}
      <div
        className="mt-5 flex flex-wrap gap-2 text-xs"
        aria-label="Technologies used"
        data-testid="project-tech-row"
      >
        {project.tech.map((tech) => (
          <Badge key={tech}>{tech}</Badge>
        ))}
      </div>
    </article>
  );
}
