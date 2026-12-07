import type {
  AcademicStatus,
  EducationLevel,
  ExperienceLevel,
  HybridAvailability,
  ReferralSource,
  WeeklyAvailability,
} from './application.types';

export interface StepDefinition {
  number: 1 | 2 | 3 | 4 | 5 | 6;
  code: string;
  label: string;
  shortLabel: string;
}

export const APPLICATION_STEPS: readonly StepDefinition[] = [
  { number: 1, code: '01', label: 'Personal information', shortLabel: 'Personal' },
  { number: 2, code: '02', label: 'Educational background', shortLabel: 'Education' },
  { number: 3, code: '03', label: 'Opportunity selection', shortLabel: 'Opportunity' },
  { number: 4, code: '04', label: 'Skills and experience', shortLabel: 'Experience' },
  { number: 5, code: '05', label: 'Motivation and availability', shortLabel: 'Motivation' },
  { number: 6, code: '06', label: 'Review and consent', shortLabel: 'Review' },
] as const;

export const ACADEMIC_STATUS_OPTIONS: readonly {
  value: AcademicStatus;
  title: string;
  description: string;
}[] = [
  {
    value: 'currently-studying',
    title: 'Currently studying',
    description: 'Enrolled in a university, college, or technical institution.',
  },
  {
    value: 'recent-graduate',
    title: 'Recent graduate',
    description: 'Completed studies and looking to build practical capability and community.',
  },
];

export const EDUCATION_LEVEL_OPTIONS: readonly {
  value: EducationLevel;
  label: string;
}[] = [
  { value: 'certificate', label: 'Certificate' },
  { value: 'diploma', label: 'Diploma' },
  { value: 'bachelors-degree', label: "Bachelor's degree" },
  { value: 'masters-degree', label: "Master's degree" },
  { value: 'other', label: 'Other' },
];

export const EXPERIENCE_LEVEL_OPTIONS: readonly {
  value: ExperienceLevel;
  title: string;
  description: string;
}[] = [
  {
    value: 'getting-started',
    title: "I'm just getting started.",
    description: 'Curious and building foundational familiarity in this area.',
  },
  {
    value: 'learning-practicing',
    title: "I've been learning and practicing.",
    description: 'Exploring concepts through coursework, self-study, or practice exercises.',
  },
  {
    value: 'completed-projects',
    title: "I've completed some projects.",
    description: 'Applied skills to personal, student, community, or freelance projects.',
  },
  {
    value: 'practical-experience',
    title: 'I have practical working experience.',
    description: 'Contributed in structured teams, internships, or organizational roles.',
  },
];

export const WEEKLY_AVAILABILITY_OPTIONS: readonly {
  value: WeeklyAvailability;
  title: string;
  description: string;
}[] = [
  {
    value: 'under-5-hours',
    title: 'Less than five hours',
    description: 'Light weekly rhythm alongside studies or commitments.',
  },
  {
    value: '5-to-10-hours',
    title: 'Five to ten hours',
    description: 'Steady weekly time for learning sessions and collaborative tasks.',
  },
  {
    value: 'over-10-hours',
    title: 'More than ten hours',
    description: 'Substantial weekly availability for deeper project involvement.',
  },
  {
    value: 'flexible-discuss',
    title: "Flexible — let's discuss",
    description: 'Open to agreeing a sustainable weekly rhythm together.',
  },
];

export const HYBRID_AVAILABILITY_OPTIONS: readonly {
  value: HybridAvailability;
  title: string;
  description: string;
}[] = [
  {
    value: 'yes',
    title: 'Yes',
    description: 'Able to join in-person learning and collaboration sessions in Arusha.',
  },
  {
    value: 'discuss',
    title: 'I would like to discuss my availability',
    description: 'Interested in exploring how hybrid sessions can fit my schedule or location.',
  },
  {
    value: 'no',
    title: 'No',
    description: 'Not currently able to attend in-person activities in Arusha.',
  },
];

export const REFERRAL_SOURCE_OPTIONS: readonly {
  value: ReferralSource;
  label: string;
}[] = [
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'university-college', label: 'University or college' },
  { value: 'friend-referral', label: 'Friend or referral' },
  { value: 'other', label: 'Other' },
];

export const applicationCopy = {
  header: {
    programLabel: 'Volunteer Application · Arusha',
    exitLabel: 'Exit application',
  },
  memoryFooter:
    'In-memory draft only · Responses stay in this browser tab and clear if you refresh.',
  intro: {
    eyebrow: 'Fintech Innovation & Learning Community · Initial Cohort',
    heading: 'Your next chapter starts here.',
    description:
      "We're interested in learning about your journey, your interests and what you'd like to contribute to Steward Companion.",
    estimateLabel: 'Estimated time: 10–15 minutes',
    estimateNote: 'Provisional estimate · 5 short sections before review',
    conditionsHeading: 'Before you begin',
    conditions: [
      { label: 'Location', value: 'Based in Arusha, Tanzania' },
      { label: 'Duration', value: 'Three months initially' },
      { label: 'Arrangement', value: 'Hybrid collaboration' },
      { label: 'Participation', value: 'Voluntary and unpaid' },
      { label: 'Commitment', value: 'Flexible and mutually agreed weekly hours' },
      { label: 'Role choice', value: 'One primary role + one optional alternative role' },
    ],
    memoryNotice:
      'Privacy & draft note: Your responses remain in this tab’s memory only while you move between steps. Refreshing or closing the tab clears your draft, and nothing is sent to a server during this phase.',
    beginLabel: 'Begin application',
    continueLabel: 'Continue your draft',
  },
  steps: {
    personal: {
      eyebrow: 'Step 01 / Personal information',
      heading: "Let's get to know you.",
      description: 'Every journey starts with an introduction.',
    },
    education: {
      eyebrow: 'Step 02 / Educational background',
      heading: 'Tell us about your journey.',
      description:
        'Steward Companion welcomes students and recent graduates across diverse disciplines.',
    },
    opportunity: {
      eyebrow: 'Step 03 / Opportunity selection',
      heading: 'Find where you belong.',
      description:
        'Choose the primary volunteer track that best fits your curiosity and strengths, plus an optional second choice.',
    },
    experience: {
      eyebrow: 'Step 04 / Skills and experience',
      heading: 'Show us your potential.',
      description:
        "You don't need to know everything. We'd like to understand what you know, what you've tried and what you're interested in developing.",
    },
    motivation: {
      eyebrow: 'Step 05 / Motivation and availability',
      heading: 'What inspires you?',
      description:
        'Share what draws you to this learning community and how we can shape a mutually agreed weekly rhythm.',
    },
  },
  exitDialog: {
    title: 'Leave your application draft?',
    description:
      'Your responses are held in this tab’s memory only and are not saved permanently. Leaving the application flow will clear your unsaved progress if you close or refresh.',
    stayLabel: 'Continue applying',
    leaveLabel: 'Discard & exit',
  },
} as const;

