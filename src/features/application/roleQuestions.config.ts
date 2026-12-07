import type { ApprovedOpportunitySlug } from '../../mocks/opportunities';

export interface RoleQuestionConfig {
  slug: ApprovedOpportunitySlug;
  suggestedSkills: readonly string[];
  suggestedTools: readonly string[];
  questionPrompt: string;
  questionHint: string;
}

/**
 * Centralized conditional role question, skill, and tool configuration.
 * Keyed by approved public opportunity slug.
 */
export const roleQuestionsConfig: Record<ApprovedOpportunitySlug, RoleQuestionConfig> = {
  'marketing-community-engagement': {
    slug: 'marketing-community-engagement',
    suggestedSkills: [
      'Communication',
      'Community engagement',
      'Social media management',
      'Campaign planning',
      'Public speaking',
      'Market research',
    ],
    suggestedTools: [
      'Meta Business Suite',
      'Canva',
      'Google Workspace',
      'Social media platforms',
    ],
    questionPrompt: 'How would you introduce Steward Companion to a new student community?',
    questionHint:
      'Share how you would spark genuine curiosity and trust among students or recent graduates in Arusha.',
  },
  'finance-research': {
    slug: 'finance-research',
    suggestedSkills: [
      'Financial analysis',
      'Financial literacy',
      'Research',
      'Data analysis',
      'Report writing',
      'Critical thinking',
    ],
    suggestedTools: [
      'Microsoft Excel',
      'Google Sheets',
      'Power BI',
      'Research tools',
    ],
    questionPrompt: 'Which financial challenge affecting young people interests you, and why?',
    questionHint:
      'Focus on a real everyday question or gap you would enjoy exploring through research.',
  },
  'graphics-designer': {
    slug: 'graphics-designer',
    suggestedSkills: [
      'Typography',
      'Visual communication',
      'Layout design',
      'Brand identity',
      'Illustration',
      'Social media design',
    ],
    suggestedTools: [
      'Adobe Photoshop',
      'Adobe Illustrator',
      'Figma',
      'Canva',
      'Affinity',
    ],
    questionPrompt:
      'Tell us about a visual design project you have created or would like to create.',
    questionHint:
      'Describe the idea, who it is for, and how visual design helps make the message clear.',
  },
  'content-creator': {
    slug: 'content-creator',
    suggestedSkills: [
      'Copywriting',
      'Storytelling',
      'Research',
      'Scriptwriting',
      'Content planning',
      'Social media',
    ],
    suggestedTools: [
      'Google Docs',
      'Notion',
      'Canva',
      'Content management tools',
    ],
    questionPrompt: 'What type of financial education content would you enjoy creating?',
    questionHint:
      'Mention the topic, format, or tone you think makes financial knowledge approachable.',
  },
  videographer: {
    slug: 'videographer',
    suggestedSkills: [
      'Camera operation',
      'Video editing',
      'Storyboarding',
      'Lighting',
      'Audio recording',
      'Visual storytelling',
    ],
    suggestedTools: [
      'Premiere Pro',
      'DaVinci Resolve',
      'CapCut',
      'After Effects',
    ],
    questionPrompt: 'Tell us about your approach to communicating an idea through video.',
    questionHint:
      'Share how you think about framing, pacing, sound, or human presence when telling a visual story.',
  },
};

