export {};

async function testPrompt(prompt: string, useMock = true): Promise<void> {
  const endpoint = useMock
    ? "http://10.0.12.159:3000/api/mock-ai"
    : "http://10.0.12.159:3000/api/ai";

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt }),
    });
    const body: unknown = await res.json();
    const reply =
      typeof body === "object" && body !== null && "reply" in body
        ? body.reply
        : undefined;
    console.log("PROMPT:", prompt);
    console.log("REPLY:", reply);
    console.log("-------");
  } catch (err) {
    console.log("ERROR for prompt:", prompt);
    console.log("Error:", err instanceof Error ? err.message : String(err));
    console.log("-------");
  }
}

const tests = [
  "Hello",
  "What tech does this site use?",
  "Who is Fuaad?",
  "Explain this portfolio like I'm five",
  "Tell me about RIZZK",
  "What is the 80/20 rule?",
  "What services do you offer?",
  "INVALID_PROMPT_TEST",
];

console.log("Starting AI Chat Box Tests (Using Mock API)...\n");
console.log("Context Optimization: Prompts now use summaries + key points (< 1500 words total)\n");

for (const test of tests) {
  await testPrompt(test, true);
  await new Promise((resolve) => setTimeout(resolve, 1000));
}

console.log("Testing complete.");
