import type { FaqItem } from "@/components/FaqList";

/**
 * Content for the unlisted /bookkeeping page — shared by direct link
 * with prospective bookkeeping clients, deliberately kept out of the
 * nav and sitemap and marked noindex.
 */
export const bookkeepingServices = [
  {
    title: "QuickBooks Online setup",
    detail:
      "New company file built around how your business actually runs: chart of accounts, products and services, sales tax settings, and bank/card feeds connected.",
  },
  {
    title: "Cleanup & catch-up",
    detail:
      "Existing books reviewed and repaired: miscategorized transactions fixed, duplicates removed, unreconciled months brought current. Scoped by how far behind the books are.",
  },
  {
    title: "Monthly bookkeeping support",
    detail:
      "Categorization, reconciliation, and a clean month-end close so your profit-and-loss and balance sheet are numbers you can act on.",
  },
  {
    title: "Tax-season readiness",
    detail:
      "Books organized so your tax preparer gets clean reports instead of a shoebox — and fewer billable hours untangling them.",
  },
];

export const bookkeepingProcess = [
  {
    title: "Free consultation",
    detail:
      "Tell me where your books stand through the contact form. We talk through what you need and whether I'm the right fit — no charge.",
  },
  {
    title: "Review & scoped quote",
    detail:
      "Access through a QuickBooks accountant invite (never share your password). I review the books and quote a fixed price for a written scope.",
  },
  {
    title: "Setup or cleanup",
    detail:
      "The work itself, with a check-in if anything looks off or needs your decision.",
  },
  {
    title: "Review & handoff",
    detail:
      "We walk through the cleaned-up reports together, and you get notes on the routine that keeps them clean.",
  },
];

export const bookkeepingFaq: FaqItem[] = [
  {
    question: "What does “starting from $300” cover?",
    answer:
      "A typical small setup or a light cleanup. Heavier catch-up work — many unreconciled months, lots of miscategorized transactions — is quoted after I review the books, in writing, before any work starts. The consultation and review are free.",
  },
  {
    question: "How do you access my QuickBooks?",
    answer:
      "Through a QuickBooks accountant invite to your company file, which you can revoke at any time. Never share your password with anyone, including me.",
  },
  {
    question: "Are you a CPA? Can you file my taxes?",
    answer:
      "I'm not a CPA or enrolled agent. I hold Intuit's Tax Exam Level 1, QuickBooks Certification Level 1, and Bookkeeping Certification (Nov 2026), and I'm a PTIN holder. My lane here is setup, cleanup, and day-to-day bookkeeping; audits and complex tax matters belong with a licensed professional, and I'll tell you plainly if that's what you need.",
  },
  {
    question: "How much experience do you have?",
    answer:
      "Straight answer: my Intuit certifications are from November 2026 and I have no paid tax seasons yet. What you get is current QuickBooks training, careful scoped work, and honest communication about what I can and can't take on — priced accordingly.",
  },
  {
    question: "Do you work remotely?",
    answer:
      "Yes — I'm based in the Atlanta area and work remotely or Atlanta-hybrid, 20–30 hours a week alongside my Georgia State coursework. Bookkeeping runs fine over an accountant invite and messages.",
  },
  {
    question: "What do you need from me?",
    answer:
      "The accountant invite, bank/card statements for any catch-up period, and answers when a transaction needs your call on what it was. The cleaner the source documents, the faster the cleanup.",
  },
];
