import { useApplicationSubmission } from './submission/useApplicationSubmission';
import { useCallback, useMemo, useState, type ReactNode } from 'react';
import {
  isApprovedOpportunitySlug,
  isOpportunityAcceptingApplications,
  mockOpportunities,
  type ApprovedOpportunitySlug,
} from '../../mocks/opportunities';
import type { Opportunity } from '../../types/recruitment';
import {
  ApplicationFlowContext,
  type ApplicationFlowContextValue,
  type PreselectionStatus,
} from './application.context';
import {
  EMPTY_ROLE_EXPERIENCE,
  hasSubstantialRoleExperience,
  validateCompleteApplicationDraft,
} from './application.schemas';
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

function createInitialState(): ApplicationFlowState {
  return {
    hasStarted: false,
    currentStep: 1,
    personal: {
      fullName: '',
      email: '',
      phone: '',
      location: '',
    },
    education: {
      academicStatus: '',
      institution: '',
      fieldOfStudy: '',
      educationLevel: '',
    },
    opportunity: {
      primaryRoleSlug: '',
      alternativeRoleSlug: '',
      primaryRoleReason: '',
    },
    commonExperience: {
      experienceLevel: '',
      portfolioUrl: '',
    },
    roleExperienceBySlug: {},
    motivation: {
      whyJoin: '',
      learnDevelop: '',
      contribute: '',
      weeklyAvailability: '',
      hybridAvailability: '',
      referralSource: '',
    },
    appliedPreselectionSlug: null,
    userModifiedPrimaryRole: false,
  };
}

