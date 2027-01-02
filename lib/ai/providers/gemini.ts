// Gemini API provider implementation
import { callProviderWithCircuitBreaker } from '../circuit-breaker';
import { AI_CONFIG } from '../config';
import { SYSTEM_PROMPT } from '../prompts';
import { getMockResponse } from '../fallback';
import { presentEnv } from '@/lib/present';

export async function callGeminiAPI(prompt: string): Promise<string> {
  if (!presentEnv(process.env.GEMINI_API_KEY)) {
    console.warn('Gemini API key not configured');
    return getMockResponse(prompt);
  }

  return callProviderWithCircuitBreaker(
    'gemini-api',
    async () => {
      console.debug('Calling Gemini API...');
      const response = await fetch(`${AI_CONFIG.GEMINI.URL}?key=${process.env.GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }],
          systemInstruction: {
            parts: [{
              text: SYSTEM_PROMPT
            }]
          },
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 300
          }
        })
      });

      if (!response.ok) {
        throw new Error(`Gemini API error: ${response.status}`);
      }

      const data: unknown = await response.json();
      const reply = readGeminiReply(data);

      if (reply === null) {
        throw new Error('No valid response from Gemini');
      }

      console.debug('Gemini succeeded');
      return reply;
    },
    getMockResponse(prompt) // Fallback if circuit breaker is open
  );
}

function readGeminiReply(data: unknown): string | null {
  if (typeof data !== "object" || data === null || !("candidates" in data)) return null;
  const candidates = data.candidates;
  if (!Array.isArray(candidates) || candidates.length === 0) return null;
  const first: unknown = candidates[0];
  if (typeof first !== "object" || first === null || !("content" in first)) return null;
  const content = first.content;
  if (typeof content !== "object" || content === null || !("parts" in content)) return null;
  const parts = content.parts;
  if (!Array.isArray(parts) || parts.length === 0) return null;
  const part: unknown = parts[0];
  if (typeof part !== "object" || part === null || !("text" in part) || typeof part.text !== "string") {
    return null;
  }
  return part.text !== "" ? part.text : null;
}