import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

describe("rate limiting", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllEnvs();
  });

  it("allows ten requests and resets at the end of the minute", async () => {
    vi.stubEnv("REDIS_URL", "");
    const { checkRateLimit } = await import("./rate-limit");
    for (let index = 0; index < 10; index++) {
      expect((await checkRateLimit("visitor")).allowed).toBe(true);
    }
    expect((await checkRateLimit("visitor")).allowed).toBe(false);
    vi.advanceTimersByTime(60_000);
    expect((await checkRateLimit("visitor")).allowed).toBe(true);
  });

  it("rejects new clients at capacity without discarding active counters", async () => {
    vi.stubEnv("REDIS_URL", "");
    const { checkRateLimit } = await import("./rate-limit");
    for (let index = 0; index < 10_000; index++) {
      expect((await checkRateLimit(`visitor-${index}`)).allowed).toBe(true);
    }
    expect((await checkRateLimit("overflow-visitor")).allowed).toBe(false);
    for (let index = 0; index < 9; index++) {
      expect((await checkRateLimit("visitor-0")).allowed).toBe(true);
    }
    expect((await checkRateLimit("visitor-0")).allowed).toBe(false);
    vi.advanceTimersByTime(60_000);
    expect((await checkRateLimit("overflow-visitor")).allowed).toBe(true);
  });

  it("allows five contact submissions per day and rejects the sixth", async () => {
    vi.stubEnv("REDIS_URL", "");
    const { checkContactRateLimit } = await import("./rate-limit");
    for (let index = 0; index < 5; index++) {
      expect((await checkContactRateLimit("contact-visitor")).allowed).toBe(true);
    }
    expect((await checkContactRateLimit("contact-visitor")).allowed).toBe(false);
    vi.advanceTimersByTime(24 * 60 * 60 * 1000);
    expect((await checkContactRateLimit("contact-visitor")).allowed).toBe(true);
  });
});
