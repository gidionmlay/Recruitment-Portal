import { zodResolver } from '@hookform/resolvers/zod';
import { useId } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { ApplicationActions } from '../../../components/application/ApplicationActions';
import { ExperienceSelectionCard } from '../../../components/application/ExperienceSelectionCard';
import { FieldError } from '../../../components/application/FieldError';
import {
  HYBRID_AVAILABILITY_OPTIONS,
  REFERRAL_SOURCE_OPTIONS,
  WEEKLY_AVAILABILITY_OPTIONS,
} from '../application.config';
import { motivationStepSchema } from '../application.schemas';
import { useSyncStepDirty } from '../application.context';
import type { MotivationValues } from '../application.types';

interface MotivationStepProps {
  defaultValues: MotivationValues;
  onBack: (currentValues: MotivationValues) => void;
  onComplete: (values: MotivationValues) => void;
}

export function MotivationStep({ defaultValues, onBack, onComplete }: MotivationStepProps) {
  const baseId = useId();
  const form = useForm<MotivationValues>({
    resolver: zodResolver(motivationStepSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues,
  });

  const {
    register,
    handleSubmit,
    getValues,
    control,
    formState: { errors, isDirty },
  } = form;

  useSyncStepDirty(isDirty);

  const weeklyAvailability = useWatch({ control, name: 'weeklyAvailability' });
  const hybridAvailability = useWatch({ control, name: 'hybridAvailability' });

  const whyId = `${baseId}-why`;
  const learnId = `${baseId}-learn`;
  const contributeId = `${baseId}-contribute`;
  const weeklyErrorId = `${baseId}-weekly-error`;
  const hybridErrorId = `${baseId}-hybrid-error`;
  const referralId = `${baseId}-referral`;

  return (
    <form
      noValidate
      className="ap-form"
      onSubmit={handleSubmit(values => onComplete(values))}
    >
      <div className="ap-field">
        <label htmlFor={whyId} className="ap-label">
          <span>Why do you want to join Steward Companion?</span>
        </label>
        <textarea
          id={whyId}
          rows={4}
          placeholder="Share what draws you to this Fintech Innovation and Learning Community…"
          aria-invalid={errors.whyJoin ? true : undefined}
          aria-describedby={errors.whyJoin ? `${whyId}-error` : undefined}
          className="ap-textarea"
          {...register('whyJoin')}
        />
        <FieldError id={`${whyId}-error`} message={errors.whyJoin?.message} />
      </div>

      <div className="ap-field">
        <label htmlFor={learnId} className="ap-label">
          <span>What would you like to learn or develop?</span>
        </label>
        <textarea
          id={learnId}
          rows={4}
          placeholder="Skills, perspectives, or capabilities you hope to grow over the three months…"
          aria-invalid={errors.learnDevelop ? true : undefined}
          aria-describedby={errors.learnDevelop ? `${learnId}-error` : undefined}
          className="ap-textarea"
          {...register('learnDevelop')}
        />
        <FieldError id={`${learnId}-error`} message={errors.learnDevelop?.message} />
      </div>

      <div className="ap-field">
        <label htmlFor={contributeId} className="ap-label">
          <span>How would you like to contribute?</span>
        </label>
        <textarea
          id={contributeId}
          rows={4}
          placeholder="How you hope to collaborate with fellow volunteers and community initiatives…"
          aria-invalid={errors.contribute ? true : undefined}
          aria-describedby={errors.contribute ? `${contributeId}-error` : undefined}
          className="ap-textarea"
          {...register('contribute')}
        />
        <FieldError id={`${contributeId}-error`} message={errors.contribute?.message} />
      </div>

      <fieldset
        className="ap-fieldset"
        aria-describedby={errors.weeklyAvailability ? weeklyErrorId : undefined}
      >
        <legend className="ap-label">Reasonable weekly availability</legend>
        <p className="ap-hint">
          Your exact weekly schedule and commitment will be flexible and mutually agreed together.
        </p>

        <div className="ap-card-stack">
          {WEEKLY_AVAILABILITY_OPTIONS.map(option => (
            <ExperienceSelectionCard
              key={option.value}
              title={option.title}
              description={option.description}
              value={option.value}
              selected={weeklyAvailability === option.value}
              {...register('weeklyAvailability')}
            />
          ))}
        </div>

        <FieldError id={weeklyErrorId} message={errors.weeklyAvailability?.message} />
      </fieldset>

      <fieldset
        className="ap-fieldset"
        aria-describedby={errors.hybridAvailability ? hybridErrorId : undefined}
      >
        <legend className="ap-label">
          Are you able to participate in hybrid activities in Arusha?
        </legend>
        <p className="ap-hint">
          Let us know honestly so we can understand your situation during our conversation.
        </p>

        <div className="ap-card-stack">
          {HYBRID_AVAILABILITY_OPTIONS.map(option => (
            <ExperienceSelectionCard
              key={option.value}
              title={option.title}
              description={option.description}
              value={option.value}
              selected={hybridAvailability === option.value}
              {...register('hybridAvailability')}
            />
          ))}
        </div>

        <FieldError id={hybridErrorId} message={errors.hybridAvailability?.message} />
      </fieldset>

      <div className="ap-field">
        <label htmlFor={referralId} className="ap-label">
          <span>How did you hear about us?</span>
          <span className="ap-optional-tag">Optional</span>
        </label>
        <select id={referralId} className="ap-select" {...register('referralSource')}>
          <option value="">Prefer not to say / select an option</option>
          {REFERRAL_SOURCE_OPTIONS.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <ApplicationActions
        onBack={() => onBack(getValues())}
        nextLabel="Review application"
        isFinalStep
      />
    </form>
  );
}
