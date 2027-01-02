import { describe, expect, it } from "vitest";
import { isAllowedOrigin } from "./request-origin";

function request(
  url: string,
  headers: Record<string, string>,
): { url: string; headers: Headers } {
  return { url, headers: new Headers(headers) };
}

describe("isAllowedOrigin", () => {
  it("rejects a missing Origin header", () => {
    expect(isAllowedOrigin(request("http://localhost/api/chat", {}))).toBe(false);
  });

  it("accepts an Origin that matches the request host", () => {
    expect(
      isAllowedOrigin(
        request("http://localhost/api/chat", { Origin: "http://localhost", Host: "localhost" })
      )
    ).toBe(true);
  });

  it("accepts 127.0.0.1 when that is the Host the browser used", () => {
    expect(
      isAllowedOrigin(
        request("http://localhost/api/contact", {
          Origin: "http://127.0.0.1:3000",
          Host: "127.0.0.1:3000",
        })
      )
    ).toBe(true);
  });

  it("rejects a foreign Origin", () => {
    expect(
      isAllowedOrigin(
        request("http://localhost/api/chat", {
          Origin: "https://evil.example",
          Host: "localhost",
        })
      )
    ).toBe(false);
  });
});
