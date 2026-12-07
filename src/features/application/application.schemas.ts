import { z } from 'zod';
import {
  APPROVED_OPPORTUNITY_SLUGS,
  isOpportunityAcceptingApplications,
  mockOpportunities,
  type ApprovedOpportunitySlug,
} from '../../mocks/opportunities';
import type {
  ApplicationFlowState,
  DataEntryStepIndex,
  NormalizedApplicationPayload,
  RoleSpecificExperienceValues,
} from './application.types';
import { isValidApplicantPhone, normalizePhoneNumber } from './phone.utils';
import { roleQuestionsConfig } from './roleQuestions.config';

function isOpenOpportunitySlug(slug: string): slug is ApprovedOpportunitySlug {
  const role = mockOpportunities.find((item) => item.slug === slug);
  return Boolean(role && isOpportunityAcceptingApplications(role));
}

const humanNameRegex = /^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]{1,119}$/u;

// Step 01 — Personal Information
export const personalStepSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Enter your full name.')
    .max(120, 'Use 120 characters or fewer.')
    .refine((value) => humanNameRegex.test(value), {
      message:
        'Enter a valid name using letters, spaces, hyphens, or apostrophes.',
    }),
  email: z
    .email('Enter a valid email address (for example, name@example.com).')
    .max(254, 'Use 254 characters or fewer.'),
  phone: z
    .string()
    .trim()
    .min(1, 'Enter your telephone number.')
    .max(32, 'Use 32 characters or fewer.')
    .refine(isValidApplicantPhone, {
      message:
        'Enter a valid Tanzanian phone number (e.g. 0712 345 678 or +255 712 345 678) or international number with +.',
    }),
  location: z
    .string()
    .trim()
    .min(2, 'Enter your current residential location (e.g. Njiro, Arusha).')
    .max(160, 'Use 160 characters or fewer.'),
});

// Step 02 — Educational Background
export const educationStepSchema = z.object({
  academicStatus: z
    .union([z.literal(''), z.enum(['currently-studying', 'recent-graduate'])])
    .refine(
      (val): val is 'currently-studying' | 'recent-graduate' => val !== '',
      {
        message:
          'Select whether you are currently studying or a recent graduate.',
      },
    ),
  institution: z
    .string()
    .trim()
    .min(2, 'Enter your university, college, or institution.')
    .max(180, 'Use 180 characters or fewer.'),
  fieldOfStudy: z
    .string()
    .trim()
    .min(2, 'Enter your course or field of study.')
    .max(180, 'Use 180 characters or fewer.'),
  educationLevel: z
    .union([
      z.literal(''),
      z.enum([
        'certificate',
        'diploma',
        'bachelors-degree',
        'masters-degree',
        'other',
      ]),
    ])
    .refine(
      (
        val,
      ): val is
        | 'certificate'
        | 'diploma'
        | 'bachelors-degree'
        | 'masters-degree'
        | 'other' => val !== '',
      {
        message: 'Select an education level or qualification.',
      },
    ),
});

const primaryRoleSlugSchema = z
  .union([z.literal(''), z.enum(APPROVED_OPPORTUNITY_SLUGS)])
  .refine((val): val is ApprovedOpportunitySlug => val !== '', {
    message: 'Select a primary volunteer opportunity.',
  })
  .refine(isOpenOpportunitySlug, {
    message:
      'Selected primary opportunity is not currently open for applications.',
  });

const alternativeRoleSlugSchema = z
  .union([z.literal(''), z.enum(APPROVED_OPPORTUNITY_SLUGS)])
  .refine((value) => value === '' || isOpenOpportunitySlug(value), {
    message:
      'Selected alternative opportunity is not currently open for applications.',
  });

// Step 03 — Opportunity Selection
export const opportunityStepSchema = z
  .object({
    primaryRoleSlug: primaryRoleSlugSchema,
    alternativeRoleSlug: alternativeRoleSlugSchema,
    primaryRoleReason: z
      .string()
      .trim()
      .min(1, 'Share briefly why you chose this primary volunteer opportunity.')
      .max(1500, 'Use 1,500 characters or fewer.'),
  })
  .refine(
    (data) =>
      data.alternativeRoleSlug === '' ||
      data.alternativeRoleSlug !== data.primaryRoleSlug,
    {
      path: ['alternativeRoleSlug'],
      message:
        'Choose an alternative opportunity that is different from your primary role.',
    },
  );

