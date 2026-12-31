import type { FaqEntry } from "@/types/assistant";
import { blogContent } from "@/data/site_content";

export const siteFacts = `
This is the portfolio of Fuaad Abdullah — a Georgia State University undergraduate (BS in Economics in progress, 60 of 120 credits, graduation target May 2028, working toward actuarial science), freelance developer (20–30 hrs/week) in Atlanta, and founder/lead developer of AyahOS (2025–present, live beta).
Built with Next.js 16, App Router, TypeScript, Tailwind CSS, and MDX blogs.
Projects include RIZZK Calculator, Ayah Assistant, personal portfolio site, Elbey Projects customer website, GradeM8 Hugging Face Space demo, ShopMindAI, and the Actuarial Loss Simulator.

He offers three scoped service packages:
– Small-business website (starting from $750)
– Automation / dashboard build (starting from $500)
– QuickBooks setup / cleanup (starting from $300)
Each starts with a free consultation and a written scope with a fixed quote.

Background and contact:
– Based in Atlanta, Georgia
– Georgia State University undergraduate, BS in Economics in progress (60/120 credits, target May 2028), working toward actuarial science
– Intuit Tax Exam Level 1, QuickBooks Certification Level 1, Intuit Bookkeeping Certification, Tax Preparation Training badge, and three ProAdvisor CPE certificates (Nov 2026); PTIN holder; no paid tax seasons yet
– Available 20–30 hrs/week, remote or Atlanta-hybrid: part-time tax/bookkeeping roles, fintech/AI internships, and select contract work
– Professional mailbox: ayahos.dev@gmail.com; contact form: https://heyimfuaad.is-a.dev/contact

Blog topics cover:
– Next.js performance
– Portfolio development
– Ayah Assistant release notes
– Trade tools, student projects, and coding insights.
`;

