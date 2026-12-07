import { zodResolver } from '@hookform/resolvers/zod';
import { useId } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { ApplicationActions } from '../../../components/application/ApplicationActions';
import { ConditionalQuestionGroup } from '../../../components/application/ConditionalQuestionGroup';
import { ExperienceSelectionCard } from '../../../components/application/ExperienceSelectionCard';
import { FieldError } from '../../../components/application/FieldError';
import {
  ACADEMIC_STATUS_OPTIONS,
  EDUCATION_LEVEL_OPTIONS,
} from '../application.config';
import { useSyncStepDirty } from '../application.context';
import { educationStepSchema } from '../application.schemas';
import type { EducationValues } from '../application.types';

interface EducationStepProps {
  defaultValues: EducationValues;
  onBack: (currentValues: EducationValues) => void;
  onComplete: (values: EducationValues) => void;
}

export function EducationStep({ defaultValues, onBack, onComplete }: EducationStepProps) {
  const baseId = useId();
  const form = useForm<EducationValues>({
    resolver: zodResolver(educationStepSchema),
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

  const selectedStatus = useWatch({ control, name: 'academicStatus' });
  const isGraduate = selectedStatus === 'recent-graduate';

  const institutionLabel = isGraduate
    ? 'Most recent institution or university'
    : 'Current institution or university';
  const institutionHint = isGraduate
    ? 'Where you completed your recent studies.'
    : 'Where you are currently enrolled.';

  const courseLabel = isGraduate
    ? 'Completed course or field of study'
    : 'Current course or field of study';

  const levelLabel = isGraduate
    ? 'Qualification completed'
    : 'Education level currently pursued';

  const instId = `${baseId}-institution`;
  const courseId = `${baseId}-course`;
  const levelId = `${baseId}-level`;
  const statusErrorId = `${baseId}-status-error`;

  return (
    <form
      noValidate
      className="ap-form"
      onSubmit={handleSubmit(values => onComplete(values))}
    >
      <fieldset
        className="ap-fieldset"
        aria-describedby={errors.academicStatus ? statusErrorId : undefined}
      >
        <legend className="ap-label">Current academic or professional status</legend>
        <p className="ap-hint">
          The initial program is tailored for students and recent graduates.
        </p>

        <div className="ap-card-grid-2">
          {ACADEMIC_STATUS_OPTIONS.map(option => (
            <ExperienceSelectionCard
              key={option.value}
              title={option.title}
              description={option.description}
              value={option.value}
              selected={selectedStatus === option.value}
              {...register('academicStatus')}
            />
          ))}
        </div>

        <FieldError id={statusErrorId} message={errors.academicStatus?.message} />
      </fieldset>

      <ConditionalQuestionGroup groupKey={selectedStatus || 'unselected'}>
        <div className="ap-field">
          <label htmlFor={instId} className="ap-label">
            <span>{institutionLabel}</span>
          </label>
          <p id={`${instId}-hint`} className="ap-hint">
            {institutionHint}
          </p>
          <input
            id={instId}
            type="text"
            placeholder="e.g. Institute of Accountancy Arusha"
            aria-invalid={errors.institution ? true : undefined}
            aria-describedby={
              errors.institution ? `${instId}-hint ${instId}-error` : `${instId}-hint`
            }
            className="ap-input"
            {...register('institution')}
          />
          <FieldError id={`${instId}-error`} message={errors.institution?.message} />
        </div>

        <div className="ap-field">
          <label htmlFor={courseId} className="ap-label">
            <span>{courseLabel}</span>
          </label>
          <input
            id={courseId}
            type="text"
            placeholder="e.g. Business Administration, Graphic Design, Economics"
            aria-invalid={errors.fieldOfStudy ? true : undefined}
            aria-describedby={errors.fieldOfStudy ? `${courseId}-error` : undefined}
            className="ap-input"
            {...register('fieldOfStudy')}
          />
          <FieldError id={`${courseId}-error`} message={errors.fieldOfStudy?.message} />
        </div>

        <div className="ap-field">
          <label htmlFor={levelId} className="ap-label">
            <span>{levelLabel}</span>
          </label>
          <select
            id={levelId}
            aria-invalid={errors.educationLevel ? true : undefined}
            aria-describedby={errors.educationLevel ? `${levelId}-error` : undefined}
            className="ap-select"
            {...register('educationLevel')}
          >
            <option value="">Select qualification level</option>
            {EDUCATION_LEVEL_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <FieldError id={`${levelId}-error`} message={errors.educationLevel?.message} />
        </div>
      </ConditionalQuestionGroup>

      <ApplicationActions onBack={() => onBack(getValues())} nextLabel="Continue" />
    </form>
  );
}
