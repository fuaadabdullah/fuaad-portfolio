export interface Project {
  slug: string;
  featured?: boolean;
  category?: "personal" | "customer";
  title: string;
  tagline: string;
  description: string;
  results: ResultMetric[];
  tech: string[];
  links?: { live?: string; source?: string };
  proofMedia?: ProofMediaItem[];
  /** Self-hosted demo video walkthrough (native controls, no autoplay). */
  demoVideo?: {
    src: string;
    poster: string;
    /** Accessible name for the video element. */
    label: string;
    /** Visible caption describing what the video shows. */
    caption: string;
  };
  /**
   * Honest label shown instead of a live-demo link when a formerly live
   * demo is offline. Links to the demo walkthrough section on the page.
   */
  demoOfflineNote?: string;
  /** When true, no interactive demo was captured — shown honestly, never fabricated. */
  missingDemoEvidence?: boolean;
  image?: {
    src: string;
    width: number;
    height: number;
    alt: string;
    priority?: boolean;
  };
  gallery?: {
    src: string;
    width: number;
    height: number;
    alt: string;
  }[];
  features?: string[];
  challenges?: string[];
  learnings?: string[];
  timeline?: string;
  role?: string;
  architectureHighlights?: string[];
  // Case study fields
  problem?: string;
  audienceAndStakes?: string;
  approach?: string;
  tradeoffs?: string;
  impact?: string;
  /** Results narrative. Qualitative unless a sourced metric backs a number. */
  resultsSummary?: string;
  /** Challenges narrative introducing the `challenges` list. */
  challengesSummary?: string;
  // Flagship case study extensions (currently Ayah Assistant)
  architectureDiagram?: string;
  routingSequence?: string;
  observability?: ObservabilitySection;
  atScale?: AtScaleSection;
}

export interface ResultMetric {
  label: string;
  value: string;
  sourceLabel: string;
  timeframe?: string;
  /** Optional link to verifiable evidence for this metric. */
  proof?: { href: string; label: string };
}

export interface ProofMediaItem {
  type: "gif" | "image";
  src: string;
  width: number;
  height: number;
  alt: string;
  status: "ready" | "pending";
}