const optionalPortfolioUrlSchema = z
  .string()
  .trim()
  .max(500, 'Use 500 characters or fewer.')
  .refine(
    (value) => {
      if (value === '') return true;
      try {
        const parsed = new URL(value);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:';
      } catch {
        return false;
      }
    },
    {
      message:
        'Enter a valid http:// or https:// link, or leave this optional field blank.',
    },
  );

// Step 04 — Skills and Experience
export const experienceStepSchema = z
  .object({
    selectedSkills: z.array(z.string().trim().min(1).max(80)).max(20),
    customSkills: z.array(z.string().trim().min(1).max(80)).max(15),
    experienceLevel: z
      .union([
        z.literal(''),
        z.enum([
          'getting-started',
          'learning-practicing',
          'completed-projects',
          'practical-experience',
        ]),
      ])
      .refine(
        (
          val,
        ): val is
          | 'getting-started'
          | 'learning-practicing'
          | 'completed-projects'
          | 'practical-experience' => val !== '',
        {
          message:
            'Select the option that best describes your current experience level.',
        },
      ),
    selectedTools: z.array(z.string().trim().min(1).max(80)).max(20),
    customTools: z.array(z.string().trim().min(1).max(80)).max(15),
    noToolsExperience: z.boolean(),
    portfolioUrl: optionalPortfolioUrlSchema,
    roleQuestionAnswer: z
      .string()
      .trim()
      .min(1, 'Share your response to the role-specific question.')
      .max(2000, 'Use 2,000 characters or fewer.'),
  })
  .refine((data) => data.selectedSkills.length + data.customSkills.length > 0, {
    path: ['selectedSkills'],
    message: 'Select at least one relevant skill or add your own.',
  })
  .refine(
    (data) =>
      data.noToolsExperience ||
      data.selectedTools.length + data.customTools.length > 0,
    {
      path: ['selectedTools'],
      message:
        'Select at least one tool, add your own, or indicate that you have not used these tools yet.',
    },
  );

// Step 05 — Motivation and Availability
export const motivationStepSchema = z.object({
  whyJoin: z
    .string()
    .trim()
    .min(1, 'Share why you would like to join Steward Companion.')
    .max(2000, 'Use 2,000 characters or fewer.'),
  learnDevelop: z
    .string()
    .trim()
    .min(1, 'Share what you hope to learn or develop during the program.')
    .max(2000, 'Use 2,000 characters or fewer.'),
  contribute: z
    .string()
    .trim()
    .min(1, 'Share how you would like to contribute to the community.')
    .max(2000, 'Use 2,000 characters or fewer.'),
  weeklyAvailability: z
    .union([
      z.literal(''),
      z.enum([
        'under-5-hours',
        '5-to-10-hours',
        'over-10-hours',
        'flexible-discuss',
      ]),
    ])
    .refine(
      (
        val,
      ): val is
        | 'under-5-hours'
        | '5-to-10-hours'
        | 'over-10-hours'
        | 'flexible-discuss' => val !== '',
      {
        message: 'Select your reasonable weekly availability.',
      },
    ),
  hybridAvailability: z
    .union([z.literal(''), z.enum(['yes', 'discuss', 'no'])])
    .refine((val): val is 'yes' | 'discuss' | 'no' => val !== '', {
      message:
        'Select whether you can participate in hybrid activities in Arusha.',
    }),
  referralSource: z.union([
    z.literal(''),
    z.enum([
      'whatsapp',
      'instagram',
      'linkedin',
      'university-college',
      'friend-referral',
      'other',
    ]),
  ]),
});

export const EMPTY_ROLE_EXPERIENCE: RoleSpecificExperienceValues = {
  selectedSkills: [],
  customSkills: [],
  selectedTools: [],
  customTools: [],
  noToolsExperience: false,
  roleQuestionAnswer: '',
};

