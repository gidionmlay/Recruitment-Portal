import { zodResolver } from '@hookform/resolvers/zod';
import { useId, useMemo, useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { ApplicationActions } from '../../../components/application/ApplicationActions';
import { FieldError } from '../../../components/application/FieldError';
import { RoleSelectionCard } from '../../../components/application/RoleSelectionCard';
import { Alert } from '../../../components/ui/Feedback';
import {
  isOpportunityAcceptingApplications,
  mockOpportunities,
  type ApprovedOpportunitySlug,
} from '../../../mocks/opportunities';
import type { Opportunity } from '../../../types/recruitment';
import {
  hasSubstantialRoleExperience,
  opportunityStepSchema,
} from '../application.schemas';
import { useSyncStepDirty } from '../application.context';
import type {
  OpportunitySelectionValues,
  RoleSpecificExperienceValues,
} from '../application.types';

interface OpportunitySelectionStepProps {
  defaultValues: OpportunitySelectionValues;
  roleExperienceBySlug: Partial<Record<ApprovedOpportunitySlug, RoleSpecificExperienceValues>>;
  opportunities?: readonly Opportunity[];
  onBack: (currentValues: OpportunitySelectionValues, userModifiedPrimary: boolean) => void;
  onComplete: (values: OpportunitySelectionValues, userModifiedPrimary: boolean) => void;
}

export function OpportunitySelectionStep({
  defaultValues,
  roleExperienceBySlug,
  opportunities = mockOpportunities,
  onBack,
  onComplete,
}: OpportunitySelectionStepProps) {
  const baseId = useId();
  const [userTouchedPrimary, setUserTouchedPrimary] = useState(false);
  const [clearedAlternativeRoleTitle, setClearedAlternativeRoleTitle] = useState<string | null>(
    null,
  );
  const [switchedFromSavedRoleTitle, setSwitchedFromSavedRoleTitle] = useState<string | null>(
    null,
  );

  const openOpportunities = useMemo(
    () =>
      opportunities
        .filter(role => isOpportunityAcceptingApplications(role))
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [opportunities],
  );

  const form = useForm<OpportunitySelectionValues>({
    resolver: zodResolver(opportunityStepSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues,
  });

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    control,
    formState: { errors, isDirty },
  } = form;

  useSyncStepDirty(isDirty || userTouchedPrimary);

  const primarySlug = useWatch({ control, name: 'primaryRoleSlug' });
  const alternativeSlug = useWatch({ control, name: 'alternativeRoleSlug' });

  const alternativeOptions = useMemo(
    () => openOpportunities.filter(role => role.slug !== primarySlug),
    [openOpportunities, primarySlug],
  );

  const handlePrimaryChange = (nextSlug: ApprovedOpportunitySlug) => {
    const previousPrimary = getValues('primaryRoleSlug');
    const currentAlternative = getValues('alternativeRoleSlug');

    setUserTouchedPrimary(true);
    setValue('primaryRoleSlug', nextSlug, { shouldValidate: Boolean(errors.primaryRoleSlug) });

    if (currentAlternative && currentAlternative === nextSlug) {
      const matchedAlt = openOpportunities.find(r => r.slug === currentAlternative);
      setValue('alternativeRoleSlug', '', { shouldValidate: true });
      setClearedAlternativeRoleTitle(matchedAlt?.title ?? currentAlternative);
    } else {
      setClearedAlternativeRoleTitle(null);
    }

    if (
      previousPrimary &&
      previousPrimary !== nextSlug &&
      hasSubstantialRoleExperience(roleExperienceBySlug[previousPrimary])
    ) {
      const prevRole = openOpportunities.find(r => r.slug === previousPrimary);
      setSwitchedFromSavedRoleTitle(prevRole?.title ?? previousPrimary);
    } else if (
      previousPrimary !== nextSlug &&
      !Object.entries(roleExperienceBySlug).some(
        ([slug, exp]) => slug !== nextSlug && hasSubstantialRoleExperience(exp),
      )
    ) {
      setSwitchedFromSavedRoleTitle(null);
    }
  };

  const primaryErrorId = `${baseId}-primary-error`;
  const altId = `${baseId}-alternative`;
  const reasonId = `${baseId}-reason`;

  return (
    <form
      noValidate
      className="ap-form"
      onSubmit={handleSubmit(values => onComplete(values, userTouchedPrimary))}
    >
      <fieldset
        className="ap-fieldset"
        aria-describedby={errors.primaryRoleSlug ? primaryErrorId : undefined}
      >
        <legend className="ap-label">Primary volunteer opportunity</legend>
        <p className="ap-hint">
          Select the role where you most want to learn and contribute. Step 04 adapts to this
          choice.
        </p>

        <div className="ap-card-stack">
          {openOpportunities.map(role => {
            const slug = role.slug as ApprovedOpportunitySlug;
            return (
              <RoleSelectionCard
                key={role.slug}
                role={role}
                name="primaryRoleSlug"
                selected={primarySlug === slug}
                onChange={() => handlePrimaryChange(slug)}
              />
            );
          })}
        </div>

        <FieldError id={primaryErrorId} message={errors.primaryRoleSlug?.message} />
      </fieldset>

      {switchedFromSavedRoleTitle && (
        <Alert
          announce
          tone="info"
          title={`Step 04 updated for your new primary role`}
        >
          Your earlier Skills & Experience answers for{' '}
          <strong>{switchedFromSavedRoleTitle}</strong> remain safely kept in this tab’s memory if
          you switch back, and will not be mixed into your final application.
        </Alert>
      )}

      {clearedAlternativeRoleTitle && (
        <Alert
          announce
          tone="info"
          title="Alternative role updated"
        >
          We cleared <strong>{clearedAlternativeRoleTitle}</strong> from your alternative choice
          because you selected it as your primary role. You may pick a different alternative below.
        </Alert>
      )}

      <div className="ap-field">
        <label htmlFor={altId} className="ap-label">
          <span>Alternative volunteer opportunity</span>
          <span className="ap-optional-tag">Optional</span>
        </label>
        <p id={`${altId}-hint`} className="ap-hint">
          If your interests span two tracks, choose an optional second role you would also enjoy.
        </p>
        <select
          id={altId}
          value={alternativeSlug}
          aria-invalid={errors.alternativeRoleSlug ? true : undefined}
          aria-describedby={
            errors.alternativeRoleSlug ? `${altId}-hint ${altId}-error` : `${altId}-hint`
          }
          className="ap-select"
          {...register('alternativeRoleSlug')}
        >
          <option value="">No alternative opportunity</option>
          {alternativeOptions.map(role => (
            <option key={role.slug} value={role.slug}>
              {role.title}
            </option>
          ))}
        </select>
        <FieldError id={`${altId}-error`} message={errors.alternativeRoleSlug?.message} />
      </div>

      <div className="ap-field">
        <label htmlFor={reasonId} className="ap-label">
          <span>Why does this primary opportunity appeal to you?</span>
        </label>
        <p id={`${reasonId}-hint`} className="ap-hint">
          A few clear sentences about what draws you to this role and how it connects to your
          curiosity.
        </p>
        <textarea
          id={reasonId}
          rows={4}
          placeholder="Share what excites you about contributing in this area…"
          aria-invalid={errors.primaryRoleReason ? true : undefined}
          aria-describedby={
            errors.primaryRoleReason ? `${reasonId}-hint ${reasonId}-error` : `${reasonId}-hint`
          }
          className="ap-textarea"
          {...register('primaryRoleReason')}
        />
        <FieldError id={`${reasonId}-error`} message={errors.primaryRoleReason?.message} />
      </div>

      <ApplicationActions
        onBack={() => onBack(getValues(), userTouchedPrimary)}
        nextLabel="Continue"
      />
    </form>
  );
}
