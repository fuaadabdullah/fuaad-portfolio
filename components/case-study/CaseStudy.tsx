import Link from "next/link";
import Image from "next/image";
import ProjectPreview from "@/components/ProjectPreview";
import Badge from "@/components/Badge";
import ProjectProofMedia from "@/components/ProjectProofMedia";
import ResultsAndChallenges from "@/components/case-study/ResultsAndChallenges";
import DemoVideo from "@/components/DemoVideo";
import ArchitectureDiagram from "@/components/case-study/ArchitectureDiagram";
import RoutingSequence from "@/components/case-study/RoutingSequence";
import ProductionObservability from "@/components/case-study/ProductionObservability";
import AtScalePlan from "@/components/case-study/AtScalePlan";
import { Project } from "@/data/projects";
import { isInternalHref, present, presentList, siteHref } from "@/lib/present";

const CASE_STUDY_TITLE =
  "text-4xl md:text-5xl font-semibold tracking-tight leading-tight mb-5";

function SectionHeading({
  children,
  id,
}: {
  children: React.ReactNode;
  id?: string;
}): React.JSX.Element {
  return (
    <h2 id={id} className="text-2xl font-semibold tracking-tight text-white mb-4">
      {children}
    </h2>
  );
}

function ExternalIcon(): React.JSX.Element {
  return (
    <svg
      className="w-4 h-4"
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
        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
      />
    </svg>
  );
}