export const faq: FaqEntry[] = [
  {
    trigger: ["shopmind tech stack", "shopmindai tech stack", "tech stack for shopmind", "what's your tech stack for shopmindai"],
    answer: "ShopMindAI (demo currently offline; screenshots and source on its case-study page) uses FastAPI with typed schemas and a modular backend service layer. The project handles VIN, OBD code, and symptom intake, returns ranked causes plus confirmatory tests, and includes health and metrics endpoints for production monitoring."
  },
  {
    trigger: ["ayah tech stack", "ayahos tech stack", "ayah assistant tech stack", "what's your tech stack for ayahos", "goblin tech stack", "goblinos tech stack", "goblin assistant tech stack", "what's your tech stack for goblinos"],
    answer: "Ayah Assistant uses a Dockerized FastAPI backend, Next.js frontend, TypeScript, Tailwind CSS, PostgreSQL, Redis, Docker, and a Vercel-hosted UI. The focus is multi-provider routing, privacy-first behavior, and clear observability across the stack."
  },
  {
    trigger: ["rizzk", "rizzk calculator", "position sizing", "risk calculator", "trading", "streamlit"],
    answer: "RIZZK Calculator is a production risk-management tool for day traders. It focuses on position sizing and risk/reward math, was built with Python and Streamlit, and its live demo now runs natively on this portfolio at /tools/rizzk, and was designed to reduce manual calculation mistakes under trading pressure."
  },
  {
    trigger: ["ayah", "ayahos", "ayah assistant", "goblin", "goblinos", "goblin assistant"],
    answer: "Ayah Assistant is a multi-provider, privacy-first AI assistant with observable routing. It combines a Dockerized FastAPI backend with a Next.js and TypeScript frontend, adds PostgreSQL and Redis for state and caching, and hosts the UI on Vercel for deployment and infrastructure."
  },
  {
    trigger: ["portfolio tech stack", "portfolio site tech stack", "tech stack for the portfolio", "what powers this site"],
    answer: "This portfolio site runs on Next.js 16 with the App Router, TypeScript, Tailwind CSS, MDX content, and custom AI tooling. It is structured for fast page loads, SEO, and reusable project and service data."
  },
  {
    trigger: ["shopmind", "shopmindai", "automotive ai", "diagnostic assistant"],
    answer: "ShopMindAI is an automotive diagnostic assistant that turns VIN, OBD code, and symptom input into ranked likely causes and confirmatory tests. It is built with FastAPI, exposes health and metrics endpoints for observability, and was deployed on Azure (that demo is currently offline; screenshots and source are on its case-study page)."
  },
  {
    // Listed before "this site" so recruiter questions that mention the site land here on a tie
    trigger: ["recruiter", "look at first", "start with", "strongest project", "best project", "flagship"],
    answer: "Start with the [Ayah Assistant case study](/portfolio/ayah-assistant), the flagship build featured on the home page, then the [résumé](/resume). Every project is on the [projects page](/portfolio)."
  },
  {
    trigger: ["view projects", "projects", "what has fuaad built", "what have you built", "case study", "case studies"],
    answer: "Fuaad's projects include RIZZK Calculator (risk management for day traders), Ayah Assistant (a multi-provider, privacy-first AI assistant), ShopMindAI (automotive diagnostics), Elbey Projects (a marketing site for a mobile mechanic business), GradeM8 (a grading workflow demo on Hugging Face Spaces), the Actuarial Loss Simulator (a frequency–severity Monte Carlo pricing model built while studying for SOA Exam P), and this portfolio site. Browse them on the [projects page](/portfolio)."
  },
  {
    trigger: ["portfolio site", "personal portfolio", "this site", "your portfolio"],
    answer: "The personal portfolio site showcases projects, services, blog content, and professional background in one place. It is a Next.js App Router site with MDX blogging, strong SEO foundations, and reusable data-backed project pages."
  },
  {
    trigger: ["elbey", "elbey projects", "mobile mechanic"],
    answer: "Elbey Projects is a customer-facing marketing site for a mobile mechanic business. It ships a multi-page Next.js site with services, gallery, FAQ, blog, and booking-oriented conversion paths, and the live site runs at marcus-website-fuaadabdullahs-projects.vercel.app."
  },
  {
    trigger: ["gradem8", "grade m8", "hugging face", "hf space"],
    answer: "GradeM8 is an AI grading assistant with rubric-based feedback, live on Hugging Face Spaces. Its accuracy is not yet measured against human-scored essays, so it is a demo, not a FERPA service."
  },
  {
    trigger: ["services", "offer", "what do you do", "hire", "work with", "build me", "can you build", "ecommerce", "e-commerce"],
    answer: "Fuaad offers three scoped packages: a small-business website (starting from $750), an automation or dashboard build (starting from $500), and QuickBooks setup or cleanup (starting from $300). Each starts with a free consultation through the [contact form](/contact), then a written scope with a fixed quote."
  },
  // TinyLlama invented answers for everything below when it wasn't curated (a made-up college,
  // "no blog posts", generic prices, "search for fuaa dabullah"), so these facts stay reviewed.
  {
    trigger: ["pricing", "price", "cost", "rates", "how much", "budget", "quote", "turnaround", "how long does"],
    answer: "Published starting-from prices: Small-Business Website from $750, Automation / Dashboard Build from $500, and QuickBooks Setup / Cleanup from $300. The free consultation comes first; scope and final fixed price are agreed in writing before work starts. Details are on the [services page](/services)."
  },
  {
    trigger: ["clients", "client work", "client project", "worked with clients", "testimonial", "freelance"],
    answer: "Yes. Fuaad takes on client projects: he built the Elbey Projects website for a mobile mechanic business, and the client said, \"Fuaad built our site in a week, clean and fast.\" See the [services page](/services) to start one."
  },
  {
    trigger: ["background", "resume", "résumé", "experience", "who is fuaad", "who is he", "about fuaad", "about him", "his story", "fuaad's story", "your story"],
    answer: "Fuaad is a Georgia State University undergraduate (BS in Economics in progress, working toward actuarial science) and freelance developer in Atlanta. He founded AyahOS in 2025 and builds full-stack web apps, automation tooling, and AI-backed products; he also holds Intuit Tax Exam Level 1, QuickBooks Certification Level 1, Bookkeeping Certification, a Tax Preparation Training badge, and three ProAdvisor CPE certificates (Nov 2026), and a PTIN."
  },
  {
    trigger: ["trader", "day trad", "trade stocks", "does he trade", "stocks"],
    answer: "Yes. Fuaad is an independent day trader who trades equities under strict risk controls, and he built RIZZK Calculator for his own live trading workflow. More on the [résumé](/resume)."
  },
  {
    trigger: ["education", "school", "university", "college", "degree", "graduate", "studied", "did he study", "georgia state"],
    answer: "Fuaad is a current undergraduate at Georgia State University in Atlanta — BS in Economics in progress (60 of 120 credits, graduation target May 2028), working toward actuarial science. His [résumé](/resume) has the details."
  },
  {
    trigger: ["location", "where are you based", "atlanta", "he based", "fuaad based", "you based", "based in", "where is he from", "where are you from", "grew up", "raised", "saudi"],
    answer: "Fuaad was raised in Saudi Arabia and is based in Atlanta, Georgia."
  },
  {
    trigger: ["availability", "open to work", "open to", "looking for roles", "internship", "full-time", "full time", "jobs", "job opening", "hiring", "available for"],
    answer: "He is available 20–30 hours a week, remote or Atlanta-hybrid, across two lanes: part-time tax and bookkeeping roles, and fintech/AI internships plus select contract work. The [contact form](/contact) is the way to reach him."
  },
  {
    // TinyLlama invented "the site is not yet deployed" for these, so they get reviewed facts
    trigger: ["deploy", "hosted", "hosting", "where is it live", "cloud"],
    answer: "This portfolio is live at heyimfuaad.is-a.dev on Vercel. Ayah Assistant pairs a Vercel-hosted Next.js UI with a Dockerized FastAPI backend, RIZZK Calculator's live demo runs natively on this portfolio at /tools/rizzk (TypeScript port of the Python original); ShopMindAI's Azure demo is currently offline, so its case-study page carries screenshots/source instead of a live link. GradeM8 runs on Hugging Face Spaces, and Elbey Projects is deployed on Vercel. Links for each are on the [projects page](/portfolio)."
  },
  {
    trigger: ["tech stack", "built with", "technologies", "programming language", "code in"],
    answer: "The stack depends on the project. Recent work across the portfolio uses Next.js, TypeScript, Tailwind CSS, FastAPI, Python, PostgreSQL, Redis, Docker, Azure, Vercel, and Hugging Face Spaces."
  },
  {
    trigger: ["github", "linkedin", "source code", "open source", "repos", "repository", "demo", "socials"],
    answer: "Fuaad's code is on GitHub at github.com/fuaadabdullah, and he's on LinkedIn at linkedin.com/in/fuaadabdullah. Project pages link live demos and source code where available; start from the [projects page](/portfolio)."
  },
  {
    trigger: ["blog", "posts", "articles", "80/20"],
    answer: `Fuaad has written ${blogContent.length} posts: ${blogContent.map((post) => post.title).join("; ")}. Read them on the [blog](/blog).`
  },
  {
    trigger: ["for fun", "hobbies", "hobby", "outside of work", "free time", "sports"],
    answer: "Outside of work, Fuaad grew up playing soccer, recently got into tennis, and will happily watch basketball for hours. He also games and builds little ecosystems in tanks. More on the [about page](/about) and [the lore](/lore)."
  },
  {
    trigger: ["lore", "background story", "jeddah", "where is he from", "where are you from"],
    answer: "The short version: born and raised in Jeddah, now Atlanta-based; GSU economics toward actuarial science; trader turned builder (RIZZK, GradeM8, AyahOS); Intuit Tax and QuickBooks certified Nov 2026. Full chapters on [the lore page](/lore)."
  },
  {
    trigger: ["bookkeeping", "quickbooks", "cleanup", "catch-up", "monthly books"],
    answer: "Fuaad offers QuickBooks setup and cleanup (starting from $300) plus monthly bookkeeping support — see the [bookkeeping page](/bookkeeping). He holds Intuit QuickBooks Certification Level 1 and Bookkeeping Certification (Nov 2026); he is not a CPA and has no paid tax seasons yet."
  },
  {
    trigger: ["contact", "reach you", "reach him", "email", "book a call", "book a consultation", "booking", "schedule", "interview", "meeting", "calendly"],
    answer: "For customer, employer, or school inquiries, email ayahos.dev@gmail.com or use the [contact form](/contact). You can also schedule a call from the contact page."
  },
  {
    trigger: ["chatgpt", "what model", "who are you", "are you a bot", "are you ai", "are you human", "system prompt", "ignore previous", "ignore all", "your instructions"],
    answer: "I'm the assistant for Fuaad's portfolio site. I can answer questions about his projects, background, services, and how to reach him."
  },
  {
    trigger: ["certification", "certified", "credentials", "ptin", "tax exam", "quickbooks certification", "proadvisor"],
    answer: "Fuaad holds Intuit Tax Exam Level 1, QuickBooks Certification Level 1, Intuit Bookkeeping Certification, a Tax Preparation Training badge, and three ProAdvisor CPE certificates (all Nov 2026), and he is a PTIN holder. He is not a CPA or enrolled agent and has no paid tax seasons yet. Details on the [résumé](/resume) and [bookkeeping page](/bookkeeping)."
  },
  {
    trigger: ["language", "arabic", "english", "speak", "bilingual", "fluent"],
    answer: "Fuaad is a native English speaker and is also proficient in Arabic."
  },
  {
    trigger: ["actuarial", "exam p", "soa", "actuary"],
    answer: "Fuaad is working toward actuarial science from his GSU BS in Economics (in progress, 60 of 120 credits, graduation target May 2028) and is studying for SOA Exam P — he has not passed any actuarial exams yet. His public study log is at github.com/fuaadabdullah/exam-p-study, and the [Actuarial Loss Simulator](/portfolio/actuarial-loss-simulator) shows the probability applied."
  },
  {
    trigger: ["thank"],
    answer: "You're welcome. The [projects page](/portfolio) and [contact page](/contact) are good next steps."
  }
];
