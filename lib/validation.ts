import { z } from 'zod';

/**
 * Contact form validation schema
 * Enforces safe input constraints to prevent injection and abuse
 */
export const ContactFormSchema = z.object({
  // Checks run in order, so trim first or whitespace-only values pass min(1)
  name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .max(100, 'Name must be less than 100 characters')
    // Any script's letters (José, Zoë) and the curly apostrophe iOS inserts (O’Brien)
    .regex(/^[\p{L}\p{M}\p{N}\s'’.-]+$/u, 'Name can only contain letters, numbers, spaces, periods, hyphens, and apostrophes'),

  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .max(255, 'Email must be less than 255 characters')
    .email('Invalid email format')
    .toLowerCase(),

  // Honeypot: real users never see/fill this; bots that do are dropped in the route
  company: z.string().max(200).optional().default(''),

  message: z
    .string()
    .trim()
    .min(1, 'Message is required')
    .max(5000, 'Message must be less than 5000 characters'),
});

export type ContactFormInput = z.infer<typeof ContactFormSchema>;

/**
 * Sanitize HTML content to prevent XSS attacks
 * Removes script tags, event handlers, and dangerous HTML attributes
 */
export function sanitizeText(text: string): string {
  return text
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove script tags
    .replace(/on\w+(\s*)=(\s*)["'][^"']*["']/gi, '') // Remove event handlers
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .trim();
}