function GitHubIcon(): React.JSX.Element {
  return (
    <svg
      className="w-4 h-4"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function CheckIcon(): React.JSX.Element {
  return (
    <svg
      className="w-6 h-6 text-[var(--color-accent)] flex-shrink-0 mt-0.5"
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
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}

export default function CaseStudy({ project }: { project: Project }): React.JSX.Element {
  const liveHref = present(project.links?.live) ? project.links.live : undefined;
  const liveIsInternal = liveHref !== undefined && isInternalHref(liveHref);
  const resolvedLiveHref =
    liveHref === undefined ? undefined : liveIsInternal ? siteHref(liveHref) : liveHref;
  const isFlagship = project.slug === "ayah-assistant";

  return (
    <article className="page-shell case-study">
      <Link
        href="/portfolio"
        className="inline-flex items-center text-sm text-white/60 hover:text-white transition-colors mb-8"
      >
        <svg
          className="w-4 h-4 mr-2"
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
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to Portfolio
      </Link>

      <header className="mb-10">
        {isFlagship ? (
          <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-accent)] mb-4">
            Flagship case study
          </p>
        ) : null}
        <h1 className={CASE_STUDY_TITLE}>{project.title}</h1>
        <p className="text-xl text-white/80 max-w-2xl mb-6 leading-relaxed">
          {project.tagline}
        </p>

        {(present(project.timeline) || present(project.role)) && (
          <div className="flex flex-wrap gap-6 text-sm text-white/60 mb-6">
            {present(project.timeline) && (
              <div>
                <span className="font-medium text-white/80">Timeline:</span> {project.timeline}
              </div>
            )}
            {present(project.role) && (
              <div>
                <span className="font-medium text-white/80">Role:</span> {project.role}
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-3">
          {resolvedLiveHref !== undefined &&
            (liveIsInternal ? (
              <Link
                href={resolvedLiveHref}
                className="button button-primary"
                aria-label={`Live Demo — ${project.title}`}
              >
                <ExternalIcon />
                Live Demo
              </Link>
            ) : (
              <a
                href={resolvedLiveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-primary"
                aria-label={`Live Demo — ${project.title} (opens in a new tab)`}
              >
                <ExternalIcon />
                Live Demo
              </a>
            ))}
          {project.demoOfflineNote !== undefined && (
            <a
              href={project.demoVideo !== undefined ? "#demo-video" : "#demo-walkthrough"}
              className="button button-secondary"
              aria-label={`${project.demoOfflineNote} — ${project.title}`}
            >
              {project.demoOfflineNote}
            </a>
          )}
          {present(project.links?.source) && (
            <a
              href={project.links.source}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-secondary"
              aria-label={`Source Code — ${project.title} (opens in a new tab)`}
            >
              <GitHubIcon />
              Source Code
            </a>
          )}
        </div>
      </header>

      <nav className="case-toc" aria-label="Case study sections">
        <a href="#overview">Overview</a>
        <a href="#demo-walkthrough">Demo</a>
        <a href="#problem">Problem</a>
        <a href="#stack">Tech stack</a>
      </nav>

      <div className="project-preview mb-12">
        <ProjectPreview
          project={project}
          priority
          sizes="(min-width: 1152px) 1104px, calc(100vw - 48px)"
        />
      </div>

      <section className="mb-12" id="overview">
        <SectionHeading>Overview</SectionHeading>
        <div className="prose prose-invert max-w-none">
          {project.description.split("\n\n").map((paragraph, idx) => (
            <p key={idx} className="text-white/80 leading-relaxed mb-4">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <ResultsAndChallenges project={project} />

      <section className="mb-12" id="demo-walkthrough">
        <SectionHeading>Demo walkthrough</SectionHeading>
        {project.demoVideo !== undefined && <DemoVideo demoVideo={project.demoVideo} />}
        <ProjectProofMedia media={project.proofMedia} mode="detail" />
      </section>

      {project.observability && (
        <section className="mb-12">
          <SectionHeading>Observability</SectionHeading>
          <ProductionObservability observability={project.observability} />
        </section>
      )}

      {(present(project.problem) ||
        present(project.audienceAndStakes) ||
        present(project.approach) ||
        present(project.tradeoffs) ||
        presentList(project.learnings)) && (
        <section className="mb-12" id="problem">
          <SectionHeading>Problem & approach</SectionHeading>
          <div className="space-y-8">
            {present(project.problem) && (
              <div>
                <h3 className="text-lg font-medium mb-2 text-white">Problem</h3>
                <p className="text-white/80 leading-relaxed">{project.problem}</p>
              </div>
            )}
            {present(project.audienceAndStakes) && (
              <div>
                <h3 className="text-lg font-medium mb-2 text-white">Audience & stakes</h3>
                <p className="text-white/80 leading-relaxed">{project.audienceAndStakes}</p>
              </div>
            )}
            {present(project.approach) && (
              <div>
                <h3 className="text-lg font-medium mb-2 text-white">Approach</h3>
                <p className="text-white/80 leading-relaxed">{project.approach}</p>
              </div>
            )}
            {present(project.tradeoffs) && (
              <div>
                <h3 className="text-lg font-medium mb-2 text-white">Tradeoffs</h3>
                <p className="text-white/80 leading-relaxed">{project.tradeoffs}</p>
              </div>
            )}
            {presentList(project.learnings) && (
              <div>
                <h3 className="text-lg font-medium mb-2 text-white">What changed my thinking</h3>
                <ul className="space-y-3">
                  {project.learnings.map((learning, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckIcon />
                      <span className="text-white/80">{learning}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {presentList(project.architectureHighlights) && (
        <section className="mb-12">
          <SectionHeading>Architecture highlights</SectionHeading>
          <ul className="space-y-3">
            {project.architectureHighlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <CheckIcon />
                <span className="text-white/80">{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {present(project.architectureDiagram) && (
        <section className="mb-12">
          <SectionHeading>System architecture</SectionHeading>
          <p className="mb-6 leading-relaxed text-white/80">{project.architectureDiagram}</p>
          <ArchitectureDiagram />
        </section>
      )}

      {present(project.routingSequence) && (
        <section className="mb-12">
          <SectionHeading>Provider routing architecture</SectionHeading>
          <p className="mb-6 leading-relaxed text-white/80">{project.routingSequence}</p>
          <RoutingSequence />
        </section>
      )}

      {presentList(project.features) && (
        <section className="mb-12">
          <SectionHeading>Key Features</SectionHeading>
          <ul className="space-y-3">
            {project.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <CheckIcon />
                <span className="text-white/80">{feature}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.slug === "rizzk-calculator" && (
        <section className="mb-12">
          <SectionHeading>Mobile Responsive</SectionHeading>
          <p className="text-white/80 mb-6">
            Fully optimized for mobile trading. Make position sizing decisions on the go with the same powerful calculations.
          </p>
          <div className="flex justify-center">
            <div className="max-w-sm rounded-xl overflow-hidden border border-white/10 shadow-2xl">
              <Image
                src="/rizzk-mobile-screenshot.png"
                alt="RIZZK Calculator mobile interface"
                width={375}
                height={812}
                className="w-full h-auto"
              />
            </div>
          </div>
        </section>
      )}

      {project.atScale && (
        <section className="mb-12">
          <SectionHeading>What changes at 10× scale</SectionHeading>
          <AtScalePlan atScale={project.atScale} />
        </section>
      )}

      <section className="mb-12" id="stack">
        <SectionHeading>Tech stack</SectionHeading>
        <div className="flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      </section>

      <footer className="mt-16 pt-8 border-t border-white/10">
        <Link
          href="/portfolio"
          className="inline-flex items-center text-sm text-white/60 hover:text-white transition-colors"
        >
          <svg
            className="w-4 h-4 mr-2"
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
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Portfolio
        </Link>
      </footer>
    </article>
  );
}
