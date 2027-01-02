#!/usr/bin/env node

import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function captureScreenshots(): Promise<void> {
  const browser = await chromium.launch({ headless: true });

  try {
    const page = await browser.newPage();
    const url = "https://rizzk-calculator-demo-eus2-f1.azurewebsites.net";

    console.log("Capturing desktop screenshot...");
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto(url, { waitUntil: "networkidle", timeout: 30000 });
    await page.waitForTimeout(2000);
    const desktopPath = path.join(__dirname, "../public/rizzk-desktop-screenshot.png");
    await page.screenshot({ path: desktopPath, fullPage: false });
    console.log(`Desktop screenshot saved: ${desktopPath}`);

    console.log("Capturing mobile screenshot...");
    await page.setViewportSize({ width: 375, height: 812 });
    await page.reload({ waitUntil: "networkidle" });
    await page.waitForTimeout(2000);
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
