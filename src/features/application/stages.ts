import type { RoleId } from '../../types/recruitment';

export const applicationStages = [
  'Personal information',
  'Background',
  'Role selection',
  'Skills and experience',
  'Motivation and availability',
  'Review and consent',
] as const;

export const roleQuestions: Record<RoleId, string> = {
  'marketing-community': '[Placeholder] Describe a community activity you would like to help organise.',
  'finance-research': '[Placeholder] Describe a financial topic you would like to research.',
  'graphics-designer': '[Placeholder] Describe your approach to a visual communication brief.',
  'content-creator': '[Placeholder] Describe a story you would like to create.',
  videographer: '[Placeholder] Describe your approach to a short video project.',
};
