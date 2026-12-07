import type {
  Opportunity,
  OpportunityCategoryId,
  OpportunityCategoryMeta,
  OpportunityFilterId,
} from '../types/recruitment';

export const APPROVED_OPPORTUNITY_SLUGS = [
  'marketing-community-engagement',
  'finance-research',
  'graphics-designer',
  'content-creator',
  'videographer',
] as const;

export type ApprovedOpportunitySlug = (typeof APPROVED_OPPORTUNITY_SLUGS)[number];

export const opportunityCategories: OpportunityCategoryMeta[] = [
  { id: 'all', label: 'All opportunities' },
  { id: 'marketing', label: 'Marketing' },
  { id: 'finance-research', label: 'Finance & Research' },
  { id: 'creative-media', label: 'Creative & Media' },
];

const VALID_CATEGORY_IDS = new Set<OpportunityCategoryId>([
  'marketing',
  'finance-research',
  'creative-media',
]);

const VALID_OPPORTUNITY_SLUGS = new Set<string>(APPROVED_OPPORTUNITY_SLUGS);

export function isApprovedOpportunitySlug(slug: string | null | undefined): slug is ApprovedOpportunitySlug {
  return Boolean(slug && VALID_OPPORTUNITY_SLUGS.has(slug));
}

export function isOpportunityAcceptingApplications(
  role: Pick<Opportunity, 'slug' | 'availabilityStatus'> | null | undefined,
): boolean {
  if (!role || !isApprovedOpportunitySlug(role.slug)) return false;
  return role.availabilityStatus === 'open' || role.availabilityStatus === 'preview-only';
}

export function buildRoleApplicationHref(
  role: Pick<Opportunity, 'slug' | 'availabilityStatus'> | null | undefined,
): string | null {
  if (!role || !isOpportunityAcceptingApplications(role)) return null;
  return `/apply?role=${encodeURIComponent(role.slug)}`;
}

export function parseOpportunityFilter(raw: string | null | undefined): OpportunityFilterId {
  if (raw && VALID_CATEGORY_IDS.has(raw as OpportunityCategoryId)) {
    return raw as OpportunityCategoryId;
  }
  return 'all';
}

export function filterOpportunities(
  opportunities: readonly Opportunity[],
  filter: OpportunityFilterId,
): Opportunity[] {
  const ordered = [...opportunities].sort((a, b) => a.displayOrder - b.displayOrder);
  if (filter === 'all') {
    return ordered;
  }
  return ordered.filter(role => role.category === filter);
}

const SHARED_MANDATORY_EXPECTATIONS = [
  'Student or recent graduate able to collaborate in a hybrid arrangement in Arusha, Tanzania.',
  'Genuine curiosity, reliability and willingness to learn within a three-month voluntary commitment.',
  'Readiness to participate in the application, interview and role-relevant practical assessment.',
];

/**
 * Single centralized source of truth for the five approved volunteer opportunities.
 * Editorial descriptions remain structured for straightforward review and future backend handoff.
 */
