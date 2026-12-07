import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { Navigate, useNavigate, useSearchParams } from 'react-router';
import { ApplicationIntroduction } from '../components/application/ApplicationIntroduction';
import { ApplicationProgress } from '../components/application/ApplicationProgress';
import { ApplicationStepHeading } from '../components/application/ApplicationStepHeading';
import { applicationCopy } from '../features/application/application.config';
import { useApplicationFlow } from '../features/application/application.context';
import { validateCompleteApplicationDraft } from '../features/application/application.schemas';
import type {
  ApplicationFlowState,
  DataEntryStepIndex,
} from '../features/application/application.types';
import { EducationStep } from '../features/application/steps/EducationStep';
import { ExperienceStep } from '../features/application/steps/ExperienceStep';
import { MotivationStep } from '../features/application/steps/MotivationStep';
import { OpportunitySelectionStep } from '../features/application/steps/OpportunitySelectionStep';
import { PersonalInformationStep } from '../features/application/steps/PersonalInformationStep';
import {
  mockOpportunities,
  type ApprovedOpportunitySlug,
} from '../mocks/opportunities';
import type { Opportunity } from '../types/recruitment';

interface ApplicationPageProps {
  opportunities?: readonly Opportunity[];
}

const STEP_COPY_KEYS = {
  1: 'personal',
  2: 'education',
  3: 'opportunity',
  4: 'experience',
  5: 'motivation',
} as const;

