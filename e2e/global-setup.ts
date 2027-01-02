import type { FullConfig } from "@playwright/test";

export default async function globalSetup(config: FullConfig): Promise<void> {
  const baseURL = config.projects[0]?.use?.baseURL;
  if (baseURL === undefined || baseURL === "") {
    throw new Error("Playwright baseURL is missing");
  }

  const response = await fetch(baseURL);
  const html = await response.text();
  if (!html.includes("Fuaad Abdullah")) {
    throw new Error(
      `Expected the portfolio at ${baseURL}, but the response did not include "Fuaad Abdullah". Another process may be bound to that port.`,
    );
  }
}
