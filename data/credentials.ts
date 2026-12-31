/**
 * Verified credentials and current availability, shared by the home,
 * profile, services, and bookkeeping surfaces so the facts cannot drift
 * between pages. Only credentials already evidenced elsewhere in the
 * codebase (résumé/CV data) belong here.
 */
export interface Certification {
  name: string;
  issuer: string;
  /** Month and year the credential was earned, as recorded on the résumé. */
  date: string;
}

export const certifications: Certification[] = [
  { name: "Intuit Tax Exam Level 1", issuer: "Intuit", date: "Nov 2026" },
  { name: "QuickBooks Certification Level 1", issuer: "Intuit", date: "Nov 2026" },
  { name: "Intuit Bookkeeping Certification", issuer: "Intuit", date: "Nov 2026" },
  { name: "Tax Preparation Training badge", issuer: "Intuit", date: "Nov 2026" },
  { name: "Three ProAdvisor CPE certificates", issuer: "Intuit", date: "Nov 2026" },
];

/** PTIN status. The number itself is never published on the site. */
export const ptinNote = "PTIN holder (number available on request)";

/**
 * Actuarial exam status. Studying only — no exam has been passed and no
 * target date is published, so neither is claimed here.
 */
export const actuarialStudy = {
  status: "Studying for SOA Exam P",
  detail:
    "Georgia State University BS in Economics in progress (60 of 120 credits, graduation target May 2028), working toward actuarial science. No actuarial exams passed yet.",
  studyLogUrl: "https://github.com/fuaadabdullah/exam-p-study",
  studyLogLabel: "Public Exam P study log & practice problems",
};

export interface AvailabilityLane {
  title: string;
  detail: string;
}

export const availability = {
  heading: "Currently available",
  summary: "20–30 hrs/week · Remote or Atlanta-hybrid",
  lanes: [
    {
      title: "Part-time tax & bookkeeping",
      detail:
        "QuickBooks setup and cleanup, bookkeeping support, and tax-season help for small businesses and firms.",
    },
    {
      title: "Fintech/AI internships & select contract work",
      detail:
        "Internships and scoped contract builds in fintech, automation, and AI — websites, dashboards, and tools.",
    },
  ] satisfies AvailabilityLane[],
};