export function ApplicationPage({
  opportunities = mockOpportunities,
}: ApplicationPageProps) {
  const [searchParams] = useSearchParams();
  const roleParam = searchParams.get('role');
  const navigate = useNavigate();
  const prefersReducedMotion = useReducedMotion();
  const stepHeadingRef = useRef<HTMLHeadingElement>(null);
  const didInitialMountRef = useRef(false);

  const {
    state,
    isReviewEditing,
    finishReviewEdit,
    submission,
    hasUnsavedChanges,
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
  } = useApplicationFlow();

  useEffect(() => {
    document.title = 'Apply — Steward Companion';
    return () => {
      document.title = 'Steward Companion — Recruitment Portal';
    };
  }, []);

  // Validate and apply ?role={slug} preselection safely without overwriting explicit user choices
  useEffect(() => {
    syncRolePreselection(roleParam, opportunities);
  }, [roleParam, opportunities, syncRolePreselection]);

  // Focus step heading and reset scroll when advancing/returning across questionnaire steps
  useEffect(() => {
    if (!state.hasStarted) return;
    if (!didInitialMountRef.current) {
      didInitialMountRef.current = true;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    const frame = window.requestAnimationFrame(() => {
      stepHeadingRef.current?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [state.hasStarted, state.currentStep]);

  const preselection = resolvePreselectionStatus(roleParam, opportunities);

  const transitionToStep = (next: DataEntryStepIndex) => {
    didInitialMountRef.current = true;
    goToStep(next);
  };

  const finishOrAdvance = (
    nextState: ApplicationFlowState,
    next: DataEntryStepIndex,
  ) => {
    if (!isReviewEditing) {
      transitionToStep(next);
      return;
    }
    const validation = validateCompleteApplicationDraft(nextState);
    if (validation.firstInvalidStep) {
      transitionToStep(validation.firstInvalidStep);
      return;
    }
    finishReviewEdit(
      nextState.opportunity.primaryRoleSlug !==
        state.opportunity.primaryRoleSlug,
    );
    void navigate('/apply/review');
  };

  if (submission.state.status === 'accepted')
    return <Navigate to="/application/success" replace />;
  if (submission.frozen) return <Navigate to="/apply/review" replace />;

  if (!state.hasStarted) {
    return (
      <ApplicationIntroduction
        preselection={preselection}
        hasExistingProgress={hasUnsavedChanges}
        onBegin={() => {
          didInitialMountRef.current = true;
          startApplication();
        }}
      />
    );
  }

  const activeStep = state.currentStep;
  const activeCopy = applicationCopy.steps[STEP_COPY_KEYS[activeStep]];
  const activePrimarySlug: ApprovedOpportunitySlug =
    state.opportunity.primaryRoleSlug || 'marketing-community-engagement';

  return (
    <div>
      <ApplicationProgress currentStep={activeStep} />
      {isReviewEditing && (
        <p className="ap-edit-notice" role="status">
          Editing your review. Save changes to return. If your role changes,
          complete its skills and experience section first. Cancel edits
          restores your reviewed responses.
        </p>
      )}
      {submission.state.status === 'validation-error' && (
        <div role="alert" className="ap-edit-notice">
          {submission.state.issues
            .filter((issue) => issue.step === activeStep)
            .map((issue) => (
              <p key={issue.field}>{issue.message}</p>
            ))}
        </div>
      )}

      <AnimatePresence mode="wait" initial={false}>
        <motion.section
          key={activeStep}
          aria-live="polite"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.26,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <ApplicationStepHeading
            ref={stepHeadingRef}
            eyebrow={activeCopy.eyebrow}
            heading={activeCopy.heading}
            description={activeCopy.description}
          />

          {activeStep === 1 && (
            <PersonalInformationStep
              defaultValues={state.personal}
              onBackToIntro={(values) => {
                updatePersonal(values);
                showIntroduction();
              }}
              onComplete={(values) => {
                updatePersonal(values);
                finishOrAdvance({ ...state, personal: values }, 2);
              }}
            />
          )}

          {activeStep === 2 && (
            <EducationStep
              defaultValues={state.education}
              onBack={(values) => {
                updateEducation(values);
                transitionToStep(1);
              }}
              onComplete={(values) => {
                updateEducation(values);
                finishOrAdvance({ ...state, education: values }, 3);
              }}
            />
          )}

          {activeStep === 3 && (
            <OpportunitySelectionStep
              defaultValues={state.opportunity}
              roleExperienceBySlug={state.roleExperienceBySlug}
              opportunities={opportunities}
              onBack={(values, touchedPrimary) => {
                updateOpportunity(values, touchedPrimary);
                transitionToStep(2);
              }}
              onComplete={(values, touchedPrimary) => {
                updateOpportunity(values, touchedPrimary);
                finishOrAdvance({ ...state, opportunity: values }, 4);
              }}
            />
          )}

          {activeStep === 4 && (
            <ExperienceStep
              key={activePrimarySlug}
              primaryRoleSlug={activePrimarySlug}
              defaultCommonValues={state.commonExperience}
              defaultRoleValues={getRoleExperience(activePrimarySlug)}
              onBack={(common, roleSpecific) => {
                updateExperience(activePrimarySlug, common, roleSpecific);
                transitionToStep(3);
              }}
              onComplete={(common, roleSpecific) => {
                updateExperience(activePrimarySlug, common, roleSpecific);
                finishOrAdvance(
                  {
                    ...state,
                    commonExperience: common,
                    roleExperienceBySlug: {
                      ...state.roleExperienceBySlug,
                      [activePrimarySlug]: roleSpecific,
                    },
                  },
                  5,
                );
              }}
            />
          )}

          {activeStep === 5 && (
            <MotivationStep
              defaultValues={state.motivation}
              onBack={(values) => {
                updateMotivation(values);
                transitionToStep(4);
              }}
              onComplete={(values) => {
                updateMotivation(values);
                const summary = validateCompleteApplicationDraft({
                  ...state,
                  motivation: values,
                });
                if (!summary.isComplete && summary.firstInvalidStep) {
                  transitionToStep(summary.firstInvalidStep);
                  return;
                }
                if (isReviewEditing) finishReviewEdit();
                void navigate('/apply/review');
              }}
            />
          )}
        </motion.section>
      </AnimatePresence>
    </div>
  );
}
