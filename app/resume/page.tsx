import Link from "next/link";
import CredlyBadge from "@/components/CredlyBadge";
import LinkedInBadge from "@/components/LinkedInBadge";
import {
  resumeData,
  type AcademicDetail,
  type ResumeCard,
  type ResumeExperience,
  type ResumeProject,
} from "@/data/resume";
import { cvData } from "@/data/cv";
import Container from "@/components/layout/Container";
import { nowActivity, type NowActivity } from "@/data/now";
import { isInternalHref, present, presentList, siteHref } from "@/lib/present";

export const metadata = {
  alternates: { canonical: "/resume" },
  title: "Resume – Fuaad Abdullah",
  description:
    "Recruiter-ready web resume for Fuaad Abdullah, an economics student working toward actuarial science and a full-stack developer building trading, automation, and AI tools.",
  openGraph: {
    url: "/resume",
    title: "Resume – Fuaad Abdullah",
    description:
      "Economics × software profile with shipped trading tools, production apps, quantified outcomes, and current availability for part-time tax/bookkeeping roles and fintech internships.",
    images: ["/opengraph-image"],
  },
};

function CardShell({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}): React.JSX.Element {
  return <div className={`document-row ${className}`.trim()}>{children}</div>;
}

function MultilineText({ text }: { text: string }): React.JSX.Element {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, idx) => (
        <span key={idx}>
          {line}
          {idx < lines.length - 1 ? <br /> : null}
        </span>
      ))}
    </>
  );
}

function MiniCard({ card }: { card: ResumeCard }): React.JSX.Element {
  return (
    <CardShell className="space-y-1">
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-[var(--color-muted)]">
        {card.eyebrow}
      </p>
      {present(card.title) ? <p className="text-[var(--color-sand)]">{card.title}</p> : null}
      <p className="text-[var(--color-muted)]">
        <MultilineText text={card.body} />
      </p>
    </CardShell>
  );
}

function AcademicDetails({ details }: { details?: AcademicDetail }): React.JSX.Element | null {
  if (!details) {
    return null;
  }

  return (
    <div className="space-y-3 document-row">
      <div>
        <h3 className="text-base font-semibold text-[var(--color-sand)]">
          {details.institution} · {details.degree}
        </h3>
        <p className="text-sm text-[var(--color-muted)]">{details.years}</p>
      </div>
      {present(details.gpa) ? (
        <p className="text-sm text-[var(--color-muted)]">
          <span className="text-[var(--color-sand)]">GPA:</span> {details.gpa}
        </p>
      ) : null}
      {presentList(details.coursework) ? (
        <p className="text-sm text-[var(--color-muted)]">
          <span className="text-[var(--color-sand)]">Coursework:</span>{" "}
          {details.coursework.join(" · ")}
        </p>
      ) : null}
      {presentList(details.honors) ? (
        <p className="text-sm text-[var(--color-muted)]">
          <span className="text-[var(--color-sand)]">Honors:</span>{" "}
          {details.honors.join(" · ")}
        </p>
      ) : null}
      {present(details.notes) ? (
        <p className="text-sm text-[var(--color-muted)]">{details.notes}</p>
      ) : null}
    </div>
  );
}

function RecruiterSignal({ label, value }: { label: string; value: string }): React.JSX.Element {
  return (
    <div className="border-l border-[var(--color-border)] py-2 pl-4">
      <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
        {label}
      </p>
      <p className="mt-2 text-sm text-[var(--color-sand)]">{value}</p>
    </div>
  );
}

