// Mock response fallback utilities
// Checked in order, so specific topics come before generic words like "fuaad" or "hello"
export const MOCK_RESPONSES = {
  "rizzk": "RIZZK Calculator provides risk management tools for traders. The live demo is a native TypeScript page, ported from the original Python math. See the [RIZZK case study](/portfolio/rizzk-calculator) or [try the calculator](/tools/rizzk).",
  "80/20": "Fuaad applies the 80/20 principle to development: focus on core features that deliver maximum value, shipping MVPs in weeks. Read his [blog post about this approach](/blog/80-20-rule-student-projects) or [view his services](/services).",
  "services": "Fuaad offers three scoped packages: a small-business website (from $750), an automation or dashboard build (from $500), and QuickBooks setup or cleanup (from $300), each starting with a free consultation. See his [service offerings](/services) or [get in touch to discuss your project](/contact).",
  "tech": "This site runs on Next.js 16 with TypeScript, Tailwind CSS, and MDX. Clean architecture with custom AI integration. Explore the [technical details](/about) or see the [live projects](/portfolio).",
  "portfolio": "This portfolio showcases Fuaad's projects including trading tools, web applications, and development frameworks. Browse the [full portfolio](/portfolio) or [download his resume](/resume).",
  "fuaad": "Fuaad combines economics and quantitative training with full-stack development, focusing on practical web applications and developer tools. View his [professional profile](/profile) or [contact him directly](/contact).",
  "hello": "I can walk you through Fuaad's projects, tech stack, or how to get in touch. Check out his [featured projects](/portfolio) or [learn more about his background](/about)."
} as const;

export function getMockResponse(prompt: string): string {
  // Providers pass the enriched prompt, whose site context always mentions Fuaad, services, and the portfolio
  const question = prompt.match(/User question: (.*)/)?.[1] ?? prompt;
  const lower = question.toLowerCase();

  // Check for keywords
  for (const [key, response] of Object.entries(MOCK_RESPONSES)) {
    if (lower.includes(key)) {
      return response;
    }
  }

  // Default response
  return "I can help you learn about Fuaad's portfolio, projects, and technical expertise. What would you like to know? Check out his [featured projects](/portfolio) or [learn more about his background](/about).";
}
