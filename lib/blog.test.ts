import fs from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { formatDate, getAllPosts } from "./blog";

describe("formatDate", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("shows the calendar date from front matter regardless of the server timezone", () => {
    for (const timeZone of ["America/Los_Angeles", "America/New_York", "UTC", "Asia/Tokyo"]) {
      vi.stubEnv("TZ", timeZone);
      expect(formatDate("2025-10-28")).toBe("October 28, 2025");
    }
  });
});

describe("blog reads", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("does not create the blog directory while listing posts", () => {
    const mkdir = vi.spyOn(fs, "mkdirSync");

    expect(getAllPosts().length).toBeGreaterThan(0);
    expect(mkdir).not.toHaveBeenCalled();
  });
});

