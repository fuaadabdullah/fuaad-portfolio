import { describe, expect, it } from "vitest";
import nextConfig from "./next.config";

describe("canonical identity redirects", () => {
  it("permanently sends the unlinked /fuaad edition to /profile", async () => {
    const redirects = await nextConfig.redirects?.();
    expect(redirects).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          source: "/fuaad",
          destination: "/profile",
          permanent: true,
        }),
      ]),
    );
  });
});
