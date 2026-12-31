// The Lore page: Fuaad's story in numbered chapters, carousel-style —
// the format his own saved posts gravitate to (chapter cards, quote cards,
// photo dumps). Original writing only; facts verified Dec 31, 2026.

export interface LoreChapter {
  era: string;
  title: string;
  body: string[];
  tags: string[];
}

export const loreChapters: LoreChapter[] = [
  {
    era: "Chapter 01 · Jeddah",
    title: "Saudi raised",
    body: [
      "Born in Jeddah, raised there for roughly sixteen years. Arabic at home and in the street, English everywhere else — switching between the two is still just how my brain works.",
      "Soccer was the default setting. Faith was (and is) the operating system: how I move, what I care about, how I try to treat people.",
    ],
    tags: ["Jeddah", "Arabic + English", "soccer"],
  },
  {
    era: "Chapter 02 · Atlanta",
    title: "New city, same curiosity",
    body: [
      "Came to the US to keep studying and stretch my world a bit. Landed in the Atlanta metro and stayed — Georgia State, economics, and a city that rewards people who build things.",
      "Atlanta will humble you and hype you in the same week. I respect that.",
    ],
    tags: ["Atlanta", "Georgia State", "economics"],
  },
  {
    era: "Chapter 03 · The markets",
    title: "Risk taught me first",
    body: [
      "Before the code, there were charts. Trading made economics immediate: incentives, uncertainty, and downside stopped being textbook words and started being money.",
      "The lesson that stuck wasn't how to win — it was position sizing. Decide what you can afford to lose before you enter, then respect the number. That idea now runs everything I build.",
    ],
    tags: ["trading", "risk first", "discipline"],
  },
  {
    era: "Chapter 04 · The builder arc",
    title: "If the tool doesn't exist, build it",
    body: [
      "RIZZK Calculator came from my own trading workflow. GradeM8 came from watching grading eat teachers' weekends. A client site for a mobile mechanic proved I could ship for real people, fast.",
      "Then AyahOS — my own AI assistant platform, now in live beta. Every project is the same move: find the friction, build the smallest real thing, measure, iterate.",
    ],
    tags: ["RIZZK", "GradeM8", "AyahOS", "freelance"],
  },
  {
    era: "Chapter 05 · Certified",
    title: "Numbers, but make it official",
    body: [
      "November 2026: Intuit Tax Exam Level 1, QuickBooks Certification Level 1, Intuit Bookkeeping, plus ProAdvisor CPEs — and a PTIN. Zero paid tax seasons so far, and I'll say that plainly until it changes.",
      "Tax and bookkeeping are the same discipline as trading, pointed at other people's peace of mind: clean records, honest numbers, no surprises in April.",
    ],
    tags: ["Intuit Tax", "QuickBooks", "PTIN holder"],
  },
  {
    era: "Chapter 06 · Now",
    title: "Economics → actuarial",
    body: [
      "GSU BS in Economics in progress — 60 of 120 credits, target May 2028 — working toward actuarial science and studying for SOA Exam P. Probability is just risk with better notation.",
      "Freelance building 20–30 hours a week, AyahOS in beta, and a study log that keeps me honest. The arc isn't finished. That's the point.",
    ],
    tags: ["60/120 credits", "Exam P", "May 2028"],
  },
];

// Original one-liners in Fuaad's voice (quote-card format).
export const loreQuotes: string[] = [
  "Low noise, high clarity, data first, ego last.",
  "Decide what you can afford to lose before you enter.",
  "Build the smallest real thing. Measure. Iterate.",
  "Clean records, honest numbers, no surprises.",
];

// The saved-folder energy: themes Fuaad actually collects, as interests.
export const loreFolders = [
  {
    name: "Mindset",
    note: "Stoicism, habits, discipline. The saved folder that never gets old.",
  },
  {
    name: "Markets & money",
    note: "Trading psychology, wealth mechanics, how money actually moves.",
  },
  {
    name: "Atlanta culture",
    note: "Music, comedy, the city being the city. If you know, you know.",
  },
  {
    name: "Cars",
    note: "A long-running 350Z/370Z research project. Marketplace is my second home.",
  },
  {
    name: "Photo dumps",
    note: "Carousels over single shots. The story is in the sequence.",
  },
  {
    name: "The grind, documented",
    note: "Transformations, study logs, build-in-public. Proof over promises.",
  },
] as const;
