import type { JSX } from "react";
import { actuarialStudy, certifications, ptinNote } from "@/data/credentials";

/**
 * Certifications and actuarial-study status, rendered from the shared
 * credentials data. A plain list with issuer and date — no badge wall.
 * The Credly embed itself stays on the résumé/CV/profile pages that
 * already carry it; this block only states the facts.
 */
export default function CertificationsBlock({
  showActuarial = true,
}: {
  showActuarial?: boolean;
}): JSX.Element {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div>
        <h3 className="text-lg font-semibold text-[var(--color-sand)]">
          Certifications
        </h3>
        <ul className="mt-3 space-y-2 text-[var(--color-muted)]">
          {certifications.map((certification) => (
            <li key={certification.name}>
              <span className="text-[var(--color-sand)]">{certification.name}</span>
              {" — "}
              {certification.issuer} ({certification.date})
            </li>
          ))}
          <li>{ptinNote}</li>
        </ul>
      </div>
      {showActuarial ? (
        <div>
          <h3 className="text-lg font-semibold text-[var(--color-sand)]">
            Actuarial path
          </h3>
          <p className="mt-3 font-medium text-[var(--color-accent)]">
            {actuarialStudy.status}
          </p>
          <p className="mt-2 leading-relaxed text-[var(--color-muted)]">
            {actuarialStudy.detail}
          </p>
          <p className="mt-2">
            <a
              href={actuarialStudy.studyLogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
              aria-label={`${actuarialStudy.studyLogLabel} (opens in a new tab)`}
            >
              {actuarialStudy.studyLogLabel}
            </a>
          </p>
        </div>
      ) : null}
    </div>
  );
}
