#!/usr/bin/env node

import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawn, type ChildProcess, type SpawnOptions } from "node:child_process";
import http from "node:http";
import https from "node:https";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PDF_PATH = path.join(__dirname, "../public/Fuaad_Abdullah_Resume.pdf");
const HOST = process.env.RESUME_HOST !== undefined && process.env.RESUME_HOST !== ""
  ? process.env.RESUME_HOST
  : "127.0.0.1";
const PORT = Number(
  process.env.RESUME_PORT !== undefined && process.env.RESUME_PORT !== ""
    ? process.env.RESUME_PORT
    : "3012",
);

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function runCommand(
  command: string,
  args: string[],
  options: SpawnOptions = {},
): Promise<void> {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      stdio: "inherit",
      ...options,
    });

    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) {
        resolve();
        return;
      }
      reject(new Error(`${command} ${args.join(" ")} failed with exit code ${code}`));
    });
  });
}

function isUrlReachable(url: string): Promise<boolean> {
  return new Promise((resolve) => {
    const client = url.startsWith("https://") ? https : http;
    const request = client.get(url, (response) => {
      response.resume();
      const status = response.statusCode;
      resolve(typeof status === "number" && status >= 200 && status < 500);
    });
    request.on("error", () => resolve(false));
    request.setTimeout(2500, () => {
      request.destroy();
      resolve(false);
    });
  });
}

async function waitForUrl(url: string, timeoutMs = 120000): Promise<void> {
  const startedAt = Date.now();
  while (Date.now() - startedAt < timeoutMs) {
    if (await isUrlReachable(url)) {
      return;
    }
    await sleep(1000);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

function startDevServer(): ChildProcess {
  console.log(`Starting Next.js dev server on http://${HOST}:${PORT} ...`);
  return spawn("pnpm", ["exec", "next", "dev", "--hostname", HOST, "--port", String(PORT)], {
    cwd: path.join(__dirname, ".."),
    stdio: "inherit",
    env: { ...process.env, TMPDIR: process.env.TMPDIR !== undefined && process.env.TMPDIR !== "" ? process.env.TMPDIR : "/tmp" },
  });
}

async function generatePdfFromResumeRoute(): Promise<void> {
  let devServer: ChildProcess | null = null;

  try {
    const configuredResumeUrl = process.env.RESUME_URL;
    let resumeUrl = configuredResumeUrl;
    if (resumeUrl === undefined || resumeUrl === "") {
      devServer = startDevServer();
      resumeUrl = `http://${HOST}:${PORT}/resume`;
    }

    console.log(`Waiting for resume page at ${resumeUrl} ...`);
    await waitForUrl(resumeUrl);

    console.log("Rendering PDF with Playwright CLI ...");
    await runCommand(
      "npx",
      [
        "--yes",
        "playwright@1.52.0",
        "pdf",
        "--browser=chromium",
        "--paper-format=Letter",
        "--wait-for-timeout=2000",
        resumeUrl,
        PDF_PATH,
      ],
      { env: { ...process.env, TMPDIR: process.env.TMPDIR !== undefined && process.env.TMPDIR !== "" ? process.env.TMPDIR : "/tmp" } }
    );

    console.log(`PDF generated successfully at: ${PDF_PATH}`);
  } finally {
    if (devServer !== null) {
      devServer.kill("SIGTERM");
    }
  }
}

generatePdfFromResumeRoute().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error("Error generating PDF:", message);
  process.exit(1);
});
