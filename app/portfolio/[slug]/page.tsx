import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import ProjectPreview from "@/components/ProjectPreview";
import Image from "next/image";
import projects from "@/data/projects";
import Badge from "@/components/Badge";
import ProjectProofMedia from "@/components/ProjectProofMedia";
import ProjectResultChips from "@/components/ProjectResultChips";
import GoblinArchitectureDiagram from "@/components/case-study/GoblinArchitectureDiagram";
import GoblinRoutingSequence from "@/components/case-study/GoblinRoutingSequence";
import ProductionObservability from "@/components/case-study/ProductionObservability";
import AtScalePlan from "@/components/case-study/AtScalePlan";
import GoblinCaseStudy from "@/components/case-study/GoblinCaseStudy";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

// Generate static params for all projects
export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

// Generate metadata for each project
export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found — Fuaad Abdullah",
    };
  }

  return {
    title: `${project.title} — Fuaad Abdullah`,
    description: project.tagline,
    alternates: { canonical: `/portfolio/${slug}` },
    openGraph: {
      title: `${project.title} — Fuaad Abdullah`,
      description: project.tagline,
      images: project.image ? [project.image.src] : ["/og-default.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Fuaad Abdullah`,
      description: project.tagline,
      images: project.image ? [project.image.src] : ["/og-default.png"],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  if (project.slug === "ayah-assistant") {
    return <GoblinCaseStudy project={project} />;
  }

  return (
    <article className="page-shell case-study">
      {/* Back navigation */}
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

      {/* Project header */}
      <header className="mb-8">
        <h1 className="text-3xl md:text-5xl font-semibold tracking-tight mb-4">
          {project.title}
        </h1>
        <p className="text-xl text-white/80 mb-6">{project.tagline}</p>

        {/* Meta info */}
        {(project.timeline || project.role) && (
          <div className="flex flex-wrap gap-6 text-sm text-white/60 mb-6">
            {project.timeline && (
              <div>
                <span className="font-medium text-white/80">Timeline:</span> {project.timeline}
              </div>
            )}
            {project.role && (
              <div>
                <span className="font-medium text-white/80">Role:</span> {project.role}
              </div>
            )}
          </div>
        )}

        {/* Project links */}
        <div className="flex flex-wrap gap-3">
          {project.links?.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary"
              aria-label={`Live Demo — ${project.title} (opens in a new tab)`}
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Live Demo
            </a>
          )}
          {project.links?.source && (
            <a
              href={project.links.source}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-secondary"
              aria-label={`Source Code — ${project.title} (opens in a new tab)`}
            >
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              Source Code
            </a>
          )}
        </div>
      </header>
      <div className="project-preview mb-12"><ProjectPreview project={project} priority sizes="(min-width: 1152px) 1104px, calc(100vw - 48px)" /></div>

      {(project.problem || project.audienceAndStakes || project.approach || project.tradeoffs || project.impact || (project.learnings && project.learnings.length > 0)) && (
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-[var(--color-accent)]">Problem framing & decision process</h2>
          <div className="space-y-8">
            {project.problem && (
              <div>
                <h3 className="text-lg font-medium mb-2 text-white">Problem / Research Question</h3>
                <p className="text-white/80 leading-relaxed">{project.problem}</p>
              </div>
            )}
            {project.audienceAndStakes && (
              <div>
                <h3 className="text-lg font-medium mb-2 text-white">Why This Problem Matters</h3>
                <p className="text-white/80 leading-relaxed">{project.audienceAndStakes}</p>
              </div>
            )}
            {project.approach && (
              <div>
                <h3 className="text-lg font-medium mb-2 text-white">Approach / Decision Process</h3>
                <p className="text-white/80 leading-relaxed">{project.approach}</p>
              </div>
            )}
            {project.tradeoffs && (
              <div>
                <h3 className="text-lg font-medium mb-2 text-white">Tradeoffs / Alternatives</h3>
                <p className="text-white/80 leading-relaxed">{project.tradeoffs}</p>
              </div>
            )}
            {project.learnings && project.learnings.length > 0 && (
              <div>
                <h3 className="text-lg font-medium mb-2 text-white">What Changed My Thinking</h3>
                <ul className="space-y-3">
                  {project.learnings.map((learning, idx) => (
                    <li key={idx} className="flex items-start gap-3">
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
                          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                        />
                      </svg>
                      <span className="text-white/80">{learning}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {project.impact && (
              <div>
                <h3 className="text-lg font-medium mb-2 text-white">Outcome</h3>
                <p className="text-white/80 leading-relaxed">{project.impact}</p>
              </div>
            )}
          </div>
        </section>
      )}

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-[var(--color-accent)]">Overview</h2>
        <div className="prose prose-invert max-w-none">
          {project.description.split('\n\n').map((paragraph, idx) => (
            <p key={idx} className="text-white/80 leading-relaxed mb-4">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-[var(--color-accent)]">Results at a glance</h2>
        <ProjectResultChips results={project.results} />
      </section>

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-[var(--color-accent)]">Demo walkthrough</h2>
        <ProjectProofMedia media={project.proofMedia} mode="detail" />
      </section>

      {project.observability && (
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-[var(--color-accent)]">Production observability</h2>
          <ProductionObservability observability={project.observability} />
        </section>
      )}

      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4 text-[var(--color-accent)]">Tech stack</h2>
        <div className="flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>
      </section>

      {project.architectureHighlights && project.architectureHighlights.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-[var(--color-accent)]">Architecture highlights</h2>
          <ul className="space-y-3">
            {project.architectureHighlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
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
                    d="M8 17l4 4 4-4m0-5l-4-4-4 4"
                  />
                </svg>
                <span className="text-white/80">{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.architectureDiagram && (
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-[var(--color-accent)]">System architecture</h2>
          <p className="mb-6 leading-relaxed text-white/80">{project.architectureDiagram}</p>
          <GoblinArchitectureDiagram />
        </section>
      )}

      {project.routingSequence && (
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-[var(--color-accent)]">Provider routing sequence</h2>
          <p className="mb-6 leading-relaxed text-white/80">{project.routingSequence}</p>
          <GoblinRoutingSequence />
        </section>
      )}

      {/* Features */}
      {project.features && project.features.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-[var(--color-accent)]">Key Features</h2>
          <ul className="space-y-3">
            {project.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-3">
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
                <span className="text-white/80">{feature}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Mobile view (RIZZK only) */}
      {project.slug === 'rizzk-calculator' && (
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-[var(--color-accent)]">Mobile Responsive</h2>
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

      {/* Challenges */}
      {project.challenges && project.challenges.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-[var(--color-accent)]">Technical Challenges</h2>
          <ul className="space-y-3">
            {project.challenges.map((challenge, idx) => (
              <li key={idx} className="flex items-start gap-3">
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
      )}

      {project.atScale && (
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-[var(--color-accent)]">What I'd change at 10× scale</h2>
          <AtScalePlan atScale={project.atScale} />
        </section>
      )}

      {/* Bottom navigation */}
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
