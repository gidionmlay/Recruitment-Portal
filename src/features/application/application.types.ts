import type { ApprovedOpportunitySlug } from '../../mocks/opportunities';

export type AcademicStatus = 'currently-studying' | 'recent-graduate';

export type EducationLevel =
  | 'certificate'
  | 'diploma'
  | 'bachelors-degree'
  | 'masters-degree'
  | 'other';

export type ExperienceLevel =
  | 'getting-started'
  | 'learning-practicing'
  | 'completed-projects'
  | 'practical-experience';

export type WeeklyAvailability =
  | 'under-5-hours'
  | '5-to-10-hours'
  | 'over-10-hours'
  | 'flexible-discuss';

export type HybridAvailability = 'yes' | 'discuss' | 'no';

export type ReferralSource =
  | 'whatsapp'
  | 'instagram'
  | 'linkedin'
  | 'university-college'
  | 'friend-referral'
  | 'other';

export type DataEntryStepIndex = 1 | 2 | 3 | 4 | 5;

export interface PersonalInformationValues {
  fullName: string;
  email: string;
  phone: string;
  location: string;
}

export interface EducationValues {
  academicStatus: AcademicStatus | '';
  institution: string;
  fieldOfStudy: string;
  educationLevel: EducationLevel | '';
}

export interface OpportunitySelectionValues {
  primaryRoleSlug: ApprovedOpportunitySlug | '';
  alternativeRoleSlug: ApprovedOpportunitySlug | '';
  primaryRoleReason: string;
}

export interface RoleSpecificExperienceValues {
  selectedSkills: string[];
  customSkills: string[];
  selectedTools: string[];
  customTools: string[];
  noToolsExperience: boolean;
  roleQuestionAnswer: string;
}

export interface CommonExperienceValues {
  experienceLevel: ExperienceLevel | '';
  portfolioUrl: string;
}

export type ExperienceStepValues = CommonExperienceValues & RoleSpecificExperienceValues;

export interface MotivationValues {
  whyJoin: string;
  learnDevelop: string;
  contribute: string;
  weeklyAvailability: WeeklyAvailability | '';
  hybridAvailability: HybridAvailability | '';
  referralSource: ReferralSource | '';
}

export interface ApplicationFlowState {
  hasStarted: boolean;
  currentStep: DataEntryStepIndex;
  personal: PersonalInformationValues;
  education: EducationValues;
  opportunity: OpportunitySelectionValues;
  commonExperience: CommonExperienceValues;
  roleExperienceBySlug: Partial<Record<ApprovedOpportunitySlug, RoleSpecificExperienceValues>>;
  motivation: MotivationValues;
  appliedPreselectionSlug: ApprovedOpportunitySlug | null;
  userModifiedPrimaryRole: boolean;
}

export interface NormalizedApplicationPayload {
  personal: {
    fullName: string;
    email: string;
    phone: string;
    location: string;
  };
  education: {
    academicStatus: AcademicStatus;
    institution: string;
    fieldOfStudy: string;
    educationLevel: EducationLevel;
  };
  opportunity: {
    primaryRoleSlug: ApprovedOpportunitySlug;
    alternativeRoleSlug: ApprovedOpportunitySlug | null;
    primaryRoleReason: string;
  };
  experience: {
    skills: string[];
    experienceLevel: ExperienceLevel;
    tools: string[];
    noToolsExperience: boolean;
    portfolioUrl: string | null;
    roleQuestionId: ApprovedOpportunitySlug;
    roleQuestionPrompt: string;
    roleQuestionAnswer: string;
  };
  motivation: {
    whyJoin: string;
    learnDevelop: string;
    contribute: string;
    weeklyAvailability: WeeklyAvailability;
    hybridAvailability: HybridAvailability;
    referralSource: ReferralSource | null;
  };
}

