import type { z } from 'zod';
import type { applicationSchema, roleIdSchema } from '../schemas/application';

export type RoleId = z.infer<typeof roleIdSchema>;
export type ApplicationResponses = z.infer<typeof applicationSchema>;
export type ApplicationDraft = Partial<ApplicationResponses>;
export type OpportunityCategoryId =
  | 'marketing'
  | 'finance-research'
  | 'creative-media';

export type OpportunityFilterId = 'all' | OpportunityCategoryId;

export interface OpportunityCategoryMeta {
  id: OpportunityFilterId;
  label: string;
}

export type OpportunityAvailabilityStatus =
  | 'open'
  | 'preview-only'
  | 'closed'
  | 'unavailable';

export interface PortfolioPreference {
  recommended: boolean;
  note: string;
}

export interface Opportunity {
  id: RoleId;
  slug: string;
  displayOrder: number;
  title: string;
  category: OpportunityCategoryId;
  categoryLabel: 'Marketing' | 'Finance & Research' | 'Creative & Media';
  tagline: string;
  summary: string;
  purpose: string;
  overview: string[];
  responsibilities: string[];
  contributionAreas: string[];
  relevantSkills: string[];
  preferredBackgrounds: string[];
  mandatoryExpectations: string[];
  portfolioPreference: PortfolioPreference;
  expectedContributions: string[];
  learningOutcomes: string[];
  whatToExpect: string;
  location: 'Arusha, Tanzania';
  arrangement: 'Hybrid';
  durationMonths: 3;
  durationLabel: 'Three months initially';
  commitmentLabel: 'Flexible and mutually agreed';
  compensation: 'Voluntary and unpaid';
  targetAudience: 'Students and recent graduates';
  availabilityStatus: OpportunityAvailabilityStatus;
  description: string;
  source: 'mock';
}

export interface NavigationLinkItem {
  label: string;
  href: string;
  kind: 'anchor' | 'route';
}

export interface ProgramFactItem {
  value: string;
  label: string;
}

export interface CommunityPillarItem {
  id: 'learn' | 'explore' | 'build';
  index: string;
  title: string;
  description: string;
  tone: 'primary' | 'accent' | 'energy';
}

export interface ProgramBenefitItem {
  id: string;
  index: string;
  title: string;
  description: string;
}

export interface RecruitmentStageItem {
  step: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
export type RecruitmentAvailability = {
  source: 'mock';
  status: 'preview-only' | 'closed';
  message: string;
};
export type SubmissionResult =
  | { kind: 'simulated'; reference: string; message: string }
  | { kind: 'validation-error'; fields: Record<string, string>; message: string }
  | { kind: 'unavailable' | 'error'; message: string };
export type SubmissionState =
  | { status: 'idle' | 'submitting' }
  | { status: 'complete'; result: SubmissionResult };
export interface RecruitmentService {
  listOpportunities(): Promise<Opportunity[]>;
  getOpportunity(slug: string): Promise<Opportunity | undefined>;
  getAvailability(): Promise<RecruitmentAvailability>;
  submitApplication(application: ApplicationResponses): Promise<SubmissionResult>;
}
