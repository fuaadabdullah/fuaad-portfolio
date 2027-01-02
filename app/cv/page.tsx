import Link from "next/link";
import CredlyBadge from "@/components/CredlyBadge";
import Container from "@/components/layout/Container";
import { cvData } from "@/data/cv";
import { nowActivity } from "@/data/now";
import { isInternalHref, present, presentList, siteHref } from "@/lib/present";

export const metadata = {
  alternates: { canonical: "/cv" },
  title: "CV – Fuaad Abdullah",
  description:
    "Academic CV for Fuaad Abdullah focused on finance, trading systems, applied problem-solving, and production software projects.",
  openGraph: {
    url: "/cv",
    title: "CV – Fuaad Abdullah",
    description:
      "Academic-facing profile with project reasoning, education context, and a longer-form narrative connecting finance, trading, and building.",
    images: ["/opengraph-image"],
  },
};

function SectionCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}): React.JSX.Element {
  return (
    <section className="space-y-4 document-row">
      <h2 className="text-lg font-semibold text-[var(--color-sand)]">{title}</h2>
      {children}
    </section>
  );
}

function KeyValue({ label, value }: { label: string; value: string }): React.JSX.Element {
  return (
    <div className="border-l border-[var(--color-border)] py-2 pl-4">
      <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
        {label}
      </p>
      <p className="mt-2 text-sm text-[var(--color-sand)]">{value}</p>
    </div>
  );
}

export default function CvPage(): React.JSX.Element {
  return (
    <section aria-labelledby="cv-heading">
      <Container className="document-page py-16">
        <section className="space-y-6">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
              Curriculum Vitae
            </p>
            <div className="space-y-2">
              <h1 id="cv-heading" className="page-heading">
                {cvData.header.name}
              </h1>
              <p className="text-lg text-[var(--color-sand)]">{cvData.header.tagline}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 text-sm">
            <a
              href={cvData.header.pdfHref}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-primary"
              aria-label="Download CV PDF (opens in a new tab)"
            >
              Download CV PDF
            </a>
            <Link
              href={cvData.header.resumeHref}
              className="button button-secondary"
            >
              View resume
            </Link>
            <a
              href={cvData.header.githubHref}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-secondary"
              aria-label="GitHub profile (opens in a new tab)"
            >
              GitHub
            </a>
            <a
              href={cvData.header.linkedInHref}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-secondary"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              LinkedIn
            </a>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            <KeyValue label="Document type" value="Academic CV (full)" />
            <KeyValue
              label="Core lens"
              value="Finance, trading systems, and applied software problem-solving"
            />
            <KeyValue
              label="Current focus"
              value="Engineering opportunities, applied problem-solving, and research-minded builders"
            />
          </div>

          <div className="surface p-6 text-sm text-[var(--color-muted)]">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent)]">
              Building now
            </p>
            <p className="mt-1 font-medium">{nowActivity.building}</p>
            {present(nowActivity.detail) && (
              <p className="mt-0.5 text-[var(--color-accent)]">
                {nowActivity.detail}
              </p>
            )}
            <p className="mt-2 text-[10px] text-[var(--color-accent)]">
              Updated {nowActivity.updatedAt}
            </p>
          </div>
        </section>

        <SectionCard title={cvData.summary.title}>
          <div className="space-y-4">
            {cvData.summary.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-sm leading-relaxed text-[var(--color-muted)]"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Education">
          <div className="space-y-4">
            <div>
              <h3 className="text-base font-semibold text-[var(--color-sand)]">
                {cvData.education.institution} · {cvData.education.degree}
              </h3>
              <p className="text-sm text-[var(--color-muted)]">{cvData.education.years}</p>
            </div>
            {present(cvData.education.gpa) ? (
              <p className="text-sm text-[var(--color-muted)]">
                <span className="text-[var(--color-sand)]">GPA:</span>{" "}
                {cvData.education.gpa}
              </p>
            ) : null}
            {cvData.education.coursework.length > 0 ? (
              <p className="text-sm text-[var(--color-muted)]">
                <span className="text-[var(--color-sand)]">Selected coursework:</span>{" "}
                {cvData.education.coursework.join(" · ")}
              </p>
            ) : null}
            {cvData.education.honors.length > 0 ? (
              <p className="text-sm text-[var(--color-muted)]">
                <span className="text-[var(--color-sand)]">Honors:</span>{" "}
                {cvData.education.honors.join(" · ")}
              </p>
            ) : null}
            {cvData.education.notes.map((note) => (
              <p key={note} className="text-sm text-[var(--color-muted)]">
                {note}
              </p>
            ))}
          </div>
        </SectionCard>

        <div className="grid gap-6 md:grid-cols-2">
          {cvData.sections.map((section) => (
            <SectionCard key={section.title} title={section.title}>
              <div className="space-y-3">
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm leading-relaxed text-[var(--color-muted)]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </SectionCard>
          ))}
        </div>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-[var(--color-sand)]">
            Projects & problem-solving
          </h2>
          <div className="space-y-5">
            {cvData.projects.map((project) => (
              <article key={project.title} className="space-y-4 document-row">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold text-[var(--color-sand)]">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[var(--color-muted)]">
                        {project.subtitle}
                      </p>
                    </div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-muted)]">
                      {project.context}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-white/10 px-2 py-1 text-xs text-[var(--color-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {present(project.problem) ? (
                    <KeyValue
                      label="Problem / research question"
                      value={project.problem}
                    />
                  ) : null}
                  {present(project.audienceAndStakes) ? (
                    <KeyValue
                      label="Why this problem matters"
                      value={project.audienceAndStakes}
                    />
                  ) : null}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {present(project.approach) ? (
                    <KeyValue
                      label="Approach / decision process"
                      value={project.approach}
                    />
                  ) : null}
                  {present(project.tradeoffs) ? (
                    <KeyValue
                      label="Tradeoffs / alternatives"
                      value={project.tradeoffs}
                    />
                  ) : null}
                </div>

                {presentList(project.learnings) ? (
                  <div>
                    <h4 className="text-sm font-medium text-[var(--color-sand)]">
                      What changed my thinking
                    </h4>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-[var(--color-muted)]">
                      {project.learnings.map((learning) => (
                        <li key={learning}>{learning}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {present(project.impact) ? (
                  <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                    <span className="text-[var(--color-sand)]">Outcome:</span>{" "}
                    {project.impact}
                  </p>
                ) : null}

                <div className="flex flex-wrap gap-3 text-xs">
                  {present(project.links?.live) ? (
                    isInternalHref(project.links.live) ? (
                      <Link
                        href={siteHref(project.links.live)}
                        className="text-[var(--color-accent)] hover:underline"
                      >
                        Live
                      </Link>
                    ) : (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--color-accent)] hover:underline"
                        aria-label={`Live — ${project.title} (opens in a new tab)`}
                      >
                        Live
                      </a>
                    )
                  ) : null}
                  {present(project.links?.source) ? (
                    <a
                      href={project.links.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--color-accent)] hover:underline"
                      aria-label={`Source — ${project.title} (opens in a new tab)`}
                    >
                      Source
                    </a>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </section>

        <SectionCard title="Certifications">
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-[var(--color-muted)]">
            {cvData.certifications.map((certification) => (
              <li key={certification}>{certification}</li>
            ))}
          </ul>
          <CredlyBadge />
        </SectionCard>
      </Container>
    </section>
  );
}
