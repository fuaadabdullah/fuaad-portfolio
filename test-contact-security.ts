#!/usr/bin/env node
/**
 * Test script for /api/contact authentication and rate limiting
 *
 * Usage:
 *   node test-contact-security.ts [ADMIN_TOKEN] [BASE_URL]
 *
 * Examples:
 *   node test-contact-security.ts my-secret-token http://localhost:3000
 *   ADMIN_TOKEN=my-secret-token pnpm run test:contact
 */

const BASE_URL =
  (typeof process.argv[3] === "string" && process.argv[3] !== ""
    ? process.argv[3]
    : undefined) ??
  (typeof process.env.BASE_URL === "string" && process.env.BASE_URL !== ""
    ? process.env.BASE_URL
    : "http://localhost:3000");
const ADMIN_TOKEN =
  (typeof process.argv[2] === "string" && process.argv[2] !== ""
    ? process.argv[2]
    : undefined) ?? process.env.ADMIN_TOKEN;
const ORIGIN = new URL(BASE_URL).origin;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

const colors = {
  reset: "\x1b[0m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  gray: "\x1b[90m",
} as const;

function log(message: string, color: keyof typeof colors = "reset"): void {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

async function testUnauthenticatedGet(): Promise<boolean> {
  log("\n1. Testing GET without authentication (should fail with 401)...", "blue");

  try {
    const response = await fetch(`${BASE_URL}/api/contact`);
    const data: unknown = await response.json();

    if (response.status === 401) {
      log("✓ PASS: Got 401 Unauthorized", "green");
      const message = isRecord(data) && typeof data.error === "string" ? data.error : "no error body";
      log(`  Error: ${message}`, "gray");
      return true;
    }

    log(`✗ FAIL: Expected 401, got ${response.status}`, "red");
    return false;
  } catch (error) {
    log(`✗ FAIL: Connection error: ${errorMessage(error)}`, "red");
    return false;
  }
}

async function testAuthenticatedGet(): Promise<boolean | null> {
  if (ADMIN_TOKEN === undefined || ADMIN_TOKEN === "") {
    log("\n2. Skipping authenticated GET (no ADMIN_TOKEN provided)", "yellow");
    return null;
  }

  log("\n2. Testing GET with valid authentication...", "blue");

  try {
    const response = await fetch(`${BASE_URL}/api/contact`, {
      headers: {
        Authorization: `Bearer ${ADMIN_TOKEN}`,
      },
    });
    const data: unknown = await response.json();

    if (response.status === 200) {
      log("✓ PASS: Got 200 OK", "green");
      const count = isRecord(data) && typeof data.count === "number" ? data.count : "unknown";
      log(`  Found ${count} submissions`, "gray");
      return true;
    }

    log(`✗ FAIL: Expected 200, got ${response.status}`, "red");
    const message = isRecord(data) && typeof data.error === "string" ? data.error : "no error body";
    log(`  Error: ${message}`, "gray");
    return false;
  } catch (error) {
    log(`✗ FAIL: Connection error: ${errorMessage(error)}`, "red");
    return false;
  }
}

async function testInvalidToken(): Promise<boolean> {
  log("\n3. Testing GET with invalid token (should fail with 401)...", "blue");

  try {
    const response = await fetch(`${BASE_URL}/api/contact`, {
      headers: {
        Authorization: "Bearer invalid-token-xyz",
      },
    });
    await response.json();

    if (response.status === 401) {
      log("✓ PASS: Got 401 Unauthorized", "green");
      return true;
    }

    log(`✗ FAIL: Expected 401, got ${response.status}`, "red");
    return false;
  } catch (error) {
    log(`✗ FAIL: Connection error: ${errorMessage(error)}`, "red");
    return false;
  }
}

async function testPostSubmission(): Promise<boolean | null> {
  log("\n4. Testing POST submission (rate limiting check)...", "blue");

  try {
    const response = await fetch(`${BASE_URL}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: ORIGIN,
      },
      body: JSON.stringify({
        name: "Test User",
        email: "test@example.com",
        message: "This is a test submission from the security test script.",
      }),
    });

    if (response.status === 201) {
      log("✓ PASS: Submission accepted (201 Created)", "green");
      const data: unknown = await response.json();
      const id = isRecord(data) && (typeof data.id === "string" || typeof data.id === "number")
        ? data.id
        : "unknown";
      log(`  Submission ID: ${id}`, "gray");
      return true;
    }

    if (response.status === 429) {
      log("⚠ WARN: Rate limited (429 Too Many Requests)", "yellow");
      return null;
    }

    log(`✗ FAIL: Expected 201, got ${response.status}`, "red");
    const data: unknown = await response.json();
    const message = isRecord(data) && typeof data.error === "string" ? data.error : "no error body";
    log(`  Error: ${message}`, "gray");
    return false;
  } catch (error) {
    log(`✗ FAIL: Connection error: ${errorMessage(error)}`, "red");
    return false;
  }
}

async function testInvalidSubmission(): Promise<boolean> {
  log("\n5. Testing POST with invalid data (should fail validation)...", "blue");

  try {
    const response = await fetch(`${BASE_URL}/api/contact`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: ORIGIN,
      },
      body: JSON.stringify({
        name: "A",
        email: "invalid-email",
        message: "",
      }),
    });

    if (response.status === 400) {
      log("✓ PASS: Validation failed as expected (400 Bad Request)", "green");
      const data: unknown = await response.json();
      const message = isRecord(data) && typeof data.error === "string" ? data.error : "no error body";
      log(`  Error: ${message}`, "gray");
      return true;
    }

    log(`✗ FAIL: Expected 400, got ${response.status}`, "red");
    return false;
  } catch (error) {
    log(`✗ FAIL: Connection error: ${errorMessage(error)}`, "red");
    return false;
  }
}

async function runAllTests(): Promise<void> {
  log("=====================================", "blue");
  log("Contact API Security Test Suite", "blue");
  log("=====================================", "blue");
  log(`Target: ${BASE_URL}`, "gray");
  log(
    `Admin Token: ${ADMIN_TOKEN !== undefined && ADMIN_TOKEN !== "" ? "✓ Provided" : "✗ Not provided"}`,
    "gray",
  );

  const results = {
    pass: 0,
    fail: 0,
    skip: 0,
  };

  const tests = [
    await testUnauthenticatedGet(),
    await testAuthenticatedGet(),
    await testInvalidToken(),
    await testPostSubmission(),
    await testInvalidSubmission(),
  ];

  tests.forEach((result) => {
    if (result === true) results.pass++;
    if (result === false) results.fail++;
    if (result === null) results.skip++;
  });

  log("\n=====================================", "blue");
  log("Test Summary", "blue");
  log("=====================================", "blue");
  log(`Passed: ${results.pass}`, "green");
  log(`Failed: ${results.fail}`, results.fail > 0 ? "red" : "gray");
  log(`Skipped: ${results.skip}`, "gray");

  if (results.fail > 0) {
    log("\n⚠ Some tests failed. Review the output above.", "red");
    process.exit(1);
  }

  log("\n✓ All tests passed!", "green");
  process.exit(0);
}

runAllTests().catch((error: unknown) => {
  log(`Fatal error: ${errorMessage(error)}`, "red");
  process.exit(1);
});
