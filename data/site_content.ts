import type { ContentEntry } from "@/types/assistant";

export const blogContent: ContentEntry[] = [
  {
    slug: "performance-tips",
    title: "Next.js Performance Tips",
    summary: "Tips for optimizing Next.js applications including caching strategies, image optimization, and bundle analysis.",
    keyPoints: [
      "Use Next.js Image component for automatic optimization",
      "Implement proper caching headers",
      "Use dynamic imports for code splitting",
      "Monitor bundle size with webpack bundle analyzer"
    ]
  },
  {
    slug: "portfolio-v1-release",
    title: "Portfolio v1.0 Release",
    summary: "Launch of production-ready portfolio with Next.js 16; accessibility audited Dec 31, 2026 (axe: 0 violations).",
    keyPoints: [
      "Accessibility audited Dec 31, 2026: axe 0 violations, Lighthouse a11y 100/100",
      "Next.js 16 with App Router",
      "Tailwind CSS styling",
      "MDX blog support",
      "Vercel hosting and analytics"
    ]
  },
  {
    slug: "building-rizzk",
    title: "Building RIZZK: A Disciplined Approach to Risk Management",
    summary: "How I built a risk calculator for day traders, lessons learned from using it in my own live trading sessions, and the importance of solving real problems.",
    keyPoints: [
      "Focused on one core problem: position sizing",
      "Free tool used in my own daily trading workflow",
      "Distribution beats features",
      "Side projects teach full-stack skills",
      "Originally Python/Streamlit; live demo now native at heyimfuaad.is-a.dev/tools/rizzk"
    ]
  },
  {
    slug: "80-20-rule-student-projects",
    title: "The 80/20 Rule for Student Side Projects",
    summary: "Focus on the 20% of features that deliver 80% of value to ship production-ready projects in 2 weeks.",
    keyPoints: [
      "20% of features deliver 80% of value",
      "Ship smallest viable version first",
      "2-week sprints force focus",
      "Iterate based on user feedback",
      "Done beats perfect"
    ]
  },
  {
    slug: "ayah-assistant-release",
    title: "Ayah Assistant: Multi-Provider AI Assistant",
    summary: "Release note for Ayah Assistant and its chat + system status UI.",
    keyPoints: [
      "Chat interface with system status panels",
      "Multi-provider routing with intelligent selection",
      "FastAPI backend (Python)",
      "Next.js frontend (React/TypeScript)",
      "Dockerized FastAPI backend",
      "Docker-based infrastructure"
    ]
  }
];

export const projectContent: ContentEntry[] = [
  {
    slug: "rizzk-calculator",
    title: "RIZZK Calculator",
    summary: "Risk management tool for day traders providing position sizing and risk/reward calculations.",
    keyPoints: [
      "Real-time position sizing calculations",
      "Risk/reward ratio analysis",
      "Mobile-first responsive design",
      "Live demo is a native TypeScript page; originally prototyped in Python and Streamlit",
      "Live demo at heyimfuaad.is-a.dev/tools/rizzk (native TypeScript port, parity-tested vs the Python original)"
    ]
  },
  {
    slug: "ayah-assistant",
    title: "Ayah Assistant",
    summary: "Multi-provider, privacy-first AI assistant with intelligent model routing and a chat + system status UI.",
    keyPoints: [
      "Chat interface with system status panels",
      "Multi-provider routing with intelligent selection",
      "FastAPI backend (Python)",
      "Next.js frontend (React/TypeScript)",
      "Dockerized FastAPI backend",
      "Docker-based infrastructure",
      "Canonical repository: github.com/ayahos-hq/ayah-assistant"
    ]
  },
  {
    slug: "personal-portfolio-site",
    title: "Personal Portfolio & Services Site",
    summary: "Modern portfolio website showcasing projects with publicly audited Lighthouse scores.",
    keyPoints: [
      "Next.js 16 with App Router",
      "Lighthouse audit (Dec 31, 2026, local build): a11y 100/100, LCP 1.0s, CLS 0",
      "MDX-powered blog system",
      "Tailwind CSS styling",
      "Vercel deployment",
      "SEO optimized"
    ]
  },
  {
    slug: "elbey-projects",
    title: "Elbey Projects Website",
    summary:
      "Customer website for a mobile mechanic business, built as a fast, multi-page marketing site with clean UX and SEO-ready structure.",
    keyPoints: [
      "Next.js App Router + TypeScript",
      "Tailwind CSS theme and responsive layout",
      "Multi-page site: services, gallery, FAQ, blog, legal pages",
      "Mobile-first navigation and clear CTAs",
      "Deployed on Vercel",
      "Performance + SEO focused",
      "Canonical repository: github.com/fuaadabdullah/marcus-website"
    ]
  },
  {
    slug: "gradem8",
    title: "GradeM8",
    summary: "AI grading assistant with rubric-based feedback, running on Hugging Face Spaces. Accuracy not yet measured against human-scored essays; demo, not a FERPA service.",
    keyPoints: [
      "Live on Hugging Face Spaces (fuaadabdullah1/GradeM8)",
      "Next.js + TypeScript frontend",
      "Model-hosting and inference workflow exploration",
      "Accuracy not measured yet (0 human-scored essays)",
      "Canonical repository: github.com/fuaadabdullah/gradem8-hf-space-2"
    ]
  },
  {
    slug: "shopmind-ai",
    title: "ShopMindAI",
    summary:
      "Automotive diagnostic assistant that turns VIN/OBD/symptom intake into ranked, testable repair guidance with production monitoring endpoints.",
    keyPoints: [
      "FastAPI backend with typed schemas and modular service layer",
      "Structured intake for VIN, OBD codes, and free-text symptoms",
      "Ranked likely causes plus confirmatory tests",
      "Operational health and metrics endpoints (`/health`, `/metrics`)",
      "Azure App Service deployment (demo currently offline)",
      "Canonical repository: github.com/fuaadabdullah/shopmind-ai"
    ]
  },
  {
    slug: "actuarial-loss-simulator",
    title: "Actuarial Loss Simulator",
    summary:
      "Frequency–severity Monte Carlo model of aggregate insurance loss in zero-dependency Python: pure premium, VaR/TVaR, and pricing principles, with analytic moments printed beside simulated results. Built while studying for SOA Exam P (no exams passed yet); educational model, not actuarial advice.",
    keyPoints: [
      "Poisson/Negative Binomial frequency; Lognormal/Pareto/Gamma severity",
      "Per-claim deductibles and limits; VaR/TVaR at 95% and 99%",
      "Seeded, reproducible runs (seed 42, 100k sims: pure premium $18,406 vs analytic $18,373)",
      "21/21 unit tests; Python 3 standard library only",
      "Canonical repository: github.com/fuaadabdullah/actuarial-loss-simulator"
    ]
  }
];
