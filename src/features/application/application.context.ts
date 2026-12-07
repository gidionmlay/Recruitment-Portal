import type { useApplicationSubmission } from './submission/useApplicationSubmission';
import { createContext, useContext, useEffect } from 'react';
import type { ApprovedOpportunitySlug } from '../../mocks/opportunities';
import type { Opportunity } from '../../types/recruitment';
import type { DraftValidationSummary } from './application.schemas';
import type {
  ApplicationFlowState,
  CommonExperienceValues,
  DataEntryStepIndex,
  EducationValues,
  MotivationValues,
  OpportunitySelectionValues,
  PersonalInformationValues,
  RoleSpecificExperienceValues,
} from './application.types';

export type PreselectionStatus =
  | { kind: 'none' }
  | { kind: 'applied'; role: Opportunity }
  | {
      kind: 'preserved-existing';
      existingRole: Opportunity;
      requestedRole: Opportunity;
    }
  | { kind: 'closed'; role: Opportunity }
  | { kind: 'invalid'; rawSlug: string };

export interface ApplicationFlowContextValue {
  isReviewEditing: boolean;
  beginReviewEdit: (step: DataEntryStepIndex) => void;
  cancelReviewEdit: () => void;
  finishReviewEdit: (primaryRoleChanged?: boolean) => void;
  submission: ReturnType<typeof useApplicationSubmission>;
  state: ApplicationFlowState;
  hasUnsavedChanges: boolean;
  validationSummary: DraftValidationSummary;
  startApplication: () => void;
  showIntroduction: () => void;
  goToStep: (step: DataEntryStepIndex) => void;
  updatePersonal: (values: PersonalInformationValues) => void;
  updateEducation: (values: EducationValues) => void;
  updateOpportunity: (
    values: OpportunitySelectionValues,
    userModifiedPrimary?: boolean,
  ) => void;
  updateExperience: (
    slug: ApprovedOpportunitySlug,
    common: CommonExperienceValues,
    roleSpecific: RoleSpecificExperienceValues,
  ) => void;
  updateMotivation: (values: MotivationValues) => void;
  syncRolePreselection: (
    rawSlug: string | null | undefined,
    opportunities?: readonly Opportunity[],
  ) => void;
  resolvePreselectionStatus: (
    rawSlug: string | null | undefined,
    opportunities?: readonly Opportunity[],
  ) => PreselectionStatus;
  getRoleExperience: (
    slug: ApprovedOpportunitySlug | '',
  ) => RoleSpecificExperienceValues;
  setActiveStepDirty: (dirty: boolean) => void;
  resetApplication: () => void;
}

export const ApplicationFlowContext =
  createContext<ApplicationFlowContextValue | null>(null);

export function useApplicationFlow(): ApplicationFlowContextValue {
  const context = useContext(ApplicationFlowContext);
  if (!context) {
    throw new Error(
      'useApplicationFlow must be used within ApplicationProvider.',
    );
  }
  return context;
}

export function useSyncStepDirty(isDirty: boolean): void {
  const { setActiveStepDirty } = useApplicationFlow();
  useEffect(() => {
    setActiveStepDirty(isDirty);
    return () => setActiveStepDirty(false);
  }, [isDirty, setActiveStepDirty]);
}
