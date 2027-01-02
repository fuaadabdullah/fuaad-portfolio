// Mock API for testing when Ollama isn't available
import { NextResponse } from "next/server";
import { getKnowledgeReply } from "@/lib/ai/knowledge";
import { getClientIP } from "@/lib/ai/ip-detection";
import { checkRateLimit } from "@/lib/ai/rate-limit";
import { isAllowedOrigin } from "@/lib/request-origin";

export async function POST(request: Request): Promise<NextResponse> {
  if (process.env.NODE_ENV === "production" || process.env.VERCEL_ENV === "production") {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  if (!isAllowedOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const rateLimit = await checkRateLimit(getClientIP(request));
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: rateLimit.error ?? "Rate limit exceeded. Please try again later." },
      { status: 429, headers: { "Retry-After": "60" } },
    );
  }

  const body: unknown = await request.json().catch(() => null);
  const prompt: unknown =
    typeof body === "object" && body !== null && "prompt" in body
      ? body.prompt
      : undefined;

  if (typeof prompt !== "string" || prompt.trim() === "") {
    return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
  }

  console.debug("MOCK API - PROMPT RECEIVED:", prompt);

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));

  const reply = getKnowledgeReply(prompt);

  if (reply.trim() === "") {
    console.error("Invalid mock response");
    return NextResponse.json({ reply: "Sorry, something went wrong." });
  }

  console.debug("MOCK API - REPLY:", reply);

  return NextResponse.json({ reply });
}
