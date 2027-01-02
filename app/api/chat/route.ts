import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getCachedResponse, setCachedResponse } from '@/lib/ai/cache';
import { getClientIP } from '@/lib/ai/ip-detection';
import { abstainReply, getCuratedReply } from '@/lib/ai/knowledge';
import { checkRateLimit } from '@/lib/ai/rate-limit';
import { MAX_REPLY_CHARS, streamTinyLlama } from '@/lib/ai/tinyllama';
import { isAllowedOrigin } from '@/lib/request-origin';

// Public portfolio chat. Contract: anything it says about Fuaad comes from site data.
// Documented topics get curated answers. Production always abstains when the site
// does not document a topic. TinyLlama can answer undocumented preview questions
// only when CHAT_TINYLLAMA_EXPERIMENT=true and OLLAMA_BASE_URL is set.
// Deliberately never calls paid providers (Gemini/Hugging Face stay behind /api/ai).
export const maxDuration = 60;

const MAX_BODY_CHARS = 16_000;
const MAX_HISTORY_MESSAGES = 5;

const ChatRequestSchema = z
  .object({
    messages: z
      .array(
        z.discriminatedUnion('role', [
          z.object({ role: z.literal('user'), content: z.string().trim().min(1).max(500) }).strict(),
          z.object({ role: z.literal('assistant'), content: z.string().trim().min(1).max(MAX_REPLY_CHARS + 20) }).strict(),
        ])
      )
      .min(1)
      .max(MAX_HISTORY_MESSAGES),
  })
  .strict()
  .refine(({ messages }) => messages[messages.length - 1].role === 'user', {
    message: 'The last message must come from the user',
  });

function jsonError(error: string, status: number, headers?: HeadersInit): NextResponse<{ error: string; }> {
  return NextResponse.json({ error }, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
}

function isProductionChat(): boolean {
  if (process.env.VERCEL_ENV === 'production') return true;
  // Local `next start` is production-like. Vercel preview keeps NODE_ENV=production
  // but sets VERCEL_ENV=preview, which is the only deployed experiment surface.
  return process.env.NODE_ENV === 'production' && process.env.VERCEL_ENV !== 'preview';
}

function tinyLlamaEnabled(): boolean {
  if (isProductionChat()) return false;
  if (process.env.CHAT_TINYLLAMA_EXPERIMENT !== 'true') return false;
  return Boolean(process.env.OLLAMA_BASE_URL?.trim());
}

function textResponse(
  body: string | ReadableStream<Uint8Array>,
  source: 'curated' | 'abstain' | 'cache' | 'tinyllama' | 'fallback'
): Response {
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Accel-Buffering': 'no',
      'X-Chat-Source': source,
    },
  });
}

export async function POST(request: Request): Promise<Response> {
  if (!isAllowedOrigin(request)) {
    return jsonError('Forbidden', 403);
  }

  const contentType = request.headers.get('content-type');
  if (contentType === null || !contentType.toLowerCase().startsWith('application/json')) {
    return jsonError('Content-Type must be application/json', 415);
  }

  const declaredLength = Number(request.headers.get('content-length') ?? 0);
  if (declaredLength > MAX_BODY_CHARS) {
    return jsonError('Request too large', 413);
  }

  const rateLimit = await checkRateLimit(getClientIP(request));
  if (!rateLimit.allowed) {
    return jsonError(rateLimit.error ?? 'Rate limit exceeded. Please try again later.', 429, { 'Retry-After': '60' });
  }

  const rawBody = await request.text();
  if (rawBody.length > MAX_BODY_CHARS) {
    return jsonError('Request too large', 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return jsonError('Invalid JSON', 400);
  }

  const parsed = ChatRequestSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError('Invalid chat request', 400);
  }

  const messages = parsed.data.messages.map(({ role, content }) => ({
    role,
    content: content.replace(/\s+/g, ' '),
  }));
  const question = messages[messages.length - 1].content;

  // Topics the site documents answer from reviewed copy, in every environment.
  // TinyLlama composes from the raw fact list and conflates projects: asked about
  // AyahOS in production it returned Elbey Projects' mobile-mechanic pitch. The
  // model never sees a question the site already answers.
  const curated = getCuratedReply(question);
  if (curated !== null) {
    return textResponse(curated, 'curated');
  }

  if (!tinyLlamaEnabled()) {
    return textResponse(abstainReply, 'abstain');
  }

  // Include model identity in cache keys; follow-ups always use the conversation.
  const cacheKey = messages.length === 1
    ? `chat:v2:${process.env.OLLAMA_BASE_URL}:${process.env.OLLAMA_MODEL ?? 'tinyllama:1.1b'}:${question}`
    : null;

  if (cacheKey !== null) {
    const { data } = await getCachedResponse(cacheKey);
    if (data !== null) return textResponse(data, 'cache');
  }

  const stream = await streamTinyLlama(messages, {
    signal: request.signal,
    onComplete: cacheKey !== null
      ? (reply) => {
          if (reply.trim() !== '') setCachedResponse(cacheKey, reply).catch(() => {});
        }
      : undefined,
  });

  if (stream !== null) {
    return textResponse(stream, 'tinyllama');
  }

  // A down model must not fail the public widget. Visitors still get a usable reply.
  return textResponse(abstainReply, 'fallback');
}
