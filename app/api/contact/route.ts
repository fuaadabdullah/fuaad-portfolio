import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { ContactFormSchema, sanitizeText } from '@/lib/validation';
import { isRequestAuthorized } from '@/lib/auth';
import { unauthorizedAdminResponse } from '@/lib/admin-response';
import { getClientIP } from '@/lib/ai/ip-detection';
import { checkContactRateLimit } from '@/lib/ai/rate-limit';
import { isAllowedOrigin } from '@/lib/request-origin';
import { presentEnv } from '@/lib/present';
import { z } from 'zod';

const ContactSubmissionsQuerySchema = z.object({
  sortBy: z.enum(['createdAt', 'email', 'name']).default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).default('desc'),
  limit: z.coerce.number().int().min(1).max(100).default(100),
  email: z.string().trim().email().toLowerCase().optional(),
});

/**
 * POST /api/contact
 * 
 * Accepts contact form submission with SQL injection protections:
 * 1. Input validation (Zod schema enforces type and length constraints)
 * 2. HTML sanitization (removes script tags and event handlers)
 * 3. Parameterized queries via Prisma (SQL injection prevention)
 * 4. Same-origin check (browsers send Origin on POST)
 * 5. Rate limiting (prevents abuse; Redis when REDIS_URL is set, otherwise in memory)
 */
export async function POST(request: Request): Promise<NextResponse> {
  try {
    if (!isAllowedOrigin(request)) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    // Parse JSON body; malformed JSON is a client error, not a server failure
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
    }

    // Validate input with Zod schema
    // This prevents invalid data from reaching the database
    const validatedData = ContactFormSchema.parse(body);

    // Honeypot filled = bot. Pretend success, store nothing.
    if (validatedData.company) {
      return NextResponse.json(
        { message: 'Your message has been received. Thank you for reaching out!' },
        { status: 201 }
      );
    }

    // Rate-limit only valid submissions, so malformed attempts from a shared
    // NAT cannot burn a whole office/campus IP's quota.
    const clientIp = getClientIP(request);
    const rateLimit = await checkContactRateLimit(clientIp);
    if (!rateLimit.allowed) {
      return NextResponse.json(
        { error: rateLimit.error ?? 'Too many submissions. Please try again later, or email ayahos.dev@gmail.com directly.' },
        { status: 429 }
      );
    }

    // Sanitize text fields to prevent XSS (defense-in-depth)
    const sanitizedData = {
      name: sanitizeText(validatedData.name),
      email: validatedData.email,
      message: sanitizeText(validatedData.message),
    };

    if (!sanitizedData.name || !sanitizedData.message) {
      return NextResponse.json(
        { error: 'Validation failed', details: { message: 'Message is required' } },
        { status: 400 }
      );
    }

    if (!presentEnv(process.env.DATABASE_URL)) {
      console.error('Contact submission error: DATABASE_URL is not set');
      return NextResponse.json(
        { error: 'Failed to submit contact form. Please try again.' },
        { status: 503 }
      );
    }

    // Insert into database via Prisma
    // Prisma automatically uses parameterized queries, preventing SQL injection
    // Even if malicious SQL is in the data, it's treated as literal string content
    const submission = await prisma.contactSubmission.create({
      data: sanitizedData,
    });

    // Optional email notification via Resend when configured. Without
    // RESEND_API_KEY the submission is stored only — set the key in Vercel
    // (and optionally CONTACT_NOTIFY_EMAIL / CONTACT_FROM_EMAIL) to get alerts.
    if (process.env.RESEND_API_KEY !== undefined && process.env.RESEND_API_KEY !== '') {
      try {
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: process.env.CONTACT_FROM_EMAIL ?? 'Portfolio <onboarding@resend.dev>',
            to: [process.env.CONTACT_NOTIFY_EMAIL ?? 'ayahos.dev@gmail.com'],
            reply_to: sanitizedData.email,
            subject: `Portfolio contact from ${sanitizedData.name}`,
            text: `${sanitizedData.message}\n\n— ${sanitizedData.name} <${sanitizedData.email}>`,
          }),
        });
      } catch (notifyError) {
        console.error('Contact notification failed:', notifyError);
      }
    } else {
      console.warn('Contact submission stored without email notification (RESEND_API_KEY unset), id:', submission.id);
    }

    return NextResponse.json(
      {
        message: 'Your message has been received. Thank you for reaching out!',
        id: submission.id,
      },
      { status: 201 }
    );
  } catch (error) {
    // Handle validation errors
    if (error instanceof z.ZodError) {
      const fieldErrors = error.issues.reduce<Record<string, string>>(
        (acc, issue) => {
          const path = issue.path.join('.');
          acc[path] = issue.message;
          return acc;
        },
        {}
      );

      return NextResponse.json(
        { error: 'Validation failed', details: fieldErrors },
        { status: 400 }
      );
    }

    // Handle database errors
    if (error instanceof Error) {
      console.error('Contact submission error:', error.message);
    }

    return NextResponse.json(
      { error: 'Failed to submit contact form. Please try again.' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/contact (admin only)
 * 
 * Fetch all contact submissions with authentication required.
 * Requires Bearer token via Authorization header.
 * 
 * Example:
 * curl -H 'Authorization: Bearer YOUR_ADMIN_TOKEN' \
 *   http://localhost:3000/api/contact?sortBy=createdAt&sortOrder=desc&limit=50
 * 
 * Query Parameters:
 * - sortBy: 'createdAt' | 'email' | 'name' (default: 'createdAt')
 * - sortOrder: 'asc' | 'desc' (default: 'desc')
 * - limit: number 1-100 (default: 100)
 * - email: validated exact email filter
 */
export async function GET(request: Request): Promise<NextResponse<unknown>> {
  try {
    // Verify admin authentication
    const authHeader = request.headers.get('authorization');
    
    if (!isRequestAuthorized(authHeader)) {
      return unauthorizedAdminResponse();
    }

    const { searchParams } = new URL(request.url);
    const parsedQuery = ContactSubmissionsQuerySchema.parse({
      sortBy: searchParams.get('sortBy') ?? undefined,
      sortOrder: searchParams.get('sortOrder') ?? undefined,
      limit: searchParams.get('limit') ?? undefined,
      email: searchParams.get('email') ?? undefined,
    });

    const submissions = await prisma.contactSubmission.findMany({
      where: parsedQuery.email !== undefined ? { email: parsedQuery.email } : undefined,
      orderBy: { [parsedQuery.sortBy]: parsedQuery.sortOrder },
      take: parsedQuery.limit,
    });

    return NextResponse.json(
      {
        data: submissions,
        count: submissions.length,
        query: {
          sortBy: parsedQuery.sortBy,
          sortOrder: parsedQuery.sortOrder,
          limit: parsedQuery.limit,
          email: parsedQuery.email,
        }
      },
      { status: 200, headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { 
          error: 'Invalid query parameters',
          details: error.issues.map(e => ({
            field: e.path.join('.'),
            message: e.message
          }))
        },
        { status: 400 }
      );
    }

    console.error('Failed to fetch submissions:', error);
    return NextResponse.json(
      { error: 'Failed to fetch submissions' },
      { status: 500 }
    );
  }
}
