import { afterEach, describe, expect, it, vi } from "vitest";
import fs from "node:fs";

afterEach(() => {
  vi.restoreAllMocks();
  vi.resetModules();
});


describe("GET /api/health", () => {
  it("returns ok when the blog directory is readable", async () => {
    const { GET } = await import("./route");
    const response = GET();
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data).toEqual({ status: "ok" });
  });

  it("returns 503 when the blog directory cannot be read", async () => {
    vi.spyOn(fs, "readdirSync").mockImplementation(() => {
      throw new Error("EACCES");
    });

    const { GET } = await import("./route");
    const response = GET();
    const data = await response.json();

    expect(response.status).toBe(503);
    expect(data).toEqual({ status: "error", blog: "unreadable" });
  });
});
