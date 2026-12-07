import { z } from 'zod';
import { APPROVED_OPPORTUNITY_SLUGS } from '../../../mocks/opportunities';
import {
  educationStepSchema,
  EMPTY_ROLE_EXPERIENCE,
  experienceStepSchema,
  motivationStepSchema,
  opportunityStepSchema,
  personalStepSchema,
  validateCompleteApplicationDraft,
} from '../application.schemas';
import type {
  Declarations,
  Draft,
  SubmissionIssue,
  SubmissionService,
  SubmissionValidation,
} from './submission.types';

// No endpoint or transport is approved. This adapter never sends applicant data.
export const productionSubmissionService: SubmissionService = {
  source: 'production',
  submit: async () => ({ status: 'rejected', reason: 'unavailable' }),
};
export const declarationSchema = z.object({
  voluntary: z.literal(true, {
    error: 'Acknowledge voluntary, unpaid participation.',
  }),
  accurate: z.literal(true, {
    error: 'Confirm that your information is accurate.',
  }),
  privacy: z.literal(true, {
    error: 'Acknowledge the applicant privacy notice.',
  }),
});
export const receiptSchema = z.object({
  source: z.enum(['mock', 'production']),
  reference: z.string().trim().min(1).max(200),
  receivedAt: z.iso.datetime({ offset: true }),
  primaryRoleSlug: z.enum(APPROVED_OPPORTUNITY_SLUGS),
  status: z.literal('received'),
});

export const fieldSteps: Record<string, 1 | 2 | 3 | 4 | 5 | 6> = {
  'personal.fullName': 1,
  'personal.email': 1,
  'personal.phone': 1,
  'personal.location': 1,
  'education.academicStatus': 2,
  'education.institution': 2,
  'education.fieldOfStudy': 2,
  'education.educationLevel': 2,
  'opportunity.primaryRoleSlug': 3,
  'opportunity.alternativeRoleSlug': 3,
  'opportunity.primaryRoleReason': 3,
  'experience.skills': 4,
  'experience.selectedSkills': 4,
  'experience.customSkills': 4,
  'experience.tools': 4,
  'experience.selectedTools': 4,
  'experience.customTools': 4,
  'experience.experienceLevel': 4,
  'experience.noToolsExperience': 4,
  'experience.portfolioUrl': 4,
  'experience.roleQuestionId': 4,
  'experience.roleQuestionAnswer': 4,
  'motivation.whyJoin': 5,
  'motivation.learnDevelop': 5,
  'motivation.contribute': 5,
  'motivation.weeklyAvailability': 5,
  'motivation.hybridAvailability': 5,
  'motivation.referralSource': 5,
  'declarations.voluntary': 6,
  'declarations.accurate': 6,
  'declarations.privacy': 6,
};
/** Do not display untrusted server messages or echo applicant values. */
export function mapServerFields(fields: readonly string[]): SubmissionIssue[] {
  return fields.map((field) => ({
    field: Object.hasOwn(fieldSteps, field) ? field : 'application',
    step: Object.hasOwn(fieldSteps, field) ? (fieldSteps[field] ?? 6) : 6,
    message: Object.hasOwn(fieldSteps, field)
      ? `Please review ${field
          .split('.')
          .at(-1)
          ?.replace(/([A-Z])/g, ' $1')
          .toLowerCase()}.`
      : 'The service could not validate the application. Please review your responses.',
  }));
}
export function validateSubmission(
  state: Draft,
  declarations: Declarations,
  noticeVersion: string,
): SubmissionValidation {
  const active = state.opportunity.primaryRoleSlug;
  const checks = [
    ['personal', personalStepSchema.safeParse(state.personal)],
    ['education', educationStepSchema.safeParse(state.education)],
    ['opportunity', opportunityStepSchema.safeParse(state.opportunity)],
    [
      'experience',
      experienceStepSchema.safeParse({
        ...state.commonExperience,
        ...((active ? state.roleExperienceBySlug[active] : null) ??
          EMPTY_ROLE_EXPERIENCE),
      }),
    ],
    ['motivation', motivationStepSchema.safeParse(state.motivation)],
    ['declarations', declarationSchema.safeParse(declarations)],
  ] as const;
  const issues: SubmissionIssue[] = [];
  checks.forEach(([prefix, result], index) => {
    if (!result.success)
      result.error.issues.forEach((issue) =>
        issues.push({
          field: `${prefix}.${String(issue.path[0])}`,
          message: issue.message,
          step: (index + 1) as SubmissionIssue['step'],
        }),
      );
  });
  if (!noticeVersion.trim())
    issues.push({
      field: 'declarations.privacy',
      step: 6,
      message: 'An approved privacy notice is required before live submission.',
    });
  const summary = validateCompleteApplicationDraft(state);
  if (!summary.payload && issues.length === 0)
    issues.push({
      field: 'experience.skills',
      step: summary.firstInvalidStep ?? 4,
      message: 'Review your skills and tools for the selected opportunity.',
    });
  if (issues.length || !summary.payload) return { success: false, issues };
  return {
    success: true,
    request: {
      application: summary.payload,
      declarations: {
        voluntary: true,
        accurate: true,
        privacy: true,
        noticeVersion,
      },
    },
  };
}
