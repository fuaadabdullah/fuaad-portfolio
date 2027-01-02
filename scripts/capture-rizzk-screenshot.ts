#!/usr/bin/env node

import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const demoUrl =
  process.env.RIZZK_DEMO_URL ?? "http://[::1]:3000/tools/rizzk";

async function captureScreenshots(): Promise<void> {
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await browser.newPage();

    console.log(`Capturing desktop screenshot from ${demoUrl}...`);
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto(demoUrl, { waitUntil: "networkidle", timeout: 30000 });
    await page.getByRole("heading", { name: /RIZZK Calculator/i }).waitFor();
    const desktopPath = path.join(__dirname, "../public/rizzk-desktop-screenshot.png");
    await page.screenshot({ path: desktopPath, fullPage: false });
    console.log(`Desktop screenshot saved: ${desktopPath}`);

    console.log("Capturing mobile screenshot...");
    await page.setViewportSize({ width: 375, height: 812 });
    await page.reload({ waitUntil: "networkidle" });
    await page.getByRole("heading", { name: /RIZZK Calculator/i }).waitFor();
    const mobilePath = path.join(__dirname, "../public/rizzk-mobile-screenshot.png");
    await page.screenshot({ path: mobilePath, fullPage: false });
    console.log(`Mobile screenshot saved: ${mobilePath}`);
  } finally {
    await browser.close();
  }
}

captureScreenshots().catch((error: unknown) => {
  console.error("Error capturing screenshots:", error);
  process.exit(1);
});