export interface ObservabilityShot {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

export interface ObservabilitySection {
  intro: string;
  shots: ObservabilityShot[];
}

export interface AtScaleSection {
  intro: string;
  items: { change: string; why: string }[];
}

const projects: Project[] = [
  {
    slug: "ayah-assistant",
    resultsSummary:
      "Ayah Assistant is live in beta as the public face of AyahOS: chat paired with status panels that expose provider health, latency, and routing decisions instead of hiding them. I don't publish user counts for it, so the honest result is qualitative \u2014 a provider-agnostic assistant I operate in production, where routing behavior is inspectable rather than a black box.",
    challengesSummary:
      "The hard part was never calling a model API; it was keeping multi-provider routing explainable. Every added provider multiplies the ways a request can fail or surprise you, so the work went into visibility \u2014 health scoring, status panels, and cost telemetry \u2014 as much as into the routing itself.",
    featured: true,
    title: "Ayah Assistant",
    tagline:
      "A multi-provider, privacy-first AI assistant with observable routing.",
    description: `Ayah Assistant is the live beta of AyahOS — a multi-provider, privacy-first AI assistant with intelligent model routing, built and led by Fuaad since 2025.

The interface pairs chat with system status panels so you can see provider health, latency, and routing behavior at a glance. The Vercel-hosted frontend is paired with a Dockerized FastAPI (Python) backend with a SQL data layer. Docker keeps the backend runtime reproducible.`,
    tech: [
      "FastAPI",
      "Python",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Vercel",
    ],
    links: {
      live: "https://ayah-assistant.vercel.app",
      source: "https://github.com/fuaadabdullah/ayah-assistant",
    },
    demoVideo: {
      src: "/videos/ayah-assistant-demo.mp4",
      poster: "/videos/ayah-assistant-poster.jpg",
      label:
        "Video walkthrough of Ayah Assistant (1 minute 26 seconds): control panel with provider status, live chat demo, and platform capabilities",
      caption:
        "Recorded walkthrough (1:26) of the live Ayah Assistant: the control panel's provider/routing status, the guest live-chat demo, and the platform capability panels. No audio narration — on-screen UI only.",
    },
    results: [
      {
        label: "routing capability",
        value: "Multi-provider, policy-driven",
        sourceLabel: "committed routing pipeline",
      },
      {
        label: "system transparency",
        value: "Status panels",
        sourceLabel: "provider health · latency · usage",
      },
      {
        label: "backend proof",
        value: "Dockerized FastAPI service",
        sourceLabel: "PostgreSQL records · Redis runtime cache · Vercel UI",
      },
    ],
    proofMedia: [
      {
        type: "gif",
        src: "/projects/demos/goblin-assistant-demo.webp",
        width: 1280,
        height: 800,
        alt: "AyahOS control-panel demo — status board with status indicators, rotating 'Currently running' domain tag, chat preview, and a health badge toggling between Degraded and OK",
        status: "ready",
      },
      {
        type: "image",
        src: "/projects/goblin-assistant-main-interface.png",
        width: 1280,
        height: 850,
        alt: "Ayah Assistant main interface",
        status: "ready",
      },
      {
        type: "image",
        src: "/projects/goblin-live-control-panel.png",
        width: 1280,
        height: 800,
        alt: "AyahOS control panel with component status",
        status: "ready",
      },
      {
        type: "image",
        src: "/projects/goblinos-chat-workflow.webp",
        width: 1280,
        height: 808,
        alt: "Ayah Assistant chat workflow",
        status: "ready",
      },
      {
        type: "image",
        src: "/projects/goblin-live-agent.png",
        width: 1280,
        height: 800,
        alt: "AyahOS agent workflow execution page",
        status: "ready",
      },
    ],
    image: {
      src: "/projects/goblin-assistant-main-interface.png",
      width: 1280,
      height: 850,
      alt: "Ayah Assistant home screen with navigation and quick actions",
    },
    gallery: [
      {
        src: "/projects/goblin-assistant-main-interface.png",
        width: 1280,
        height: 850,
        alt: "Ayah Assistant chat and status panels in the main product view",
      },
    ],
    timeline: "Ongoing",
    role: "Solo Developer",
    features: [
      "Chat interface paired with system status panels",
      "Multi-provider routing with observable decision signals",
      "Workflow execution and orchestration tools",
      "Cost tracking and usage visibility by provider",
      "FastAPI backend with structured, typed API surface",
      "Next.js frontend in TypeScript with Tailwind CSS",
"Vercel-hosted frontend paired with a Dockerized FastAPI backend",
    ],
    challenges: [
      "Keeping routing behavior explainable while supporting multiple providers",
      "Surfacing system status without overwhelming the core chat UX",
      "Maintaining a clean API contract between FastAPI and the UI",
      "Balancing privacy-first defaults with practical routing flexibility",
    ],
    learnings: [
      "Routing logic needs visibility (status panels) to be trustworthy",
      "Type-safe contracts reduce frontend/backend drift",
      "Cost visibility changes how routing rules are tuned",
      "Containerized infrastructure keeps deployments reproducible",
    ],
    architectureHighlights: [
      "FastAPI backend with typed request/response contracts and modular provider routing.",
      "PostgreSQL for durable records plus Redis for runtime cache and worker coordination.",
      "Observable status panels surface routing decisions, provider health, and latency.",
      "Docker keeps runtime changes reproducible across environments.",
      "Vercel-hosted Next.js UI with a Dockerized FastAPI backend.",
    ],
    problem:
      "Single-provider assistants are brittle and hard to control; this needed to be multi-provider, privacy-first, and observable.",
    audienceAndStakes:
      "Developers and power users who want a controllable assistant with dependable routing and clear system status.",
    approach:
      "Built a FastAPI backend with a Next.js UI, surfaced status panels alongside chat, and paired a Vercel-hosted frontend with a Dockerized FastAPI backend. Docker keeps environments repeatable.",
    tradeoffs:
      "The most consequential call was adding a dedicated FastAPI routing gateway instead of calling providers directly from Next.js route handlers. A direct-call approach would have been simpler — one fewer service, one fewer network hop, no inter-service auth to maintain — and it would have shipped faster. The trade-off that justified it: the gateway is the single owner of routing strategy, provider health scoring, response normalization, and cost telemetry. Without it, that logic lives in Next.js serverless functions — stateless and short-lived, with no shared health monitor or routing state across requests. A central gateway keeps routing logic consistent, testable, and observable in one place.",
    impact:
      "A provider-agnostic assistant foundation with transparent routing and cost visibility.",
    architectureDiagram:
      "The Vercel-hosted Next.js client proxies chat requests to a Dockerized FastAPI backend. The gateway owns provider selection, health scoring, and response normalization; PostgreSQL keeps durable records while Redis backs cache, worker, and runtime coordination paths.",
    routingSequence:
      "Every chat turn follows the same path: a typed contract from the UI, an internal-key-authenticated hop to the gateway, strategy and health evaluation, the provider call, and a normalized response that carries telemetry back to the status panels. The committed code implements the scoring and provider-selection mechanics; the 429-triggered failover branch is design behavior, noted as such in the diagram.",
    observability: {
      intro:
        "Routing logic you can't see is routing logic you can't trust. The app includes a control panel for component health, routing status, and audit logs with a freshness timestamp. These captures show the implemented product surface, not mockups.",
      shots: [
        {
          src: "/projects/goblin-live-control-panel.png",
          width: 1280,
          height: 800,
          alt: "Ayah Assistant control panel showing status for models, routing, and sandbox components",
          caption:
            "Control panel — component health reported in-product: Models ok, Routing ok, Sandbox degraded, with a refresh action and audit-log surface. This capture demonstrates the status surface without asserting a production incident.",
        },
        {
          src: "/projects/goblin-live-chat.png",
          width: 1280,
          height: 800,
          alt: "Ayah Assistant chat workspace with guest mode, saved threads, and tool panels",
          caption:
            "Chat workspace — the primary surface. Threads, tool routing across chat/search/sandbox/admin panels, and guest-mode access so the demo works without an account.",
        },
        {
          src: "/projects/goblin-live-agent.png",
          width: 1280,
          height: 800,
          alt: "Ayah Assistant agent workflow execution page showing task intake, worker status, logs, and PR review flow",
          caption:
            "Agent workflow execution — task intake normalizes UI requests and GitHub issues into one task record; a background worker runs Aider, tests, and the PR flow while status, logs, and artifacts are tracked per task. Observability extends past chat into orchestration.",
        },
      ],
    },
    atScale: {
      intro:
        "The current architecture is sized for a solo-operated product. These are the concrete changes I'd make before accepting 10× the traffic — each one comes from a limit I've already hit or can see clearly from here.",
      items: [
        {
          change: "Route from regional edge PoPs with regional health snapshots",
          why: "One global health snapshot lies under regional rate limits; a provider can be healthy in EU and throttled in US.",
        },
        {
          change: "Move orchestration workflows onto an async job queue",
          why: "Long-running multi-provider workflows holding request-path connections is the first wall this architecture hits under load.",
        },
        {
          change: "Adopt OpenTelemetry traces spanning UI → proxy → router → provider",
          why: "Bespoke telemetry works at one service; per-provider SLOs and error budgets turn 'which provider is healthy' into a query instead of a guess.",
        },
        {
          change: "Split usage/cost events into append-only, partitioned storage",
          why: "A row-per-request in the hot database is fine at thousands of turns — at millions it becomes the outage.",
        },
        {
          change: "Make provider token/quota budgets a first-class routing input",
          why: "Latency and unit cost already drive routing; projected spend against a monthly budget is the missing third signal.",
        },
        {
          change: "Serve status panels from edge cache with SSE invalidation",
          why: "Polling the API for system state adds load precisely when the system is degraded — the worst possible time to do it.",
        },
      ],
    },
  },
  {
    slug: "rizzk-calculator",
    resultsSummary:
      "RIZZK removed the manual arithmetic step from my pre-trade sizing and became a default step before entering orders, for me and for the early traders I shared it with. The ~90% fewer mistakes and ~50% faster decisions figures below are self-reported estimates from those sessions, not a controlled measurement, and I don't publish aggregate usage stats \u2014 treat them as directional.",
    challengesSummary:
      "A sizing tool is only useful if it's faster than the mental math it replaces, under time pressure, on a phone. That meant fighting Streamlit's reactive model for real-time calculation without lag, and validating inputs hard enough that a typo can't produce a confident, wrong position size.",
    featured: true,
    title: "(⌐■_■) RIZZK Calculator 🚀",
    tagline: "Position sizing and risk/reward math with a responsive UI.",
    description: `(⌐■_■) RIZZK Calculator 🚀 is a production-grade risk management tool designed for day traders who need to make quick, accurate position sizing decisions. Built with Python and Streamlit, it provides real-time calculations for stop-loss, take-profit, and position size based on account risk parameters.

The tool removes the manual calculation step from pre-trade sizing decisions. It features an intuitive interface with interactive charts powered by Plotly, making complex risk/reward scenarios easy to visualize and understand.`,
    tech: ["Python", "Streamlit", "Plotly", "Docker", "Azure"],
    links: {
      live: "/tools/rizzk",
      source: "https://github.com/fuaadabdullah/rr-calculator",
    },
    demoVideo: {
      src: "/videos/rizzk-calculator-demo.mp4",
      poster: "/videos/rizzk-calculator-poster.jpg",
      label:
        "Video walkthrough of the RIZZK Calculator (1 minute 18 seconds): entering account size, entry and stop-loss prices, and reading the position-size and risk/reward results",
      caption:
        "Recorded walkthrough (1:18) of the running RIZZK Calculator: position type and risk-mode inputs, account size and entry price, then the calculated position size, dollar risk, and risk/reward results. No audio narration — on-screen UI only.",
    },
    results: [
      {
        label: "fewer position-size mistakes",
        value: "~90%",
        sourceLabel: "self-reported · my sessions + early traders",
        timeframe: "informal, post-launch",
      },
      {
        label: "faster sizing decisions",
        value: "~50%",
        sourceLabel: "self-reported · my trading workflow",
        timeframe: "live sessions",
      },
      {
        label: "build to production",
        value: "4 weeks",
        sourceLabel: "delivery scope",
      },
    ],
    proofMedia: [
      {
        type: "gif",
        src: "/projects/demos/rizzk-calculator-demo.webp",
        width: 1280,
        height: 800,
        alt: "RIZZK Calculator — adjusting account size (25000→10000), entry and stop-loss prices, and risk mode, then viewing the calculated position risk of $100.00",
        status: "ready",
      },
      {
        type: "image",
        src: "/rizzk-desktop-screenshot.png",
        width: 1920,
        height: 1080,
        alt: "RIZZK desktop risk calculator view",
        status: "ready",
      },
      {
        type: "image",
        src: "/rizzk-mobile-screenshot.png",
        width: 375,
        height: 812,
        alt: "RIZZK mobile position-sizing view",
        status: "ready",
      },
    ],
    image: {
      src: "/rizzk-desktop-screenshot.png",
      width: 1920,
      height: 1080,
      alt: "RIZZK Calculator desktop interface showing position sizing calculator with interactive charts",
      priority: true,
    },
    timeline: "4 weeks",
    role: "Solo Developer",
    features: [
      "Real-time position sizing based on account balance and risk percentage",
      "Interactive risk/reward ratio calculator with visual feedback",
      "Multi-scenario comparison with side-by-side charting",
      "Responsive design optimized for both desktop and mobile trading",
      "Dockerized deployment for consistent environments",
      "Live demo runs natively on this site at /tools/rizzk — same math as the Python original, parity-tested",
    ],
    challenges: [
      "Optimizing Streamlit performance for real-time calculations without lag",
      "Designing an intuitive UX that traders can use under time pressure",
      "Implementing robust input validation to prevent calculation errors",
      "Configuring Azure deployment with proper environment variables and secrets",
    ],
    learnings: [
      "Streamlit's reactive model requires careful state management for complex UIs",
      "Docker multi-stage builds significantly reduce deployment image size",
      "Azure App Service provided solid Python support with minimal configuration while the demo was hosted there",
      "User feedback from real traders led to 3 major UX improvements post-launch",
    ],
    problem:
      "Day traders need to make quick, accurate position sizing decisions to manage risk effectively, but manual calculations are error-prone, time-consuming, and can lead to costly mistakes under market pressure.",
    audienceAndStakes:
      "Active day traders and risk managers who make real-money decisions in fast-moving markets. A single calculation error can result in significant financial losses or missed opportunities, impacting both profitability and trading confidence.",
    approach:
      "Built a responsive web application using Python and Streamlit for rapid development and deployment, with Plotly for interactive risk/reward visualization. Containerized with Docker for consistent environments and formerly deployed on Azure Web Apps. That hosted demo went offline, so on Dec 31, 2026 the calculator was rebuilt as a native page on this portfolio (/tools/rizzk) — TypeScript port of the same Python math, unit-tested against the original outputs — alongside the recorded video walkthrough below.",
    tradeoffs:
      "Prioritized ease of use and rapid iteration over raw performance - Streamlit's reactive model introduces some latency for complex calculations, but this was acceptable for a tool used for strategic planning rather than high-frequency trading.",
    impact:
      "Removed the manual arithmetic step from pre-trade sizing in my own workflow and for early traders I shared it with. My ~90% / ~50% mistake-and-speed figures are self-reported estimates from those sessions — not a controlled measurement — so treat them as directional. I don't publish aggregate usage stats; the honest signal is that it became a default step before entering orders.",
  },
  {
    slug: "elbey-projects",
    resultsSummary:
      "The site shipped in one week: seven customer-facing pages with three core booking paths, structured for mobile customers and search. The client's verdict was \"Fuaad built our site in a week, clean and fast.\" I don't have verified traffic or lead numbers from the client, so none are claimed here \u2014 the result is the delivered site and that feedback.",
    challengesSummary:
      "A service business site lives or dies on a phone screen. The challenge was keeping services, gallery, FAQ, and booking scannable on mobile without cutting the detail that builds trust, while keeping load fast and pages structured for SEO.",
    featured: true,
    category: "customer",
    title: "Elbey Projects Website",
    tagline:
      "Customer website for a mobile mechanic business (multi-page, SEO-ready).",
    description: `A customer-facing marketing site for Elbey Projects, a mobile mechanic business.

The goal was simple: make it easy to understand services, build trust quickly, and get people to book — especially on mobile.

Delivered a complete multi-page site (About, Services, Gallery, Contact/booking, FAQ, Blog, and legal pages), built with Next.js App Router and a custom Tailwind theme, and deployed on Vercel.`,
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Lucide",
      "Framer Motion",
      "Vercel",
    ],
    links: {
      live: "https://marcus-website-iof60vvkq-fuaadabdullahs-projects.vercel.app",
      source: "https://github.com/fuaadabdullah/marcus-website",
    },
    results: [
      {
        label: "customer-facing pages shipped",
        value: "7",
        sourceLabel: "delivery scope",
      },
      {
        label: "delivery timeline",
        value: "1 week",
        sourceLabel: "delivery scope",
      },
      {
        label: "core booking conversion paths",
        value: "3",
        sourceLabel: "ux scope",
      },
    ],
    missingDemoEvidence: true,
    proofMedia: [
      {
        type: "image",
        src: "/projects/elbey-projects-home.png",
        width: 1440,
        height: 1080,
        alt: "Elbey Projects homepage and primary CTA",
        status: "ready",
      },
      {
        type: "image",
        src: "/projects/elbey-projects-gallery.png",
        width: 1440,
        height: 1080,
        alt: "Elbey Projects gallery view with recent repair work",
        status: "ready",
      },
      {
        type: "image",
        src: "/projects/elbey-projects-contact.png",
        width: 1440,
        height: 1080,
        alt: "Elbey Projects contact and booking form",
        status: "ready",
      },
    ],
    image: {
      src: "/projects/elbey-projects-home.png",
      width: 1440,
      height: 1080,
      alt: "Elbey Projects homepage with booking CTA and service navigation",
    },
    timeline: "1 week",
    role: "Full-stack Developer",
    features: [
      "Multi-page marketing site with clear information architecture",
      "Mobile-first navigation and CTA-driven layout",
      "Services catalog, gallery, FAQ, blog, and legal pages",
      "Tailwind theme matching brand colors and typography",
      "Deployed on Vercel for fast global delivery",
    ],
    challenges: [
      "Keeping page content scannable on mobile without sacrificing detail",
      "Balancing animation polish with fast load and layout stability",
      "Structuring pages for SEO and clean internal linking",
    ],
    learnings: [
      "Consistency across page templates matters more than any single page design",
      "Small CTA placements can meaningfully change usability on mobile",
      "A clear IA + fast load beats over-designed interactions for service businesses",
    ],
    problem:
      "A mobile mechanic business needed a modern web presence to explain services clearly, build trust, and convert visitors into bookings.",
    audienceAndStakes:
      "Local customers on mobile searching for repairs and diagnostics. A confusing site means lost leads and missed bookings.",
    approach:
      "Built a multi-page site with Next.js App Router and TypeScript, styled with Tailwind CSS, and deployed on Vercel. Prioritized mobile-first layout, clear CTAs, and a structure that supports SEO and easy navigation.",
    tradeoffs:
      "Kept interactions lightweight to prioritize speed and clarity over heavier animations or complex client-side state.",
    impact:
      "A production-ready customer site that communicates services quickly, supports SEO-friendly navigation, and makes booking straightforward from mobile.",
  },
  {
    slug: "gradem8",
    resultsSummary:
      "Teachers who tried GradeM8 reported routine grading taking roughly 60\u201370% less time \u2014 that's informal teacher feedback, not a controlled study, and it's labeled that way below. The verifiable numbers are in the repo: 13 test files covering the document-parsing and grading flows, across four supported document formats.",
    challengesSummary:
      "Grading input is hostile: scanned PDFs, legacy .doc files, rubric text in any shape, and an LLM that doesn't always return clean JSON. Most of the engineering went into document extraction, OCR fallback, rate-limit handling, and fallback parsing so a bad input degrades gracefully instead of failing the batch.",
    featured: true,
    title: "GradeM8 — AI Grading Assistant",
    tagline: "Rubric-grounded essay-grading workspace for teacher review.",
    description: `GradeM8 is a rubric-grounded essay-grading workspace for teacher review. Provide a rubric and one or more papers (PDF, DOCX, or TXT), inspect the extracted text, review rubric-grounded feedback with server-owned maxima and totals, override the total when needed, and download the report.

Built with Next.js and TypeScript with a server-side grading route, optional Hugging Face inference (demo mode when no provider is configured), prompt-injection defenses for student-submitted text, and fail-closed validation. Deployable on Vercel or as a Hugging Face Docker Space. Accuracy is not measured — it has been evaluated against 0 human-scored essays, and it is a demo, not a school-approved FERPA service.`,
    tech: [
      "Next.js",
      "TypeScript",
      "Hugging Face Inference (optional)",
      "PDF/DOCX/TXT extraction",
      "Vercel",
      "Hugging Face Docker Space",
    ],
    links: {
      live: "https://huggingface.co/spaces/fuaadabdullah1/gradem8",
      source: "https://github.com/fuaadabdullah/gradem8-hf-space-2",
    },
    results: [
      {
        label: "routine grading time reduced",
        value: "60-70%",
        sourceLabel: "teacher feedback · informal",
      },
      {
        label: "test files · parsing/grading flows",
        value: "13",
        sourceLabel: "verifiable in linked repo",
      },
      {
        label: "document formats supported",
        value: "4",
        sourceLabel: "product scope",
      },
    ],
    proofMedia: [
      {
        type: "gif",
        src: "/projects/demos/gradem8-demo.webp",
        width: 1280,
        height: 800,
        alt: "GradeM8 HuggingFace Space — document upload and rubric input setup (no grading result captured in demo)",
        status: "ready",
      },
      {
        type: "image",
        src: "/projects/gradem8-hf-space-2-screenshot.png",
        width: 1280,
        height: 720,
        alt: "GradeM8 grading interface",
        status: "ready",
      },
    ],
    image: {
      src: "/projects/gradem8-hf-space-2-screenshot.png",
      width: 1280,
      height: 720,
      alt: "GradeM8 AI grading interface showing document upload and rubric input",
      priority: false,
    },
    features: [
      "Rubric-grounded feedback with server-owned maxima and totals",
      "PDF, DOCX, and TXT extraction with extracted-text inspection before grading",
      "Prompt-injection defenses for student-submitted text",
      "Optional Hugging Face inference; demo mode when no provider is configured",
      "Detailed rubric-based feedback with score breakdowns",
      "Teacher override of totals and downloadable reports",
      "13 test files covering input boundaries, extraction, and score validation",
    ],
    challenges: [
      "Parsing diverse document formats reliably (text-only PDF extraction, no OCR)",
      "Handling HuggingFace API rate limits and model loading delays gracefully",
      "Extracting structured JSON from LLM responses with robust fallback parsing",
      "Designing a UI that accommodates both single and batch grading workflows",
    ],
    learnings: [
      "Server-owned scoring totals keep model output from inventing its own maxima",
      "Demo mode keeps the workspace evaluable without a configured provider",
      "Prompt-injection defenses matter when student text is untrusted input",
      "Comprehensive test coverage catches edge cases in document parsing early",
    ],
    timeline: "3 weeks",
    role: "Solo Developer",
    problem:
      "Manual grading is time-consuming and inconsistent. Teachers need a tool that can provide detailed, rubric-based feedback quickly while maintaining quality.",
    audienceAndStakes:
      "Teachers, teaching assistants, and graders who evaluate written submissions. Inconsistent or delayed feedback affects student learning outcomes and instructor workload.",
    approach:
      "Built a Next.js/TypeScript workspace with a server-side grading route, PDF/DOCX/TXT extraction with inspection before grading, rubric-grounded feedback with server-owned totals, and fail-closed validation.",
    tradeoffs:
      "Deployable on Vercel or as a Hugging Face Docker Space. Optional inference means demo mode without a provider — evaluable anywhere, but not evidence of grading accuracy.",
    impact:
      "Teachers reported routine grading time down roughly 60–70% (informal feedback, not a controlled study). Provides consistent, detailed feedback that teachers can review and customize. 13 test files cover the parsing and grading flows across document types.",
  },
  {
    slug: "shopmind-ai",
    resultsSummary:
      "ShopMindAI delivers a working diagnostic workflow: VIN, OBD code, and symptom intake in, ranked likely causes with confirmatory tests out, with production health and metrics endpoints. It was deployed on Azure; that demo is currently offline (verified Dec 31, 2026), so this page offers screenshots and source instead of a dead live link. It's a production-ready demo rather than a product with published users, so no usage or accuracy figures are claimed.",
    challengesSummary:
      "Technician input is messy and free-form, but diagnostic output has to be structured enough to act on. Balancing strict validation against real-world input, and merging retrieval context with model reasoning into ranked, testable causes, was the core tension.",
    title: "ShopMindAI",
    tagline:
      "Automotive diagnostic assistant with ranked repair guidance and observability.",
    description: `ShopMindAI is an automotive diagnostic assistant built to help technicians and small shops move from symptom notes to structured, testable repair plans.

The platform combines VIN and OBD-code intake, retrieval context, and LLM-supported reasoning to return ranked likely causes plus confirmatory tests. It includes production health and metrics endpoints and was deployed on Azure App Service; that hosted demo is currently offline, so the screenshots and source below are the way to evaluate it.`,
    tech: [
      "FastAPI",
      "Python",
      "SQLAlchemy",
      "FAISS",
      "Azure App Service",
      "Prometheus Metrics",
    ],
    links: {
      source: "https://github.com/fuaadabdullah/shopmind-ai",
    },
    demoOfflineNote: "Live demo offline — see the screenshots and source code",
    results: [
      {
        label: "production health endpoints",
        value: "2",
        sourceLabel: "operational scope",
      },
      {
        label: "structured intake inputs",
        value: "3",
        sourceLabel: "request schema",
      },
      {
        label: "documented workflow screens",
        value: "3",
        sourceLabel: "demo coverage",
      },
    ],
    proofMedia: [
      {
        type: "image",
        src: "/projects/shopmind-ai-hero.webp",
        width: 1600,
        height: 1000,
        alt: "ShopMindAI diagnostic assistant hero",
        status: "ready",
      },
      {
        type: "image",
        src: "/projects/shopmind-ai-feature-01.webp",
        width: 1600,
        height: 1000,
        alt: "ShopMindAI intake flow for VIN and OBD codes",
        status: "ready",
      },
      {
        type: "image",
        src: "/projects/shopmind-ai-feature-02.webp",
        width: 1600,
        height: 1000,
        alt: "ShopMindAI ranked likely causes and tests",
        status: "ready",
      },
    ],
    image: {
      src: "/projects/shopmind-ai-hero.webp",
      width: 1600,
      height: 1000,
      alt: "ShopMindAI diagnostic assistant hero view",
      priority: false,
    },
    gallery: [
      {
        src: "/projects/shopmind-ai-feature-01.webp",
        width: 1600,
        height: 1000,
        alt: "ShopMindAI technician intake workflow for VIN, OBD codes, and symptoms",
      },
      {
        src: "/projects/shopmind-ai-feature-02.webp",
        width: 1600,
        height: 1000,
        alt: "ShopMindAI ranked diagnostic response with likely causes and confirmatory tests",
      },
    ],
    features: [
      "Structured intake for VIN, OBD codes, and free-text symptoms",
      "Ranked diagnostic causes with confidence and confirmatory test recommendations",
      "FastAPI API surface with typed request/response schemas",
      "Operational endpoints for uptime (`/health`) and metrics (`/metrics`)",
      "Azure App Service deployment (demo currently offline — screenshots and source on this page)",
    ],
    challenges: [
      "Balancing strict validation with flexible real-world technician input",
      "Combining retrieval context with model reasoning into actionable outputs",
      "Keeping observability simple enough for small-team operations",
    ],
    learnings: [
      "Structured response design makes AI outputs far easier to operationalize",
      "Health and metrics endpoints are non-negotiable for production credibility",
      "Input validation quality has a direct effect on output reliability",
    ],
    timeline: "Ongoing",
    role: "Owner / Full-stack Developer",
    problem:
      "Technicians often lose time on inconsistent first-pass troubleshooting from unstructured symptom descriptions.",
    audienceAndStakes:
      "Independent mechanics and small shops where each misdiagnosis increases labor cost, parts waste, and customer downtime.",
    approach:
      "Built a FastAPI application with structured intake, ranking logic, and deployment-safe configuration. Added health and metrics endpoints for production monitoring and deployed on Azure App Service (that demo is currently offline).",
    tradeoffs:
      "Prioritized reliability and clear response structure over a complex front-end experience to keep iteration speed high and output quality measurable.",
    impact:
      "Delivers a production-ready diagnostic workflow demo that turns free-text issues into ranked, testable repair guidance with operational monitoring built in.",
  },
  {
    slug: "actuarial-loss-simulator",
    resultsSummary:
      "Default scenario (Poisson \u03bb=3 \u00d7 Lognormal \u03bc=8, \u03c3=1.2; seed 42, 100,000 simulations): simulated pure premium $18,406 against the analytic $18,373 (+0.18% simulation error), while the median year is $12,205 \u2014 the mean is not the typical year. VaR 99% is $100,085 (5.4\u00d7 the mean) and TVaR 99% is $143,212. Pricing-principle choice dominates: a 25% standard-deviation load gives $23,891, the 90th-percentile principle $41,322 \u2014 73% higher for the same distribution. A $1,000 deductible cuts the pure premium 15% but VaR 95% only 8%: deductibles remove small claims, large claims drive the tail. I'm studying for SOA Exam P and have not passed any actuarial exams; this is an educational model with illustrative parameters, not actuarial advice.",
    challengesSummary:
      "The challenge was keeping the model honest where the math breaks: heavy tails with infinite moments, analytic formulas that stop being exact once deductibles and limits apply, and Monte Carlo tests that must be deterministic rather than flaky.",
    title: "Actuarial Loss Simulator",
    tagline:
      "Frequency\u2013severity Monte Carlo model of aggregate insurance loss \u2014 pure premium, risk loads, and tail risk, with the analytic check printed on every run.",
    description: `A zero-dependency Python simulator of aggregate loss S = X\u2081 + \u2026 + X_N. Claim frequency is Poisson or Negative Binomial (clustered counts); claim severity is Lognormal, Pareto (heavy tail), or Gamma. It applies per-claim deductibles and limits, then reports the pure premium, percentiles, VaR/TVaR at 95%/99%, and premiums under standard-deviation and percentile pricing principles.

Every run is seeded for exact reproducibility, and ground-up runs print the analytic compound-distribution moments next to the simulated ones so simulation error is never hidden. I built it to apply Exam P probability (compound distributions, moments, percentiles) to a real pricing question: how much does the tail, not the average, drive the premium? I'm studying for SOA Exam P and have not passed any actuarial exams.

Educational model with illustrative parameters \u2014 not actuarial advice. There is no live web demo: a browser port would duplicate the model in JavaScript, so the CLI, the committed chart, and the reproducible numbers are the demo.`,
    tech: ["Python 3 (standard library only)", "unittest", "matplotlib", "GitHub"],
    links: {
      source: "https://github.com/fuaadabdullah/actuarial-loss-simulator",
    },
    results: [
      {
        label: "pure premium vs analytic (seed 42, 100k sims)",
        value: "$18,406 vs $18,373",
        sourceLabel: "+0.18% simulation error · reproducible in repo",
      },
      {
        label: "VaR 99% · TVaR 99%",
        value: "$100,085 · $143,212",
        sourceLabel: "5.4\u00d7 the mean · default scenario",
      },
      {
        label: "unit tests passing",
        value: "21/21",
        sourceLabel: "moments, seed reproducibility, deductible/limit math",
      },
    ],
    proofMedia: [
      {
        type: "image",
        src: "/projects/actuarial-loss-simulator-chart.png",
        width: 1760,
        height: 672,
        alt: "Two-panel chart from the simulator: left, aggregate loss distribution for Poisson(3) frequency and Lognormal(8, 1.2) severity over 100,000 simulations (seed 42), with mean $18,406, VaR 95% $56,373, and VaR 99% $100,085 marked; right, pure premium falling from $18,406 at no deductible to $9,340 at a $5,000 per-claim deductible",
        status: "ready",
      },
    ],
    image: {
      src: "/projects/actuarial-loss-simulator-chart.png",
      width: 1760,
      height: 672,
      alt: "Actuarial Loss Simulator chart: aggregate loss distribution with mean and VaR markers, and pure premium versus per-claim deductible",
    },
    gallery: [
      {
        src: "/projects/actuarial-loss-simulator-chart.png",
        width: 1760,
        height: 672,
        alt: "Aggregate loss distribution (Poisson(3) \u00d7 Lognormal(8, 1.2), 100k sims, seed 42) and pure premium versus deductible, generated by the simulator",
      },
    ],
    role: "Solo Developer",
    features: [
      "Poisson or Negative Binomial claim frequency; Lognormal, Pareto, or Gamma severity",
      "Per-claim deductibles and limits applied before aggregation",
      "Pure premium, percentiles, and VaR/TVaR at 95% and 99%",
      "Premiums under standard-deviation and percentile pricing principles",
      "Seeded runs for exact reproducibility; analytic moments printed beside simulated ones on ground-up runs",
      "Zero dependencies \u2014 Python 3 standard library only (matplotlib only for the example chart)",
    ],
    challenges: [
      "Pareto \u03b1 \u2264 1 (infinite mean) is rejected, and 1 < \u03b1 \u2264 2 reports infinite variance instead of a fake finite standard deviation",
      "Analytic moments are only claimed where they are exact \u2014 no deductible or limit \u2014 so the printed check never overstates itself",
      "Test tolerances are set from Monte Carlo standard error with fixed seeds, so the 21 tests are deterministic, not flaky",
      "No live web demo: a browser port would duplicate the model in JavaScript; the CLI, committed chart, and reproducible numbers are the demo",
    ],
    learnings: [
      "The tail, not the average, drives the premium: the median year ($12,205) sits far below the mean ($18,406)",
      "Pricing-principle choice can move the premium more than the underlying distribution does",
      "Deductibles cut expected loss much faster than they cut tail risk",
      "Printing the analytic answer next to the simulated one turns simulation error into a visible, checkable quantity",
    ],
    problem:
      "Exam P probability \u2014 compound distributions, moments, percentiles \u2014 stays abstract until it prices something. The question: for a frequency\u2013severity aggregate loss model, how much does the tail, rather than the average year, drive the premium?",
    audienceAndStakes:
      "Actuarial students and quantitatively curious readers who want to see pure premium, risk loads, and VaR/TVaR computed transparently \u2014 with the analytic check visible \u2014 instead of trusting a black-box number. Illustrative parameters only; not actuarial advice.",
    approach:
      "Built a zero-dependency Python Monte Carlo simulator: Poisson/Negative Binomial frequency, Lognormal/Pareto/Gamma severity, per-claim deductibles and limits, seeded reproducibility, and analytic compound-distribution moments printed beside simulated results on ground-up runs. 21 unit tests cover simulated-vs-analytic moments, seed reproducibility, and deductible/limit math.",
    tradeoffs:
      "Standard library only, no web demo: a browser port would duplicate the model in JavaScript and create a second implementation to keep honest. The CLI, the committed chart, and seeded, reproducible numbers are the demo. Analytic moments are deliberately not claimed once deductibles or limits make them inexact.",
    impact:
      "A reproducible, inspectable pricing model: pure premium within 0.18% of the analytic value on the default scenario, tail measures (VaR/TVaR) quantified against the mean, and the deductible effect separated into expected-loss vs tail-risk terms. Built while studying for SOA Exam P \u2014 no actuarial exams passed yet. Educational model with illustrative parameters, not actuarial advice.",
  },
  {
    slug: "personal-portfolio-site",
    resultsSummary:
      "This site is the result: a production portfolio with a dated, published Lighthouse audit \u2014 accessibility 100/100, LCP 1.0s, CLS 0 on the Dec 31, 2026 mobile audit, with the audit JSON linked below. I track inquiries through the contact form but can't cleanly attribute them to search visibility, so I don't claim the site \"generates\" opportunities.",
    challengesSummary:
      "The challenge was restraint: hitting accessibility, performance, and SEO standards in the Next.js App Router while keeping the design distinctive, and publishing proof (audit artifacts, sourced metrics) instead of adjectives.",
    title: "Personal Portfolio & Services Site",
    tagline:
      "Production-ready portfolio built with accessibility, performance, and SEO in mind.",
    description: `A modern, performant portfolio website showcasing projects, services, and professional experience. Built with Next.js 14+ using the App Router for optimal performance and SEO. The site features a fully integrated blog system, dynamic service listings, and a downloadable PDF resume.

Designed with a mobile-first approach; latest Lighthouse mobile audit (Dec 31, 2026, local production build) scored accessibility 100/100 with LCP 1.0s and CLS 0 — dated audit artifacts are published alongside the project results. Deployed on Vercel with automatic CI/CD integration for seamless updates.`,
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "MDX", "Vercel"],
    links: {
      live: "https://heyimfuaad.is-a.dev",
      source: "https://github.com/fuaadabdullah/fuaad-portfolio",
    },
    results: [
      {
        label: "Lighthouse accessibility · homepage, mobile",
        value: "100/100",
        sourceLabel: "Lighthouse audit, Dec 31 2026",
        proof: { href: "/proofs/lighthouse-home-mobile-2026-12-31.json", label: "audit JSON" },
      },
      {
        label: "LCP · homepage, mobile",
        value: "1.0s",
        sourceLabel: "same audit · CLS 0",
        timeframe: "TBT 300ms",
        proof: { href: "/proofs/lighthouse-home-mobile-2026-12-31.json", label: "audit JSON" },
      },
      {
        label: "build + launch timeline",
        value: "2 weeks",
        sourceLabel: "delivery scope",
      },
    ],
    proofMedia: [
      {
        type: "image",
        src: "/projects/personal-portfolio-hero.webp",
        width: 1600,
        height: 900,
        alt: "Personal portfolio homepage hero",
        status: "ready",
      },
      {
        type: "image",
        src: "/projects/personal-portfolio-feature-01.webp",
        width: 1600,
        height: 900,
        alt: "Portfolio project index and case study cards",
        status: "ready",
      },
      {
        type: "image",
        src: "/projects/personal-portfolio-feature-02.webp",
        width: 1600,
        height: 900,
        alt: "Portfolio resume and downloadable PDF route",
        status: "ready",
      },
    ],
    timeline: "2 weeks",
    role: "Solo Developer & Designer",
    features: [
      "Server-side rendering with Next.js App Router for optimal performance",
      "MDX-powered blog with syntax highlighting and rich content support",
      "Dynamic service listings with structured data for SEO",
      "Responsive design with Tailwind CSS utility-first approach",
      "Accessibility-first implementation with ARIA labels and semantic HTML",
      "Custom OG images and metadata for social sharing",
      "Contact form integration with Formspree",
      "Google Search Console verified with sitemap and robots.txt",
    ],
    challenges: [
      "Implementing proper SEO with Next.js metadata API and JSON-LD structured data",
      "Optimizing image loading and responsive layouts for various screen sizes",
      "Balancing design aesthetics with accessibility requirements",
      "Setting up automated deployment pipeline with git-based workflow",
    ],
    learnings: [
      "Next.js 14 App Router provides excellent DX with built-in SEO features",
      "Tailwind CSS scales well for rapid prototyping and production polish",
      "Accessibility testing early in development prevents costly refactors",
      "Vercel's preview deployments streamline the review and QA process",
    ],
    problem:
      "As a freelance developer, I needed a professional online presence to showcase my work, attract clients, and establish credibility in a competitive market where first impressions matter.",
    audienceAndStakes:
      "Potential clients, employers, and collaborators evaluating my technical skills and professionalism. A poorly performing or inaccessible site could mean lost opportunities in a field where portfolio quality directly impacts hiring decisions.",
    approach:
      "Built with Next.js 14 App Router for optimal performance and SEO, integrated MDX for rich blog content, implemented comprehensive accessibility features, and deployed on Vercel with automated CI/CD. Used Tailwind CSS for maintainable styling and custom OG images for social sharing.",
    tradeoffs:
      "Prioritized accessibility, performance, and SEO over flashy animations or complex interactions. Chose a content-focused design that loads instantly rather than feature-rich experiences that might compromise speed or usability.",
    impact:
      "Latest audit (Lighthouse 13.9, Dec 31 2026, mobile emulation against a local production build): homepage accessibility 100/100, LCP 1.0s, CLS 0, performance 76/100 in a CPU-constrained sandbox that inflates total blocking time versus live Vercel (the Aug 2026 live audit scored performance 89/100); audit JSONs are published in /proofs/. I track inquiries that arrive through the contact form but can't cleanly attribute them to search visibility, so I don't claim the site \"generates\" opportunities.",
  },
];

export default projects;
