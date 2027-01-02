#!/usr/bin/env node

import { execFileSync } from "node:child_process";
import { mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { chromium } from "@playwright/test";

const BASE = process.env.AYAH_DEMO_URL ?? "https://ayah-assistant.vercel.app";
const ROOT = process.cwd();
const PROJECTS = path.join(ROOT, "public/projects");
const DEMOS = path.join(PROJECTS, "demos");
const VIDEOS = path.join(ROOT, "public/videos");
const VIDEO_TMP = path.join(ROOT, ".tmp-ayah-video");
const VIEWPORT = { width: 1440, height: 900 };

async function waitForHome(page) {
  await page.goto(`${BASE}/`, { waitUntil: "networkidle", timeout: 45000 });
  await page.getByRole("heading", { name: "Control panel" }).waitFor({ timeout: 20000 });
  await page.getByRole("button", { name: "Refresh status" }).click();
  await page.getByText(/Updated 20/).waitFor({ timeout: 20000 });
}

async function waitForChat(page) {
  await page.goto(`${BASE}/chat?guest=1`, { waitUntil: "networkidle", timeout: 45000 });
  await page.getByRole("heading", { name: "What can I help you with?" }).waitFor({ timeout: 20000 });
  await page.getByText(/Live gateway|Offline/).waitFor({ timeout: 20000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1200);
}

async function capture(page, filePath) {
  await page.screenshot({ path: filePath, fullPage: false });
  console.log(`saved ${path.relative(ROOT, filePath)}`);
}

async function main() {
  await mkdir(PROJECTS, { recursive: true });
  await mkdir(DEMOS, { recursive: true });
  await mkdir(VIDEOS, { recursive: true });
  await rm(VIDEO_TMP, { recursive: true, force: true });
  await mkdir(VIDEO_TMP, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const desktop = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 1,
  });
  const page = await desktop.newPage();

  await waitForHome(page);
  await capture(page, path.join(PROJECTS, "ayah-assistant-home.png"));
  await capture(page, path.join(VIDEOS, "ayah-assistant-poster.jpg"));

  await waitForChat(page);
  await capture(page, path.join(PROJECTS, "ayah-assistant-chat.png"));

  await page.goto(`${BASE}/sandbox`, { waitUntil: "networkidle", timeout: 45000 });
  await page.getByRole("heading", { name: "Safe Experiments" }).waitFor({ timeout: 20000 });
  await capture(page, path.join(PROJECTS, "ayah-assistant-sandbox.png"));

  await page.goto(`${BASE}/agent`, { waitUntil: "networkidle", timeout: 45000 });
  await page.getByRole("heading", { name: /Submit a repo task/i }).waitFor({ timeout: 20000 });
  await capture(page, path.join(PROJECTS, "ayah-assistant-agent.png"));

  await desktop.close();

  const recorder = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 1,
    recordVideo: { dir: VIDEO_TMP, size: VIEWPORT },
  });
  const videoPage = await recorder.newPage();
  await waitForHome(videoPage);
  await videoPage.waitForTimeout(1800);
  await waitForChat(videoPage);
  await videoPage.waitForTimeout(1800);
  await videoPage.goto(`${BASE}/sandbox`, { waitUntil: "networkidle", timeout: 45000 });
  await videoPage.getByRole("heading", { name: "Safe Experiments" }).waitFor({ timeout: 20000 });
  await videoPage.waitForTimeout(1800);
  await videoPage.goto(`${BASE}/agent`, { waitUntil: "networkidle", timeout: 45000 });
  await videoPage.getByRole("heading", { name: /Submit a repo task/i }).waitFor({ timeout: 20000 });
  await videoPage.waitForTimeout(1800);
  await videoPage.goto(`${BASE}/`, { waitUntil: "networkidle", timeout: 45000 });
  await videoPage.waitForTimeout(1500);
  const video = videoPage.video();
  await recorder.close();
  await browser.close();

  if (video === null) {
    throw new Error("Playwright did not produce a walkthrough video");
  }
  const webmPath = await video.path();
  const mp4Path = path.join(VIDEOS, "ayah-assistant-demo.mp4");
  const webpPath = path.join(DEMOS, "ayah-assistant-demo.webp");
  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-ss",
      "0.8",
      "-i",
      webmPath,
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-crf",
      "22",
      "-preset",
      "medium",
      "-movflags",
      "+faststart",
      "-an",
      mp4Path,
    ],
    { stdio: "inherit" },
  );
  execFileSync(
    "ffmpeg",
    [
      "-y",
      "-i",
      mp4Path,
      "-vf",
      "fps=2,scale=1280:800:flags=lanczos",
      "-loop",
      "0",
      "-an",
      "-quality",
      "48",
      webpPath,
    ],
    { stdio: "inherit" },
  );
  console.log(`wrote ${path.relative(ROOT, mp4Path)} and ${path.relative(ROOT, webpPath)}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
