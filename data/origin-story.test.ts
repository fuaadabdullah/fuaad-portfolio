import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { loreChapters } from "@/data/lore";
import { faq } from "@/data/portfolio_knowledge";

const publicOriginFiles = [
  "app/page.tsx",
  "app/about/page.tsx",
  "app/lore/page.tsx",
  "data/lore.ts",
  "data/portfolio_knowledge.ts",
];

describe("public origin story", () => {
  it("keeps Jeddah / Saudi raised as the canonical public line", () => {
    const loreOrigin = loreChapters[0]?.body.join(" ") ?? "";
    const shortBio = faq.find((pair) =>
      pair.answer.includes("born and raised in Jeddah"),
    );

    expect(loreOrigin).toMatch(/Born in Jeddah/);
    expect(loreOrigin).toMatch(/Saudi raised|raised there/i);
    expect(shortBio?.answer).toMatch(/born and raised in Jeddah, now Atlanta-based/);

    for (const relativePath of publicOriginFiles) {
      const source = readFileSync(
        path.join(process.cwd(), relativePath),
        "utf8",
      );
      expect(source).not.toMatch(/Philadelphia/i);
    }
  });
});
