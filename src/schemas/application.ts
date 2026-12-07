import { z } from 'zod';

export const roleIdSchema = z.enum(['marketing-community', 'finance-research', 'graphics-designer', 'content-creator', 'videographer']);
const text = (label: string, max = 2000) => z.string().trim().min(1, `${label} is required.`).max(max, `Use ${max} characters or fewer.`);
export const personalSchema = z.object({
  fullName: text('Name', 120),
  email: z.email('Enter a valid email address.').max(254),
  location: text('Location', 160),
});
const portfolioSchema = z.union([z.literal(''), z.url('Enter a valid URL.').refine(value => ['https:', 'http:'].includes(new URL(value).protocol), 'Use an https or http URL.')]);

// Proposed application fields and limits; subject to review by Tamimu and the team.
export const applicationSchema = personalSchema.extend({
  background: text('Background'),
  primaryRole: roleIdSchema,
  alternativeRole: roleIdSchema.optional(),
  skills: text('Skills and experience'),
  roleAnswer: text('Role-specific response'),
  portfolioUrl: portfolioSchema.optional(),
  motivation: text('Motivation'),
  availability: text('Availability', 500),
  consent: z.literal(true, { error: 'Review the draft consent and select the checkbox to continue.' }),
}).refine(value => value.primaryRole !== value.alternativeRole, {
  path: ['alternativeRole'], message: 'Choose a different alternative position.',
});

export const specimenSchema = z.object({
  sampleName: text('Sample name', 120),
  sampleEmail: z.email('Enter a valid sample email address.'),
});