export const mockOpportunities: Opportunity[] = [
  {
    id: 'marketing-community',
    slug: 'marketing-community-engagement',
    displayOrder: 1,
    title: 'Marketing & Community Engagement Volunteer',
    category: 'marketing',
    categoryLabel: 'Marketing',
    tagline: 'Connect people, grow communities and communicate meaningful ideas.',
    summary: 'Connect people, grow communities and communicate meaningful ideas.',
    purpose: 'Support brand awareness, outreach and community growth.',
    overview: [
      'As a Marketing & Community Engagement Volunteer, you will help shape how Steward Companion connects with students, recent graduates and curious minds across Arusha. Your work bridges thoughtful outreach with genuine community conversation.',
      'Working alongside peers and mentors in a hybrid rhythm, you will contribute to awareness campaigns, coordinate community learning activities and help cultivate an approachable, trusted environment around financial technology learning.',
    ],
    responsibilities: [
      'Support marketing and awareness campaigns.',
      'Identify outreach opportunities.',
      'Engage online and offline communities.',
      'Coordinate community activities.',
      'Support relationship building.',
      'Monitor marketing and engagement activities.',
    ],
    contributionAreas: [
      'Outreach',
      'Marketing campaigns',
      'Community engagement',
      'Brand awareness',
    ],
    relevantSkills: [
      'Communication',
      'Planning',
      'Outreach',
      'Networking',
      'Initiative',
    ],
    preferredBackgrounds: [
      'Marketing',
      'Business Administration',
      'Communications',
      'Public Relations',
      'Entrepreneurship',
    ],
    mandatoryExpectations: SHARED_MANDATORY_EXPECTATIONS,
    portfolioPreference: {
      recommended: false,
      note: 'A formal portfolio is not required; during the application you may optionally share examples of community, campus or communication initiatives you have supported.',
    },
    expectedContributions: [
      'Marketing plans',
      'Outreach activities',
      'Campaign reports',
      'Community engagement records',
    ],
    learningOutcomes: [
      'Plan and evaluate purpose-driven community outreach campaigns.',
      'Practice audience communication and relationship building in a fintech learning context.',
      'Collaborate across content, design and research contributors with mentor feedback.',
    ],
    whatToExpect:
      'Collaborate in a hybrid rhythm across Arusha to welcome emerging talent, shape outreach initiatives and learn alongside mentors.',
    location: 'Arusha, Tanzania',
    arrangement: 'Hybrid',
    durationMonths: 3,
    durationLabel: 'Three months initially',
    commitmentLabel: 'Flexible and mutually agreed',
    compensation: 'Voluntary and unpaid',
    targetAudience: 'Students and recent graduates',
    availabilityStatus: 'open',
    description: 'Support brand awareness, outreach and community growth.',
    source: 'mock',
  },
  {
    id: 'finance-research',
    slug: 'finance-research',
    displayOrder: 2,
    title: 'Finance & Research Volunteer',
    category: 'finance-research',
    categoryLabel: 'Finance & Research',
    tagline: 'Explore financial challenges and turn research into meaningful insights.',
    summary: 'Explore financial challenges and turn research into meaningful insights.',
    purpose:
      'Explore financial challenges and generate insights that support financial literacy, financial inclusion and fintech innovation.',
    overview: [
      'As a Finance & Research Volunteer, you will examine everyday financial questions, inclusion gaps and emerging financial technology possibilities relevant to communities in Tanzania.',
      'You will gather and synthesize credible information into clear research briefs that ground Steward Companion’s educational content and community discussions in thoughtful evidence.',
    ],
    responsibilities: [
      'Research financial literacy and inclusion.',
      'Explore financial behavior.',
      'Investigate fintech opportunities.',
      'Gather and analyze relevant information.',
      'Prepare research briefs.',
      'Support evidence-informed educational content and product improvement recommendations.',
    ],
    contributionAreas: [
      'Financial literacy',
      'Financial inclusion',
      'Financial behavior',
      'Fintech research',
    ],
    relevantSkills: [
      'Research',
      'Analytical thinking',
      'Written communication',
      'Basic data analysis',
      'Attention to detail',
    ],
    preferredBackgrounds: [
      'Finance',
      'Economics',
      'Accounting',
      'Banking',
      'Statistics',
      'Business',
    ],
    mandatoryExpectations: SHARED_MANDATORY_EXPECTATIONS,
    portfolioPreference: {
      recommended: false,
      note: 'A portfolio link is not required; academic research, essays or analytical coursework are welcome context during your application.',
    },
    expectedContributions: [
      'Research briefs',
      'Financial education resources',
      'Market insights',
      'Recommendations',
    ],
    learningOutcomes: [
      'Structure practical research around financial literacy, behavior and inclusion.',
      'Translate analytical findings into clear briefs for non-specialist readers.',
      'Gain exposure to fintech problem-framing through guided mentorship.',
    ],
    whatToExpect:
      'Investigate real financial technology questions in Tanzania, discuss insights with peers and build practical research fluency.',
    location: 'Arusha, Tanzania',
    arrangement: 'Hybrid',
    durationMonths: 3,
    durationLabel: 'Three months initially',
    commitmentLabel: 'Flexible and mutually agreed',
    compensation: 'Voluntary and unpaid',
    targetAudience: 'Students and recent graduates',
    availabilityStatus: 'open',
    description:
      'Explore financial challenges and generate insights that support financial literacy, financial inclusion and fintech innovation.',
    source: 'mock',
  },
  {
    id: 'graphics-designer',
    slug: 'graphics-designer',
    displayOrder: 3,
    title: 'Graphics Designer',
    category: 'creative-media',
    categoryLabel: 'Creative & Media',
    tagline: 'Transform ideas into distinctive and engaging visual experiences.',
    summary: 'Transform ideas into distinctive and engaging visual experiences.',
    purpose: 'Support visual communication and brand consistency.',
    overview: [
      'As a Graphics Designer, you will translate financial learning concepts and community initiatives into clear, approachable visual communication that upholds Steward Companion’s editorial sensibility.',
      'Collaborating closely with content creators, researchers and outreach peers, you will craft educational graphics, campaign visuals and presentation materials while refining your design craft.',
    ],
    responsibilities: [
      'Design social media graphics.',
      'Create promotional materials.',
      'Develop educational visual assets.',
      'Support campaign designs.',
      'Maintain brand consistency.',
      'Collaborate with the content and marketing teams.',
    ],
    contributionAreas: [
      'Social media graphics',
      'Educational visuals',
      'Promotional materials',
      'Brand consistency',
    ],
    relevantSkills: [
      'Typography',
      'Visual communication',
      'Layout',
      'Creativity',
      'Attention to detail',
    ],
    preferredBackgrounds: [
      'Graphic Design',
      'Visual Communication',
      'Multimedia',
      'Relevant self-directed learning',
    ],
    mandatoryExpectations: SHARED_MANDATORY_EXPECTATIONS,
    portfolioPreference: {
      recommended: true,
      note: 'Optional work samples encouraged: sharing personal projects, student design work or visual studies is helpful during application, though a formal commercial portfolio is not mandatory.',
    },
    expectedContributions: [
      'Campaign graphics',
      'Infographics',
      'Presentation assets',
      'Educational visuals',
    ],
    learningOutcomes: [
      'Apply consistent brand systems, editorial typography and visual hierarchy to real briefs.',
      'Distill complex financial concepts into legible infographics and educational visuals.',
      'Develop collaborative critique and iteration habits alongside creative peers.',
    ],
    whatToExpect:
      'Work closely with content and community contributors to craft thoughtful visual systems with constructive design feedback.',
    location: 'Arusha, Tanzania',
    arrangement: 'Hybrid',
    durationMonths: 3,
    durationLabel: 'Three months initially',
    commitmentLabel: 'Flexible and mutually agreed',
    compensation: 'Voluntary and unpaid',
    targetAudience: 'Students and recent graduates',
    availabilityStatus: 'open',
    description: 'Support visual communication and brand consistency.',
    source: 'mock',
  },
  {
    id: 'content-creator',
    slug: 'content-creator',
    displayOrder: 4,
    title: 'Content Creator',
    category: 'creative-media',
    categoryLabel: 'Creative & Media',
    tagline: 'Educate, inform and inspire through thoughtful storytelling.',
    summary: 'Educate, inform and inspire through thoughtful storytelling.',
    purpose:
      "Develop engaging and accessible content that communicates financial knowledge and Steward Companion's value.",
    overview: [
      'As a Content Creator, you will turn financial concepts, research insights and community stories into clear, engaging writing and scripts that resonate with emerging talent.',
      'Working across articles, educational posts and short-form scripts, you will collaborate with design, research and video contributors to make financial knowledge human and approachable.',
    ],
    responsibilities: [
      'Research educational content topics.',
      'Write social media captions.',
      'Develop articles and short-form scripts.',
      'Simplify financial concepts.',
      'Collaborate with design and video teams.',
      'Support content planning.',
    ],
    contributionAreas: [
      'Educational content',
      'Copywriting',
      'Articles',
      'Scripts',
      'Content planning',
    ],
    relevantSkills: [
      'Writing',
      'Storytelling',
      'Research',
      'Communication',
      'Creativity',
    ],
    preferredBackgrounds: [
      'Journalism',
      'Communications',
      'Marketing',
      'English',
      'Finance or related areas',
    ],
    mandatoryExpectations: SHARED_MANDATORY_EXPECTATIONS,
    portfolioPreference: {
      recommended: true,
      note: 'Optional writing samples encouraged: you may share articles, blog posts, scripts or campus publications if available, though prior published work is not mandatory.',
    },
    expectedContributions: [
      'Content calendars',
      'Educational posts',
      'Articles',
      'Captions and scripts',
    ],
    learningOutcomes: [
      'Shape accessible educational narratives around financial literacy and technology.',
      'Build editorial planning, scripting and multi-format storytelling discipline.',
      'Collaborate across research, graphic design and video workflows.',
    ],
    whatToExpect:
      'Turn fintech concepts and community learning moments into approachable articles, scripts and educational series.',
    location: 'Arusha, Tanzania',
    arrangement: 'Hybrid',
    durationMonths: 3,
    durationLabel: 'Three months initially',
    commitmentLabel: 'Flexible and mutually agreed',
    compensation: 'Voluntary and unpaid',
    targetAudience: 'Students and recent graduates',
    availabilityStatus: 'open',
    description:
      "Develop engaging and accessible content that communicates financial knowledge and Steward Companion's value.",
    source: 'mock',
  },
  {
    id: 'videographer',
    slug: 'videographer',
    displayOrder: 5,
    title: 'Videographer',
    category: 'creative-media',
    categoryLabel: 'Creative & Media',
    tagline: 'Bring meaningful stories to life through visual storytelling.',
    summary: 'Bring meaningful stories to life through visual storytelling.',
    purpose:
      'Produce visual stories and video content that communicate educational initiatives and organizational activities.',
    overview: [
      'As a Videographer, you will plan, capture and edit authentic visual stories that bring Steward Companion’s educational initiatives and community conversations to life.',
      'From short-form educational videos and peer interviews to documenting Arusha community sessions, you will practice thoughtful visual storytelling in a supportive hybrid environment.',
    ],
    responsibilities: [
      'Plan and record video content.',
      'Produce short-form videos.',
      'Edit recorded footage.',
      'Support interviews.',
      'Create educational video content.',
      'Cover relevant events and activities.',
    ],
    contributionAreas: [
      'Short-form videos',
      'Interviews',
      'Educational videos',
      'Event coverage',
    ],
    relevantSkills: [
      'Camera operation',
      'Framing',
      'Video editing',
      'Storytelling',
      'Visual creativity',
    ],
    preferredBackgrounds: [
      'Film Production',
      'Multimedia',
      'Journalism',
      'Photography',
      'Relevant self-directed learning',
    ],
    mandatoryExpectations: SHARED_MANDATORY_EXPECTATIONS,
    portfolioPreference: {
      recommended: true,
      note: 'Optional video samples encouraged: sharing short clips, student reels or personal edits is helpful context, though professional production credits are not mandatory.',
    },
    expectedContributions: [
      'Short-form videos',
      'Educational videos',
      'Interviews',
      'Event highlights',
    ],
    learningOutcomes: [
      'Plan, shoot and edit educational and documentary-style short-form video.',
      'Develop interview framing, pacing and narrative editing with constructive feedback.',
      'Collaborate with writers and designers on cohesive visual series.',
    ],
    whatToExpect:
      'Document community learning sessions, conversations and educational stories across in-person Arusha sessions and remote edits.',
    location: 'Arusha, Tanzania',
    arrangement: 'Hybrid',
    durationMonths: 3,
    durationLabel: 'Three months initially',
    commitmentLabel: 'Flexible and mutually agreed',
    compensation: 'Voluntary and unpaid',
    targetAudience: 'Students and recent graduates',
    availabilityStatus: 'open',
    description:
      'Produce visual stories and video content that communicate educational initiatives and organizational activities.',
    source: 'mock',
  },
];