function ExperienceCard({ exp }: { exp: ResumeExperience }): React.JSX.Element {
  return (
    <div className="space-y-3 document-row">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-[var(--color-sand)]">{exp.title}</h3>
          <p className="text-sm text-[var(--color-muted)]">{exp.subtitle}</p>
        </div>
      </div>

      <p className="text-sm text-[var(--color-muted)]">{exp.description}</p>

      <ul className="list-disc space-y-1.5 pl-5 text-sm text-[var(--color-muted)]">
        {exp.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </div>
  );
}

function ProjectCard({ project }: { project: ResumeProject }): React.JSX.Element {
  return (
    <div className="space-y-4 document-row">
      <div className="space-y-2">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-[var(--color-sand)]">
              {project.title}
            </h3>
            <p className="text-sm text-[var(--color-muted)]">{project.tagline}</p>
          </div>
          {present(project.links?.live) ? (
            isInternalHref(project.links.live) ? (
              <Link
                href={siteHref(project.links.live)}
                className="button button-secondary"
              >
                Live
              </Link>
            ) : (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-secondary"
                aria-label={`Live — ${project.title} (opens in a new tab)`}
              >
                Live
              </a>
            )
          ) : null}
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

      {presentList(project.metrics) ? (
        <div className="grid gap-2 sm:grid-cols-3">
          {project.metrics.map((metric) => (
            <div
              key={`${project.title}-${metric.label}`}
              className="border-l border-[var(--color-border)] py-2 pl-3"
            >
              <p className="text-base font-semibold text-[var(--color-sand)]">
                {metric.value}
              </p>
              <p className="text-xs text-[var(--color-muted)]">{metric.label}</p>
            </div>
          ))}
        </div>
      ) : null}

      {presentList(project.bullets) ? (
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-[var(--color-muted)]">
          {project.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      ) : null}

      {present(project.links?.source) ? (
        <div className="flex gap-2 pt-1 text-xs">
          <a
            href={project.links.source}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-accent)] hover:underline"
            aria-label={`Source — ${project.title} (opens in a new tab)`}
          >
            Source
          </a>
        </div>
      ) : null}
    </div>
  );
}

function ResumeHero({
  header,
  activity,
}: {
  header: (typeof resumeData)["header"];
  activity: NowActivity;
}): React.JSX.Element {
  return (
    <section className="space-y-6">
      <div className="space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--color-muted)]">
          Resume & Profile
        </p>
        <div className="flex flex-wrap gap-3 text-sm">
          <span className="rounded-full border border-[var(--color-border)] bg-[var(--color-accent-soft)] px-3 py-1.5 text-[var(--color-sand)]">
            {header.availability}
          </span>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[var(--color-sand)]">
            Economics × software
          </span>
        </div>
        <div className="space-y-2">
          <h1 id="resume-heading" className="page-heading">
            {header.name}
          </h1>
          <p className="text-lg text-[var(--color-sand)]">{header.tagline}</p>
          <p className="max-w-3xl text-sm leading-relaxed text-[var(--color-muted)]">
            {header.subline}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 text-sm">
        {/*
          The "opens in a new tab" hint is hidden text rather than an aria-label so
          the visible label stays inside the accessible name (WCAG 2.5.3). The
          trailing space keeps the two text runs from collapsing together.
        */}
        <a
          href={header.pdfHref}
          target="_blank"
          rel="noopener noreferrer"
          className="button button-primary"
        >
          {"Resume (1 page) "}
          <span className="sr-only">PDF (opens in a new tab)</span>
        </a>
        <a
          href={cvData.header.pdfHref}
          target="_blank"
          rel="noopener noreferrer"
          className="button button-secondary"
        >
          {"CV (full) "}
          <span className="sr-only">PDF (opens in a new tab)</span>
        </a>
        <a
          href={header.linkedInHref}
          target="_blank"
          rel="noopener noreferrer"
          className="button button-secondary"
          aria-label="View LinkedIn — Fuaad Abdullah profile (opens in a new tab)"
        >
          View LinkedIn
        </a>
        <a href={header.emailHref} className="button button-secondary">
          Contact
        </a>
        <Link href="/portfolio" className="button button-secondary">
          View portfolio
        </Link>
        <Link href="/cv" className="button button-secondary">
          View CV
        </Link>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {header.signals.map((signal) => (
          <RecruiterSignal
            key={signal.label}
            label={signal.label}
            value={signal.value}
          />
        ))}
      </div>

      <CardShell className="surface space-y-2 p-6">
        <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-accent)]">
          Building now
        </p>
        <p className="text-base font-medium">{activity.building}</p>
        {present(activity.detail) && (
          <p className="text-sm text-[var(--color-muted)]">{activity.detail}</p>
        )}
        <p className="text-xs text-[var(--color-muted)]">
          Updated {activity.updatedAt}
        </p>
      </CardShell>
    </section>
  );
}

