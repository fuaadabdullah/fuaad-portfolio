import type { FaqItem } from "@/components/FaqList";

export interface ServiceOffering {
  slug: string;
  title: string;
  /** Starting-from amount, e.g. "$750". Rendered with a "Starting from" label. */
  price: string;
  summary: string;
  /** Who the package fits, in one line. */
  bestFor: string;
  /** Only set where a real delivery supports the claim. */
  turnaround?: string;
  whatYouGet: string[];
  whyItMatters: string;
  howItWorks: string[];
  caseStudy?: {
    title: string;
    summary: string;
    href: string;
    liveHref?: string;
    images: {
      src: string;
      alt: string;
      width: number;
      height: number;
    }[];
  };
}

/**
 * The three productized packages. Prices are starting-from figures: the
 * final price is quoted against a written scope after the free
 * consultation, before any work starts.
 */
export const services = [
  {
    slug: "small-business-website",
    title: "Small-Business Website",
    price: "$750",
    turnaround: "Recent client site shipped in 1 week",
    summary:
      "A launch-ready website for a small business: clear services, an easy booking or contact path, and a design that holds up on a phone.",
    bestFor: "Local and service businesses that need customers to find them, trust them, and book.",
    whatYouGet: [
      "Custom design (no template clone) around your services and brand",
      "Core pages scoped to your business — home, services, about, contact/booking, FAQ as needed",
      "Responsive layout for mobile, tablet, and desktop",
      "Basic SEO: meta tags, sitemap, clean URLs",
      "Deployed on your own domain, in accounts you own",
      "Walkthrough at handoff so you know how to update it",
    ],
    whyItMatters:
      "Most customers check you out on a phone before they call. A fast, clear site with an obvious next step turns that check into a booking instead of a bounce — and it stays yours, on your domain and your accounts.",
    howItWorks: [
      "Free consultation: your business, your customers, what the site needs to do",
      "Written scope and fixed quote before work starts",
      "Build with a staging link you can preview as it comes together",
      "Polish pass: accessibility, spacing, performance",
      "Launch on your domain + walkthrough + small fixes",
    ],
    caseStudy: {
      title: "Elbey Projects",
      summary:
        "Recent shipped example: a conversion-focused multi-page site for a mobile mechanic business with booking paths, service pages, and SEO-friendly structure.",
      href: "/portfolio/elbey-projects",
      liveHref: "https://marcus-website-iof60vvkq-fuaadabdullahs-projects.vercel.app",
      images: [
        {
          src: "/projects/elbey-projects-home.png",
          alt: "Elbey Projects homepage with primary booking CTA",
          width: 1440,
          height: 1080,
        },
        {
          src: "/projects/elbey-projects-contact.png",
          alt: "Elbey Projects booking form and lead capture page",
          width: 1440,
          height: 1080,
        },
      ],
    },
  },
  {
    slug: "automation-dashboard",
    title: "Automation / Dashboard Build",
    price: "$500",
    summary:
      "One manual workflow turned into software: a small automation, a dashboard over your existing data, or a focused internal tool.",
    bestFor: "Owners and small teams losing hours to spreadsheets, copy-paste, and manual reporting.",
    whatYouGet: [
      "One scoped workflow automated, or one dashboard built over your existing data",
      "Built around the tools you already use — spreadsheets, forms, or an existing API",
      "Clean, readable output: the numbers you check, without the manual assembly",
      "Deployed and documented so it keeps running after handoff",
      "Walkthrough so your team can use it without me",
    ],
    whyItMatters:
      "The work that eats a small team's week is rarely the hard part — it's re-typing, re-checking, and re-assembling the same information. Automating that one workflow gives the hours back every week, not once.",
    howItWorks: [
      "Free consultation: walk me through the manual process as it runs today",
      "Written scope and fixed quote before work starts",
      "Build against sample data first, so you see real output early",
      "Test with your actual workflow and adjust",
      "Deploy + documentation + walkthrough",
    ],
  },
  {
    slug: "quickbooks-setup-cleanup",
    title: "QuickBooks Setup / Cleanup",
    price: "$300",
    summary:
      "QuickBooks Online set up properly for a new business, or an existing set of books cleaned up so the numbers are usable again.",
    bestFor: "New businesses starting in QuickBooks, and owners whose books have drifted behind.",
    whatYouGet: [
      "New-company setup: chart of accounts matched to how your business actually runs",
      "Or cleanup: review of existing books, miscategorized transactions, and unreconciled periods",
      "Categorization rules so repeat transactions land in the right place",
      "Reconciliation catch-up, scoped by how many months are behind",
      "Handoff notes: what was changed, and the routine to keep it clean",
    ],
    whyItMatters:
      "Messy books make every other decision guesswork — pricing, taxes, whether the business is actually profitable. A clean setup and a simple monthly routine keep the numbers trustworthy without hiring a full-time bookkeeper.",
    howItWorks: [
      "Free consultation: where your books stand and what you need from them",
      "Access through a QuickBooks accountant invite — never share your password",
      "Written scope and fixed quote before work starts",
      "Setup or cleanup, with a check-in if anything looks off",
      "Review together + handoff notes",
    ],
  },
] satisfies ServiceOffering[];

