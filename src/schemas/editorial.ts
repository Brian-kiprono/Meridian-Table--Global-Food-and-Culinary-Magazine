import { z } from 'zod';

export const ContactSubmissionSchema = z.object({
  name: z.string().trim().min(2, 'Please provide your full name.').max(120),
  email: z.string().trim().email('Please enter a valid email address.').max(180),
  inquiryType: z.enum([
    'Recipe Proposal',
    'Culinary Article',
    'Photography',
    'Collaboration',
    'Editorial Enquiry',
  ]),
  regionFocus: z.string().trim().max(120).optional().default('International'),
  subject: z.string().trim().min(4, 'Subject must be at least 4 characters.').max(160),
  message: z
    .string()
    .trim()
    .min(20, 'Please include at least 20 characters describing your pitch or inquiry.')
    .max(3000),
  honeypot: z.string().max(0, 'Automated submission rejected.').optional().default(''),
});

export type ContactSubmissionInput = z.infer<typeof ContactSubmissionSchema>;

export const NewsletterSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.').max(180),
  frequency: z.enum(['weekly-dispatch', 'quarterly-issue']).default('weekly-dispatch'),
});

export const SandboxAuthSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.').max(180),
  displayName: z.string().trim().min(2, 'Display name is required.').max(80),
  role: z.enum(['reader', 'contributor', 'editor', 'administrator']).default('reader'),
});

export const EditorialDraftRecipeSchema = z.object({
  title: z.string().trim().min(3, 'Title is required.').max(120),
  subtitle: z.string().trim().min(5, 'Subtitle is required.').max(200),
  cuisine: z.string().trim().min(2, 'Cuisine is required.').max(80),
  regionSlug: z.enum([
    'africa',
    'europe',
    'asia',
    'north-america',
    'south-america',
    'middle-east',
    'oceania',
  ]),
  prepMinutes: z.number().int().min(1).max(2880),
  cookMinutes: z.number().int().min(0).max(2880),
  defaultServings: z.number().int().min(1).max(24),
  status: z.enum(['draft', 'in_review', 'scheduled', 'published', 'archived']),
});

export const EditorialDraftStorySchema = z.object({
  title: z.string().trim().min(5, 'Story title is required.').max(140),
  subtitle: z.string().trim().min(5, 'Subtitle is required.').max(220),
  category: z.enum([
    'Food Culture',
    'Culinary History',
    'Food Science',
    'Traditional Cooking',
    'Food Sustainability',
    'Ingredients',
    'Gastronomy',
    'Culinary Travel',
    'Modern Techniques',
  ]),
  regionSlug: z.enum([
    'africa',
    'europe',
    'asia',
    'north-america',
    'south-america',
    'middle-east',
    'oceania',
  ]),
  readingMinutes: z.number().int().min(1).max(60),
  leadParagraph: z.string().trim().min(30, 'Lead paragraph must be at least 30 characters.').max(3000),
  status: z.enum(['draft', 'in_review', 'scheduled', 'published', 'archived']),
});
