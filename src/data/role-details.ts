import type { RecruitmentStageItem } from '../types/recruitment';

export const roleDetailsCopy = {
  breadcrumb: {
    homeLabel: 'Home',
    opportunitiesLabel: 'Opportunities',
  },
  hero: {
    applyLabel: 'Apply for this role',
    closedBadge: 'Applications closed',
    closedNote: 'This volunteer role is not currently accepting new applications.',
    unavailableBadge: 'Currently unavailable',
  },
  summary: {
    heading: 'Opportunity at a glance',
    applyLabel: 'Apply for this role',
    closedLabel: 'Applications closed for this role',
    reassurance:
      'You can also specify an optional alternative role during your application.',
    fields: {
      location: 'Location',
      duration: 'Duration',
      arrangement: 'Working arrangement',
      commitment: 'Weekly commitment',
      participation: 'Participation',
      audience: 'Intended for',
    },
  },
  sections: {
    overview: {
      eyebrow: '01 / The opportunity',
      heading: 'About the role.',
      purposeLabel: 'Role purpose',
    },
    responsibilities: {
      eyebrow: '02 / Your contribution',
      heading: "What you'll do.",
    },
    candidateProfile: {
      eyebrow: '03 / Your potential',
      heading: "Who we're looking for.",
      fintechNoteTitle: 'No previous fintech career required',
      fintechNoteBody:
        'Previous professional experience in financial technology is not mandatory. We value curiosity, foundational capability in your chosen area and willingness to grow.',
      mandatoryHeading: 'Core expectations (required)',
      skillsHeading: 'Relevant skills',
      backgroundsHeading: 'Preferred backgrounds (helpful, not restrictive)',
      portfolioHeading: 'Work samples & portfolio',
    },
    contributions: {
      eyebrow: '04 / Making an impact',
      heading: 'Ideas into action.',
      intro:
        'Examples of tangible work you may collaborate on during the three-month cohort, shaped around mutual learning rather than rigid production quotas.',
    },
    learning: {
      eyebrow: '05 / Your growth',
      heading: 'Contribute today. Grow for tomorrow.',
      intro:
        'While participation is voluntary and unpaid, Steward Companion structures the cohort around practical growth, mentorship and peer learning.',
      roleOutcomesHeading: 'In this role, you will practice',
    },
    process: {
      eyebrow: '06 / Selection journey',
      heading: 'What happens next?',
      intro:
        'Every applicant progresses through the same transparent four-stage selection journey.',
    },
    related: {
      eyebrow: 'Continue exploring',
      heading: 'Discover other possibilities.',
      allLinkLabel: 'View all opportunities',
    },
    finalCta: {
      eyebrow: 'Learn. Explore. Build. · Arusha, Tanzania',
      heading: 'Ready to make your contribution?',
      descriptionPrefix:
        'Bring your curiosity and strengths to the three-month hybrid cohort as a',
      applyLabel: 'Apply for this role',
      closedNote:
        'Applications for this specific position are closed. Explore other open volunteer opportunities above.',
    },
  },
  notFound: {
    eyebrow: 'Opportunity not found',
    heading: 'We could not find that volunteer role.',
    description:
      'The link may be outdated or the role identifier is not part of Steward Companion’s five approved volunteer opportunities.',
    backLabel: 'Explore open opportunities',
    homeLabel: 'Return to home page',
  },
  unavailable: {
    eyebrow: 'Role unavailable',
    heading: 'This volunteer opportunity is currently unavailable.',
    description:
      'This position is not open for applications right now. You can explore other active volunteer roles in our Arusha cohort below.',
    backLabel: 'View available opportunities',
  },
  error: {
    eyebrow: 'Unable to load role',
    heading: 'Something interrupted loading this opportunity.',
    description: 'Please try loading the role details again or return to the opportunities list.',
    retryLabel: 'Try again',
    backLabel: 'Back to opportunities',
  },
} as const;

export const roleRecruitmentStages: RecruitmentStageItem[] = [
  {
    step: '01',
    title: 'Application',
    subtitle: 'Stage 01',
    description:
      'Submit your background, motivation and primary volunteer role selection (plus an optional alternative role).',
  },
  {
    step: '02',
    title: 'Interview',
    subtitle: 'Shortlisted applicants',
    description:
      'Connect with the team to discuss your curiosity, relevant strengths and mutual availability.',
  },
  {
    step: '03',
    title: 'Practical assessment',
    subtitle: 'Stage 03',
    description:
      'Complete a focused, role-relevant exercise demonstrating how you approach real problems.',
  },
  {
    step: '04',
    title: 'Selection and onboarding',
    subtitle: 'Stage 04',
    description:
      'Selected volunteers join the three-month hybrid cohort in Arusha and begin collaborative onboarding.',
  },
];

