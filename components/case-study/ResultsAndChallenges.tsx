import type { JSX } from "react";
import ProjectResultChips from "@/components/ProjectResultChips";
import type { Project } from "@/data/projects";

/**
 * Shared Results + Challenges sections for every case study, flagship
 * included. Numbers come only from the project's sourced `results`
 * metrics (each chip carries its source label); the narrative fields
 * stay qualitative where no verified figure exists.
 */
export default function ResultsAndChallenges({ project }: { project: Project }): JSX.Element {
  return (
    <>
      <section className="mb-12" aria-labelledby={`${project.slug}-results-heading`}>
        <h2
          id={`${project.slug}-results-heading`}
          className="text-2xl font-semibold mb-4 text-[var(--color-accent)]"
        >
          Results
        </h2>
        {project.resultsSummary !== undefined && project.resultsSummary !== "" ? (
          <p className="mb-6 max-w-[75ch] leading-relaxed text-white/80">
            {project.resultsSummary}
          </p>
        ) : null}
        <ProjectResultChips results={project.results} />
        {project.impact !== undefined && project.impact !== "" ? (
          <div className="mt-6">
            <h3 className="text-lg font-medium mb-2 text-white">Outcome</h3>
            <p className="max-w-[75ch] leading-relaxed text-white/80">
              {project.impact}
            </p>
          </div>
        ) : null}
      </section>

      {project.challenges && project.challenges.length > 0 ? (
        <section className="mb-12" aria-labelledby={`${project.slug}-challenges-heading`}>
          <h2
            id={`${project.slug}-challenges-heading`}
            className="text-2xl font-semibold mb-4 text-[var(--color-accent)]"
          >
            Challenges
          </h2>
          {project.challengesSummary !== undefined && project.challengesSummary !== "" ? (
            <p className="mb-6 max-w-[75ch] leading-relaxed text-white/80">
              {project.challengesSummary}
            </p>
          ) : null}
          <ul className="space-y-3">
            {project.challenges.map((challenge) => (
              <li key={challenge} className="flex items-start gap-3">
                <svg
                  className="w-6 h-6 text-amber-500 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                <span className="text-white/80">{challenge}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