function ResumeSummary({
  summary,
}: {
  summary: (typeof resumeData)["summary"];
}): React.JSX.Element {
  return (
    <section className="grid items-start gap-6 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div className="space-y-4 document-row">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
            {summary.eyebrow}
          </p>
          <p className="mt-2 text-lg font-medium text-[var(--color-sand)]">
            {summary.title}
          </p>
        </div>
        {summary.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-sm leading-relaxed text-[var(--color-muted)]">
            {paragraph}
          </p>
        ))}
        <div className="grid gap-3 pt-1">
          {summary.highlights.map((highlight) => (
            <RecruiterSignal
              key={highlight.label}
              label={highlight.label}
              value={highlight.value}
            />
          ))}
        </div>
      </div>

      <div className="grid gap-3 text-xs md:text-sm">
        {summary.sideCards.map((card) => (
          <CardShell key={card.eyebrow}>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--color-muted)]">
              {card.eyebrow}
            </p>
            <p className="mt-2 text-[var(--color-muted)]">
              <MultilineText text={card.body} />
            </p>
          </CardShell>
        ))}
      </div>
    </section>
  );
}

function ResumeCardGrid({
  title,
  cards,
}: {
  title: string;
  cards: ResumeCard[];
}): React.JSX.Element {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold text-[var(--color-sand)]">{title}</h2>
      <div className="grid gap-4 text-sm md:grid-cols-2">
        {cards.map((card) => (
          <MiniCard key={card.eyebrow} card={card} />
        ))}
      </div>
    </section>
  );
}

function EducationSection({
  title,
  details,
  cards,
}: {
  title: string;
  details?: AcademicDetail;
  cards: ResumeCard[];
}): React.JSX.Element {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold text-[var(--color-sand)]">{title}</h2>
      <div className="grid gap-4 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <AcademicDetails details={details} />
        <div className="grid gap-4 text-sm">
          {cards.map((card) => (
            <MiniCard key={card.eyebrow} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ResumeExperienceSection({
  title,
  entries,
}: {
  title: string;
  entries: ResumeExperience[];
}): React.JSX.Element {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold text-[var(--color-sand)]">{title}</h2>
      <div className="space-y-4">
        {entries.map((entry) => (
          <ExperienceCard key={entry.title} exp={entry} />
        ))}
      </div>
    </section>
  );
}

function ProjectsSection({
  title,
  items,
}: {
  title: string;
  items: ResumeProject[];
}): React.JSX.Element {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold text-[var(--color-sand)]">{title}</h2>
      <div className="grid gap-4">
        {items.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}

function ResumeContact({
  contact,
}: {
  contact: (typeof resumeData)["contact"];
}): React.JSX.Element {
  return (
    <section className="grid items-start gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
      <div className="space-y-3">
        <h2 className="text-lg font-semibold text-[var(--color-sand)]">{contact.title}</h2>
        {contact.paragraphs.map((paragraph) => (
          <p key={paragraph} className="text-sm text-[var(--color-muted)]">
            {paragraph}
          </p>
        ))}
        <p className="text-sm text-[var(--color-muted)]">
          <span className="text-[var(--color-sand)]">Contact:</span>{" "}
          <a href={contact.emailHref} className="underline underline-offset-2">
            {contact.emailLabel}
          </a>
        </p>
      </div>

      <div className="document-row">
        <LinkedInBadge />
        <CredlyBadge />
      </div>
    </section>
  );
}

export default async function ResumePage(): Promise<React.JSX.Element> {
  const { header, summary, academic, experience, projects, skills, contact } =
    resumeData;
  return (
    <section aria-labelledby="resume-heading">
      <Container className="document-page py-16">
        <ResumeHero header={header} activity={nowActivity} />
        <ResumeSummary summary={summary} />
        <ResumeExperienceSection
          title={experience.title}
          entries={experience.entries}
        />
        <ProjectsSection title={projects.title} items={projects.items} />
        <ResumeCardGrid title={skills.title} cards={skills.cards} />
        <EducationSection
          title={academic.title}
          details={academic.details}
          cards={academic.cards}
        />
        <ResumeContact contact={contact} />
      </Container>
    </section>
  );
}