/** How every package runs, start to finish. */
export const servicesProcess = [
  {
    title: "Free consultation",
    detail:
      "Send a message through the contact form. We talk through what you need and whether I'm the right fit — no charge, no obligation.",
  },
  {
    title: "Scoped quote",
    detail:
      "You get a written scope and a fixed price for it. The prices on this page are starting-from figures; your quote is the number you actually pay.",
  },
  {
    title: "Build",
    detail:
      "Work happens in the open: a staging link for websites, sample-data output for automations, check-ins for bookkeeping.",
  },
  {
    title: "Launch & handoff",
    detail:
      "Everything lands in accounts you own, with a walkthrough and notes so you're not dependent on me to use it.",
  },
];

export const servicesFaq: FaqItem[] = [
  {
    question: "What does “starting from” mean?",
    answer:
      "It's the floor for a typical small scope, not a bait price. After the free consultation you get a written scope with a fixed quote, and no work starts until you've agreed to both. If your project is bigger than the starting scope, the quote says so plainly before you commit.",
  },
  {
    question: "How long does a project take?",
    answer:
      "It depends on scope, and the quote includes a timeline. As a reference point, the Elbey Projects client website — seven customer-facing pages — shipped in one week. I won't promise that pace for every project; I'd rather give you a date I can hit.",
  },
  {
    question: "What do you need from me to start?",
    answer:
      "A conversation about the goal, whatever content or data already exists (services list, photos, spreadsheets, current books), and one person who can answer questions and approve the result. For QuickBooks work, access goes through an accountant invite — never share your password with anyone, including me.",
  },
  {
    question: "Who owns the website and accounts?",
    answer:
      "You do. Sites launch on your domain in accounts under your name, and bookkeeping stays in your QuickBooks company. I hand over the walkthrough and notes so you can run things without me.",
  },
  {
    question: "Are you a CPA?",
    answer:
      "No. I hold Intuit's Tax Exam Level 1, QuickBooks Certification Level 1, and Bookkeeping Certification (Nov 2026), and I'm a PTIN holder — but I'm not a CPA or enrolled agent, and I don't present as one. Setup, cleanup, and day-to-day bookkeeping are my lane; audits and complex tax matters belong with a licensed professional, and I'll say so if that's what you need.",
  },
  {
    question: "Do you work remotely?",
    answer:
      "Yes. I'm based in the Atlanta area and work remotely or Atlanta-hybrid, 20–30 hours a week alongside my Georgia State coursework. Most projects run fine over messages and a staging link.",
  },
  {
    question: "What if my project doesn't fit a package?",
    answer:
      "Send it through the contact form anyway. The packages cover the most common shapes of work; if yours is different, I'll either scope it honestly or tell you I'm not the right fit.",
  },
];

export const servicesSummaryCard = {
  title: "Consulting",
  description:
    "Small-business websites, automation and dashboard builds, and QuickBooks setup/cleanup — scoped packages with starting-from prices.",
  href: "/services",
  ctaLabel: "View services",
};