export function ApplicationProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ApplicationFlowState>(createInitialState);
  const [activeStepDirty, setActiveStepDirty] = useState(false);

  const [editSnapshot, setEditSnapshot] = useState<ApplicationFlowState | null>(
    null,
  );
  const clearSensitiveDraft = useCallback(() => {
    setActiveStepDirty(false);
    setEditSnapshot(null);
    setState(createInitialState());
  }, []);
  const submission = useApplicationSubmission(state, clearSensitiveDraft);
  const beginReviewEdit = (step: DataEntryStepIndex) => {
    if (submission.frozen) return;
    setEditSnapshot(state);
    setState((prev) => ({ ...prev, hasStarted: true, currentStep: step }));
  };
  const cancelReviewEdit = () => {
    if (editSnapshot) setState(editSnapshot);
    setActiveStepDirty(false);
    setEditSnapshot(null);
  };
  const finishReviewEdit = (primaryRoleChanged = false) => {
    setActiveStepDirty(false);
    setEditSnapshot(null);
    submission.reviewChanged(
      primaryRoleChanged ||
        state.opportunity.primaryRoleSlug !==
          editSnapshot?.opportunity.primaryRoleSlug,
    );
  };

  const hasUnsavedChanges = useMemo(() => {
    if (activeStepDirty) return true;
    const p = state.personal;
    const e = state.education;
    const o = state.opportunity;
    const c = state.commonExperience;
    const m = state.motivation;

    const anyRoleExp = Object.values(state.roleExperienceBySlug).some((item) =>
      hasSubstantialRoleExperience(item),
    );

    return Boolean(
      p.fullName.trim() ||
      p.email.trim() ||
      p.phone.trim() ||
      p.location.trim() ||
      e.academicStatus ||
      e.institution.trim() ||
      e.fieldOfStudy.trim() ||
      e.educationLevel ||
      state.userModifiedPrimaryRole ||
      o.alternativeRoleSlug ||
      o.primaryRoleReason.trim() ||
      c.experienceLevel ||
      c.portfolioUrl.trim() ||
      anyRoleExp ||
      m.whyJoin.trim() ||
      m.learnDevelop.trim() ||
      m.contribute.trim() ||
      m.weeklyAvailability ||
      m.hybridAvailability ||
      m.referralSource,
    );
  }, [state, activeStepDirty]);

  const validationSummary = useMemo(
    () => validateCompleteApplicationDraft(state),
    [state],
  );

  const startApplication = useCallback(() => {
    setState((prev) => ({ ...prev, hasStarted: true }));
  }, []);

  const showIntroduction = useCallback(() => {
    setState((prev) => ({ ...prev, hasStarted: false }));
  }, []);

  const goToStep = useCallback((step: DataEntryStepIndex) => {
    setState((prev) => ({ ...prev, hasStarted: true, currentStep: step }));
  }, []);

  const updatePersonal = useCallback((values: PersonalInformationValues) => {
    setState((prev) => ({ ...prev, personal: values }));
  }, []);

  const updateEducation = useCallback((values: EducationValues) => {
    setState((prev) => ({ ...prev, education: values }));
  }, []);

  const updateOpportunity = useCallback(
    (values: OpportunitySelectionValues, userModifiedPrimary = false) => {
      setState((prev) => {
        const sanitizedAlternative =
          values.primaryRoleSlug &&
          values.alternativeRoleSlug === values.primaryRoleSlug
            ? ''
            : values.alternativeRoleSlug;

        return {
          ...prev,
          opportunity: {
            ...values,
            alternativeRoleSlug: sanitizedAlternative,
          },
          userModifiedPrimaryRole:
            prev.userModifiedPrimaryRole ||
            (userModifiedPrimary &&
              values.primaryRoleSlug !== prev.opportunity.primaryRoleSlug),
        };
      });
    },
    [],
  );

  const updateExperience = useCallback(
    (
      slug: ApprovedOpportunitySlug,
      common: CommonExperienceValues,
      roleSpecific: RoleSpecificExperienceValues,
    ) => {
      setState((prev) => ({
        ...prev,
        commonExperience: common,
        roleExperienceBySlug: {
          ...prev.roleExperienceBySlug,
          [slug]: roleSpecific,
        },
      }));
    },
    [],
  );

  const updateMotivation = useCallback((values: MotivationValues) => {
    setState((prev) => ({ ...prev, motivation: values }));
  }, []);

  const syncRolePreselection = useCallback(
    (
      rawSlug: string | null | undefined,
      opportunities: readonly Opportunity[] = mockOpportunities,
    ) => {
      if (!rawSlug || !isApprovedOpportunitySlug(rawSlug)) return;
      const matched = opportunities.find((item) => item.slug === rawSlug);
      if (!matched || !isOpportunityAcceptingApplications(matched)) return;

      setState((prev) => {
        if (
          prev.userModifiedPrimaryRole &&
          prev.opportunity.primaryRoleSlug !== ''
        ) {
          return prev;
        }
        if (prev.opportunity.primaryRoleSlug === matched.slug) {
          return prev;
        }
        const sanitizedAlternative =
          prev.opportunity.alternativeRoleSlug === matched.slug
            ? ''
            : prev.opportunity.alternativeRoleSlug;

        return {
          ...prev,
          appliedPreselectionSlug: matched.slug as ApprovedOpportunitySlug,
          opportunity: {
            ...prev.opportunity,
            primaryRoleSlug: matched.slug as ApprovedOpportunitySlug,
            alternativeRoleSlug: sanitizedAlternative,
          },
        };
      });
    },
    [],
  );

  const resolvePreselectionStatus = useCallback(
    (
      rawSlug: string | null | undefined,
      opportunities: readonly Opportunity[] = mockOpportunities,
    ): PreselectionStatus => {
      if (!rawSlug) return { kind: 'none' };

      const matched = isApprovedOpportunitySlug(rawSlug)
        ? opportunities.find((item) => item.slug === rawSlug)
        : undefined;

      if (!matched || matched.availabilityStatus === 'unavailable') {
        return { kind: 'invalid', rawSlug };
      }

      if (matched.availabilityStatus === 'closed') {
        return { kind: 'closed', role: matched };
      }

      if (
        state.userModifiedPrimaryRole &&
        state.opportunity.primaryRoleSlug !== '' &&
        state.opportunity.primaryRoleSlug !== matched.slug
      ) {
        const existing = opportunities.find(
          (item) => item.slug === state.opportunity.primaryRoleSlug,
        );
        if (existing) {
          return {
            kind: 'preserved-existing',
            existingRole: existing,
            requestedRole: matched,
          };
        }
      }

      return { kind: 'applied', role: matched };
    },
    [state.opportunity.primaryRoleSlug, state.userModifiedPrimaryRole],
  );

  const getRoleExperience = useCallback(
    (slug: ApprovedOpportunitySlug | ''): RoleSpecificExperienceValues => {
      if (!slug) return EMPTY_ROLE_EXPERIENCE;
      return state.roleExperienceBySlug[slug] ?? EMPTY_ROLE_EXPERIENCE;
    },
    [state.roleExperienceBySlug],
  );

  const resetApplication = () => {
    if (submission.frozen) return;
    clearSensitiveDraft();
    submission.reset();
  };

  const value: ApplicationFlowContextValue = {
    state,
    hasUnsavedChanges,
    validationSummary,
    startApplication,
    showIntroduction,
    goToStep,
    updatePersonal,
    updateEducation,
    updateOpportunity,
    updateExperience,
    updateMotivation,
    syncRolePreselection,
    resolvePreselectionStatus,
    getRoleExperience,
    setActiveStepDirty,
    resetApplication,
    isReviewEditing: editSnapshot !== null,
    beginReviewEdit,
    cancelReviewEdit,
    finishReviewEdit,
    submission,
  };

  return (
    <ApplicationFlowContext.Provider value={value}>
      {children}
    </ApplicationFlowContext.Provider>
  );
}
