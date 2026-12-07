import type { RecruitmentStageItem } from '../types/recruitment';

export const recruitmentStages: RecruitmentStageItem[] = [
  {
    step: '01',
    title: 'Apply',
    subtitle: 'Share your interest',
    description:
      'Tell us about your background, curiosity and the volunteer role where you want to contribute.',
  },
  {
    step: '02',
    title: 'Connect',
    subtitle: 'Interview',
    description:
      'Have a conversation with the team to explore mutual expectations, goals and alignment.',
  },
  {
    step: '03',
    title: 'Show your potential',
    subtitle: 'Practical assessment',
    description:
      'Complete a focused, role-relevant exercise that highlights how you think and approach problems.',
  },
  {
    step: '04',
    title: 'Join the community',
    subtitle: 'Selection and onboarding',
    description:
      'Selected participants are welcomed into the three-month hybrid cohort in Arusha.',
  },
];