export function hasSubstantialRoleExperience(
  values: RoleSpecificExperienceValues | undefined,
): boolean {
  if (!values) return false;
  return (
    values.roleQuestionAnswer.trim().length > 0 ||
    values.selectedSkills.length > 0 ||
    values.customSkills.length > 0 ||
    values.selectedTools.length > 0 ||
    values.customTools.length > 0 ||
    values.noToolsExperience
  );
}

export interface DraftValidationSummary {
  isComplete: boolean;
  firstInvalidStep: DataEntryStepIndex | null;
  payload: NormalizedApplicationPayload | null;
}

/**
 * Validates all five Phase 4 data-entry stages and produces a normalized payload
 * containing ONLY the active primary role's conditional responses and normalized E.164 phone.
 */
export function validateCompleteApplicationDraft(
  state: ApplicationFlowState,
): DraftValidationSummary {
  const s1 = personalStepSchema.safeParse(state.personal);
  if (!s1.success)
    return { isComplete: false, firstInvalidStep: 1, payload: null };

  const s2 = educationStepSchema.safeParse(state.education);
  if (!s2.success)
    return { isComplete: false, firstInvalidStep: 2, payload: null };

  const s3 = opportunityStepSchema.safeParse(state.opportunity);
  if (!s3.success)
    return { isComplete: false, firstInvalidStep: 3, payload: null };

  const activeSlug = s3.data.primaryRoleSlug;
  const activeRoleExp =
    state.roleExperienceBySlug[activeSlug] ?? EMPTY_ROLE_EXPERIENCE;
  const s4 = experienceStepSchema.safeParse({
    ...state.commonExperience,
    ...activeRoleExp,
  });
  if (!s4.success)
    return { isComplete: false, firstInvalidStep: 4, payload: null };

  const s5 = motivationStepSchema.safeParse(state.motivation);
  if (!s5.success)
    return { isComplete: false, firstInvalidStep: 5, payload: null };

  const roleConfig = roleQuestionsConfig[activeSlug];
  if (
    s4.data.selectedSkills.some(
      (skill) => !roleConfig.suggestedSkills.includes(skill),
    ) ||
    (!s4.data.noToolsExperience &&
      s4.data.selectedTools.some(
        (tool) => !roleConfig.suggestedTools.includes(tool),
      ))
  ) {
    return { isComplete: false, firstInvalidStep: 4, payload: null };
  }
  const dedupedSkills = Array.from(
    new Set([...s4.data.selectedSkills, ...s4.data.customSkills]),
  );
  const dedupedTools = s4.data.noToolsExperience
    ? []
    : Array.from(new Set([...s4.data.selectedTools, ...s4.data.customTools]));

  return {
    isComplete: true,
    firstInvalidStep: null,
    payload: {
      personal: {
        fullName: s1.data.fullName,
        email: s1.data.email,
        phone: normalizePhoneNumber(s1.data.phone),
        location: s1.data.location,
      },
      education: {
        academicStatus: s2.data.academicStatus,
        institution: s2.data.institution,
        fieldOfStudy: s2.data.fieldOfStudy,
        educationLevel: s2.data.educationLevel,
      },
      opportunity: {
        primaryRoleSlug: activeSlug,
        alternativeRoleSlug:
          s3.data.alternativeRoleSlug === ''
            ? null
            : s3.data.alternativeRoleSlug,
        primaryRoleReason: s3.data.primaryRoleReason,
      },
      experience: {
        skills: dedupedSkills,
        experienceLevel: s4.data.experienceLevel,
        tools: dedupedTools,
        noToolsExperience: s4.data.noToolsExperience,
        portfolioUrl: s4.data.portfolioUrl === '' ? null : s4.data.portfolioUrl,
        roleQuestionId: activeSlug,
        roleQuestionPrompt: roleConfig.questionPrompt,
        roleQuestionAnswer: s4.data.roleQuestionAnswer,
      },
      motivation: {
        whyJoin: s5.data.whyJoin,
        learnDevelop: s5.data.learnDevelop,
        contribute: s5.data.contribute,
        weeklyAvailability: s5.data.weeklyAvailability,
        hybridAvailability: s5.data.hybridAvailability,
        referralSource:
          s5.data.referralSource === '' ? null : s5.data.referralSource,
      },
    },
  };
}
