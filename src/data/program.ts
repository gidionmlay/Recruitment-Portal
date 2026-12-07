import { mockOpportunities } from '../mocks/opportunities';
import type { ProgramFactItem } from '../types/recruitment';

/**
 * Centralized program information and proposed editorial copy.
 * Structured so backend-provided recruitment configuration can replace
 * static values without redesigning presentation components.
 */
export const programInfo = {
  organizationName: 'Steward Companion',
  programLabel: 'Fintech Innovation & Learning Community',
  pillarsTagline: 'Learn. Explore. Build.',
  location: 'Arusha, Tanzania',
  city: 'Arusha',
  cohortTarget: '3–5 students and recent graduates',
  durationMonths: 3,
  arrangement: 'Hybrid',
  commitment: 'Flexible and mutually agreed',
  participation: 'Voluntary and unpaid',
  copyrightYear: 2026,
  hero: {
    eyebrow: 'Fintech Innovation & Learning Community · Arusha, Tanzania',
    headline: 'Your potential. A greater purpose.',
    description:
      'Join a community of curious minds, emerging talent and future innovators shaping the possibilities of financial technology.',
    primaryCta: {
      label: 'Explore opportunities',
      href: '#opportunities',
    },
    secondaryCta: {
      label: 'Discover the program',
      href: '#about',
    },
    imageCaption: 'Learn. Explore. Build. — Initial volunteer cohort · Arusha, Tanzania',
    imageAlt:
      'Illustrative editorial scene of young East African students and recent graduates collaborating around a sunlit studio table with notebooks and a laptop.',
  },
  about: {
    eyebrow: '01 / Why we exist',
    heading: 'More than a volunteer opportunity.',
    lead: 'Steward Companion is building a Fintech Innovation and Learning Community in Arusha, Tanzania — a grounded space for emerging talent to learn together, question how financial technology works, and contribute to meaningful initiatives.',
    body: 'Our initial three-month volunteer program welcomes 3–5 students and recent graduates. Working in a hybrid, flexible and mutually agreed arrangement, participants bring their distinct strengths while gaining structured training, mentorship, networking and practical exposure.',
    note: 'Participation is voluntary and unpaid, designed around shared curiosity, genuine contribution and personal growth.',
    imageAlt:
      'Illustrative editorial portrait of two young East African graduates reviewing research notes together in a sunlit learning space.',
  },
  pillars: {
    eyebrow: '02 / Our philosophy',
    heading: 'Growth begins with curiosity.',
    intro: 'Three interconnected principles guide how our community learns, questions and collaborates.',
  },
  opportunities: {
    eyebrow: '03 / Find your place',
    heading: 'Different talents. One shared purpose.',
    intro:
      'Five voluntary, hybrid roles open for students and recent graduates in Arusha. Select any role to preview its route details.',
  },
  benefits: {
    eyebrow: '04 / Your development',
    heading: 'Give your time. Grow your potential.',
    intro:
      'While participation is voluntary and unpaid, the program is structured so your time translates into lasting capability, perspective and community connection.',
    imageAlt:
      'Illustrative editorial scene of a mentor and two emerging professionals discussing ideas over notebooks at a bright studio table.',
  },
  process: {
    eyebrow: '05 / The process',
    heading: 'Your journey starts here.',
    intro:
      'A clear, human-centered selection process focused on your curiosity, readiness to learn and practical potential.',
  },
  faq: {
    eyebrow: '06 / Good to know',
    heading: 'A few things to know.',
    intro: 'Clear answers about how the three-month volunteer program works before you apply.',
  },
  finalCta: {
    eyebrow: 'Initial cohort · Arusha, Tanzania',
    heading: 'Great things begin with a first step.',
    description:
      "Bring your curiosity, your creativity and your willingness to grow. Let's explore what's possible together.",
    ctaLabel: 'Start your application',
    ctaHref: '/apply',
  },
  footer: {
    privacyNote: 'Draft privacy information (pending legal review)',
  },
} as const;

export const programFacts: ProgramFactItem[] = [
  {
    value: `${String(programInfo.durationMonths).padStart(2, '0')} months`,
    label: 'Duration',
  },
  {
    value: `${String(mockOpportunities.length).padStart(2, '0')} roles`,
    label: 'Opportunities',
  },
  {
    value: programInfo.city,
    label: 'Location',
  },
  {
    value: programInfo.arrangement,
    label: 'Working arrangement',
  },
];

