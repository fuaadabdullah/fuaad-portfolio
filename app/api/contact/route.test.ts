import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const createMock = vi.fn();
const findManyMock = vi.fn();
const adminToken = "test-admin-token";

vi.mock("@/lib/db", () => ({
  prisma: {
    contactSubmission: {
      create: createMock,
      findMany: findManyMock,
    },
  },
}));

function makeRequest(body: unknown, ip = "203.0.113.10", origin: string | null = "http://localhost"): Request {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": ip,
      ...(origin !== null && origin !== "" ? { Origin: origin } : {}),
    },
    body: JSON.stringify(body),
  });
}

describe("Contact API route", () => {
  beforeAll(async () => {
    await import("./route");
  });

  beforeEach(() => {
    process.env.ADMIN_TOKEN = adminToken;
    process.env.REDIS_URL = "";
    process.env.DATABASE_URL = "postgresql://test:test@localhost:5432/test";
    createMock.mockReset();
    findManyMock.mockReset();
    createMock.mockResolvedValue({ id: "test-id" });
    findManyMock.mockResolvedValue([]);
  });

  function makeAdminRequest(url: string): Request {
    return new Request(url, {
      method: "GET",
      headers: {
        authorization: `Bearer ${adminToken}`,
      },
    });
  }

  it("rejects invalid payloads with field errors", async () => {
    const { POST } = await import("./route");

    const request = makeRequest({ name: "", email: "bad-email", message: "" }, "198.51.100.1");
    const response = await POST(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toBe("Validation failed");
    expect(data.details).toHaveProperty("name");
    expect(data.details).toHaveProperty("email");
    expect(data.details).toHaveProperty("message");
    expect(createMock).not.toHaveBeenCalled();
  });

  it("returns 400 for malformed JSON instead of a server error", async () => {
    const { POST } = await import("./route");

    const request = new Request("http://localhost/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "198.51.100.4",
        Origin: "http://localhost",
      },
      body: "{not json",
    });
    const response = await POST(request);

    expect(response.status).toBe(400);
    expect(createMock).not.toHaveBeenCalled();
  });

  it("rejects whitespace-only names and messages", async () => {
    const { POST } = await import("./route");

    const response = await POST(
      makeRequest({ name: "   ", email: "jane@example.com", message: " \n\t " }, "198.51.100.5")
    );
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.details).toHaveProperty("name");
    expect(data.details).toHaveProperty("message");
    expect(createMock).not.toHaveBeenCalled();
  });

  it("accepts accented names and typographic apostrophes", async () => {
    const { POST } = await import("./route");

    for (const [i, name] of ["José Álvarez", "Zoë Müller", "Conan O’Brien"].entries()) {
      const response = await POST(
        makeRequest({ name, email: "visitor@example.com", message: "Hello" }, `198.51.100.${20 + i}`)
      );
      expect(response.status).toBe(201);
    }
    expect(createMock.mock.calls.map(([arg]) => arg.data.name)).toEqual([
      "José Álvarez",
      "Zoë Müller",
      "Conan O’Brien",
    ]);
  });

  it("sanitizes user input before persisting", async () => {
    const { POST } = await import("./route");

    const payload = {
      name: "Jane Doe",
      email: "JANE@EXAMPLE.COM",
      message:
        "Hello <script>alert('xss')</script> world onload='evil()' javascript:alert(1)",
    };

    const response = await POST(makeRequest(payload, "198.51.100.2"));

    expect(response.status).toBe(201);
    expect(createMock).toHaveBeenCalledTimes(1);

    const callArg = createMock.mock.calls[0][0];
    expect(callArg.data.name).toBe("Jane Doe");
    expect(callArg.data.email).toBe("jane@example.com");
    expect(callArg.data.message).not.toContain("<script>");
    expect(callArg.data.message).not.toContain("javascript:");
  });

  it("treats SQL-like content as plain message text (no raw SQL execution)", async () => {
    const { POST } = await import("./route");

    const sqlLikeMessage = "hello'; DROP TABLE ContactSubmission; --";

    const response = await POST(
      makeRequest(
        {
          name: "John Smith",
          email: "john@example.com",
          message: sqlLikeMessage,
        },
        "198.51.100.3"
      )
    );

    expect(response.status).toBe(201);
    expect(createMock).toHaveBeenCalledTimes(1);
    expect(createMock.mock.calls[0][0].data.message).toBe(sqlLikeMessage);
  });

  it("returns 503 when DATABASE_URL is unset", async () => {
    const { POST } = await import("./route");
    delete process.env.DATABASE_URL;

    const response = await POST(
      makeRequest({ name: "Jane Doe", email: "jane@example.com", message: "Hello" }, "198.51.100.8")
    );
    const data = await response.json();

    expect(response.status).toBe(503);
    expect(data.error).toBe("Failed to submit contact form. Please try again.");
    expect(createMock).not.toHaveBeenCalled();
  });

  it("rejects missing or foreign Origin headers", async () => {
    const { POST } = await import("./route");
    const payload = { name: "Jane Doe", email: "jane@example.com", message: "Hello" };

    const missing = await POST(makeRequest(payload, "198.51.100.6", null));
    expect(missing.status).toBe(403);

    const foreign = await POST(makeRequest(payload, "198.51.100.7", "https://evil.example"));
    expect(foreign.status).toBe(403);
    expect(createMock).not.toHaveBeenCalled();
  });

  it("rate limits after 5 submissions per 24 hours per IP", async () => {
    const { POST } = await import("./route");

    const payload = {
      name: "Rate Tester",
      email: "rate@example.com",
      message: "test message",
    };

    const ip = "198.51.100.99";

    for (let i = 0; i < 5; i++) {
      const response = await POST(makeRequest(payload, ip));
      expect(response.status).toBe(201);
    }

    const blocked = await POST(makeRequest(payload, ip));
    const data = await blocked.json();

    expect(blocked.status).toBe(429);
    expect(data.error).toContain("Too many submissions");
  });

  it("rejects invalid ORDER BY values in GET query params", async () => {
    const { GET } = await import("./route");

    const request = makeAdminRequest(
      "http://localhost/api/contact?sortBy=createdAt;DROP TABLE ContactSubmission--&sortOrder=desc"
    );

    const response = await GET(request);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toBe("Invalid query parameters");
    expect(findManyMock).not.toHaveBeenCalled();
  });

  it("rejects invalid WHERE email filters in GET query params", async () => {
    const { GET } = await import("./route");

    const request = makeAdminRequest(
      "http://localhost/api/contact?email=foo@example.com' OR 1=1 --"
    );

    const response = await GET(request);

    expect(response.status).toBe(400);
    expect(findManyMock).not.toHaveBeenCalled();
  });

  it("uses allowlisted sort and validated where values in GET query params", async () => {
    const { GET } = await import("./route");

    const request = makeAdminRequest(
      "http://localhost/api/contact?sortBy=email&sortOrder=asc&limit=25&email=JANE@EXAMPLE.COM"
    );

    const response = await GET(request);

    expect(response.status).toBe(200);
    expect(response.headers.get("Cache-Control")).toContain("no-store");
    expect(findManyMock).toHaveBeenCalledTimes(1);
    expect(findManyMock.mock.calls[0][0]).toEqual({
      where: { email: "jane@example.com" },
      orderBy: { email: "asc" },
      take: 25,
    });
  });
});
