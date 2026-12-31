export type NowActivity = {
  building: string;
  detail?: string;
  shipped: string[];
  next?: string;
  updatedAt: string; // YYYY-MM-DD — update this whenever you edit the file
};

export const nowActivity: NowActivity = {
  building: "AyahOS — multi-provider AI assistant, live in beta (Next.js + FastAPI, Vercel frontend, Fly.io backend)",
  detail:
    "Founder and lead developer since 2025. Also relaunched this portfolio on heyimfuaad.is-a.dev and studying economics at Georgia State on the path toward actuarial science.",
  shipped: [
    "Ayah Assistant — multi-provider AI agent with provider health monitoring, live at ayah-assistant.vercel.app",
    "Portfolio relaunch on heyimfuaad.is-a.dev — new domain, refreshed résumé and case studies",
    "Intuit certifications (Nov 2026) — Tax Exam Level 1, QuickBooks Certification Level 1, Bookkeeping Certification, Tax Preparation Training badge, plus three ProAdvisor CPE certificates; PTIN holder",
    "RIZZK Calculator — position sizing and risk/reward math tool",
  ],
  next: "GSU economics coursework and SOA Exam P study, alongside part-time tax/bookkeeping and fintech internship applications",
  updatedAt: "2026-12-31",
};
