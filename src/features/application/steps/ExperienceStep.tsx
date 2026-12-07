import { zodResolver } from '@hookform/resolvers/zod';
import { useId } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { ApplicationActions } from '../../../components/application/ApplicationActions';
import { ConditionalQuestionGroup } from '../../../components/application/ConditionalQuestionGroup';
import { ExperienceSelectionCard } from '../../../components/application/ExperienceSelectionCard';
import { FieldError } from '../../../components/application/FieldError';
import { MultiSelectField } from '../../../components/application/MultiSelectField';
import {
  mockOpportunities,
  type ApprovedOpportunitySlug,
} from '../../../mocks/opportunities';
import { EXPERIENCE_LEVEL_OPTIONS } from '../application.config';
import { useSyncStepDirty } from '../application.context';
import { experienceStepSchema } from '../application.schemas';
import type {
  CommonExperienceValues,
  ExperienceStepValues,
  RoleSpecificExperienceValues,
} from '../application.types';
import { roleQuestionsConfig } from '../roleQuestions.config';

interface ExperienceStepProps {
  primaryRoleSlug: ApprovedOpportunitySlug;
  defaultCommonValues: CommonExperienceValues;
  defaultRoleValues: RoleSpecificExperienceValues;
  onBack: (
    common: CommonExperienceValues,
    roleSpecific: RoleSpecificExperienceValues,
  ) => void;
  onComplete: (
    common: CommonExperienceValues,
    roleSpecific: RoleSpecificExperienceValues,
  ) => void;
}

export function ExperienceStep({
  primaryRoleSlug,
  defaultCommonValues,
  defaultRoleValues,
  onBack,
  onComplete,
}: ExperienceStepProps) {
  const baseId = useId();
  const roleConfig = roleQuestionsConfig[primaryRoleSlug];
  const roleMeta = mockOpportunities.find((r) => r.slug === primaryRoleSlug);

  const form = useForm<ExperienceStepValues>({
    resolver: zodResolver(experienceStepSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues: {
      ...defaultCommonValues,
      ...defaultRoleValues,
      selectedSkills: defaultRoleValues.selectedSkills.filter((skill) =>
        roleConfig.suggestedSkills.includes(skill),
      ),
      selectedTools: defaultRoleValues.selectedTools.filter((tool) =>
        roleConfig.suggestedTools.includes(tool),
      ),
    },
  });

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    control,
    formState: { errors, isSubmitted, isDirty },
  } = form;

  useSyncStepDirty(isDirty);

  const selectedSkills = useWatch({ control, name: 'selectedSkills' });
  const customSkills = useWatch({ control, name: 'customSkills' });
  const experienceLevel = useWatch({ control, name: 'experienceLevel' });
  const selectedTools = useWatch({ control, name: 'selectedTools' });
  const customTools = useWatch({ control, name: 'customTools' });
  const noToolsExperience = useWatch({ control, name: 'noToolsExperience' });

  const splitValues = (
    vals: ExperienceStepValues,
  ): [CommonExperienceValues, RoleSpecificExperienceValues] => [
    {
      experienceLevel: vals.experienceLevel,
      portfolioUrl: vals.portfolioUrl,
    },
    {
      selectedSkills: vals.selectedSkills,
      customSkills: vals.customSkills,
      selectedTools: vals.selectedTools,
      customTools: vals.customTools,
      noToolsExperience: vals.noToolsExperience,
      roleQuestionAnswer: vals.roleQuestionAnswer,
    },
  ];

  const toggleSkill = (skill: string) => {
    const next = selectedSkills.includes(skill)
      ? selectedSkills.filter((item) => item !== skill)
      : [...selectedSkills, skill];
    setValue('selectedSkills', next, { shouldValidate: isSubmitted });
  };

  const addCustomSkill = (skill: string) => {
    setValue('customSkills', [...customSkills, skill], {
      shouldValidate: isSubmitted,
    });
  };

  const removeCustomSkill = (skill: string) => {
    setValue(
      'customSkills',
      customSkills.filter((item) => item !== skill),
      { shouldValidate: isSubmitted },
    );
  };

  const toggleTool = (tool: string) => {
    const next = selectedTools.includes(tool)
      ? selectedTools.filter((item) => item !== tool)
      : [...selectedTools, tool];
    if (next.length > 0 && noToolsExperience) {
      setValue('noToolsExperience', false, { shouldValidate: false });
    }
    setValue('selectedTools', next, { shouldValidate: isSubmitted });
  };

  const addCustomTool = (tool: string) => {
    if (noToolsExperience) {
      setValue('noToolsExperience', false, { shouldValidate: false });
    }
    setValue('customTools', [...customTools, tool], {
      shouldValidate: isSubmitted,
    });
  };

  const removeCustomTool = (tool: string) => {
    setValue(
      'customTools',
      customTools.filter((item) => item !== tool),
      { shouldValidate: isSubmitted },
    );
  };

  const handleNoToolsChange = (checked: boolean) => {
    if (checked) {
      setValue('selectedTools', [], { shouldValidate: false });
      setValue('customTools', [], { shouldValidate: false });
    }
    setValue('noToolsExperience', checked, { shouldValidate: isSubmitted });
  };

  const expErrorId = `${baseId}-exp-error`;
  const portfolioId = `${baseId}-portfolio`;
  const roleQuestionId = `${baseId}-role-question`;

  return (
    <form
      noValidate
      className="ap-form"
      onSubmit={handleSubmit(
        (values) => {
          const [common, roleSpecific] = splitValues(values);
          onComplete(common, roleSpecific);
        },
        (fieldErrors) => {
          // Ensure keyboard focus reaches custom checkbox fieldsets if first error is skills/tools
          if (fieldErrors.selectedSkills) {
            document
              .querySelector<HTMLInputElement>(
                '.ap-chip input[type="checkbox"]',
              )
              ?.focus();
          }
        },
      )}
    >
      <ConditionalQuestionGroup groupKey={primaryRoleSlug}>
        <MultiSelectField
          legend={`Relevant skills for ${roleMeta?.title ?? 'your selected role'}`}
          hint="Select any areas you have practiced or explored, or add your own."
          options={roleConfig.suggestedSkills}
          selectedOptions={selectedSkills}
          customItems={customSkills}
          onToggleOption={toggleSkill}
          onAddCustom={addCustomSkill}
          onRemoveCustom={removeCustomSkill}
          customPlaceholder="Add another relevant skill"
          customAddLabel="Add skill"
          error={errors.selectedSkills?.message}
        />

        <fieldset
          className="ap-fieldset"
          aria-describedby={errors.experienceLevel ? expErrorId : undefined}
        >
          <legend className="ap-label">Experience level</legend>
          <p className="ap-hint">
            Previous professional fintech experience is not mandatory — choose
            the stage that feels most accurate today.
          </p>

          <div className="ap-card-stack">
            {EXPERIENCE_LEVEL_OPTIONS.map((option) => (
              <ExperienceSelectionCard
                key={option.value}
                title={option.title}
                description={option.description}
                value={option.value}
                selected={experienceLevel === option.value}
                {...register('experienceLevel')}
              />
            ))}
          </div>

          <FieldError
            id={expErrorId}
            message={errors.experienceLevel?.message}
          />
        </fieldset>

        <MultiSelectField
          legend="Tools or software familiarity"
          hint="Select tools you have tried, add another tool, or let us know if you are starting fresh."
          options={roleConfig.suggestedTools}
          selectedOptions={selectedTools}
          customItems={customTools}
          onToggleOption={toggleTool}
          onAddCustom={addCustomTool}
          onRemoveCustom={removeCustomTool}
          customPlaceholder="Add another tool or software"
          customAddLabel="Add tool"
          disabled={noToolsExperience}
          noExperienceOption={{
            label:
              "I don't have experience with these tools yet — I'm eager to learn.",
            checked: noToolsExperience,
            onChange: handleNoToolsChange,
          }}
          error={errors.selectedTools?.message}
        />

        <div className="ap-field">
          <label htmlFor={portfolioId} className="ap-label">
            <span>Portfolio or work sample URL</span>
            <span className="ap-optional-tag">Optional</span>
          </label>
          <p id={`${portfolioId}-hint`} className="ap-hint">
            {roleMeta?.portfolioPreference.note ??
              'Optional link to work samples, student projects, writing, or profiles (http:// or https://).'}
          </p>
          <input
            id={portfolioId}
            type="url"
            inputMode="url"
            autoComplete="url"
            placeholder="https://example.com/my-work"
            aria-invalid={errors.portfolioUrl ? true : undefined}
            aria-describedby={
              errors.portfolioUrl
                ? `${portfolioId}-hint ${portfolioId}-error`
                : `${portfolioId}-hint`
            }
            className="ap-input"
            {...register('portfolioUrl')}
          />
          <FieldError
            id={`${portfolioId}-error`}
            message={errors.portfolioUrl?.message}
          />
        </div>

        <div className="ap-field">
          <label htmlFor={roleQuestionId} className="ap-label">
            <span>{roleConfig.questionPrompt}</span>
          </label>
          <p id={`${roleQuestionId}-hint`} className="ap-hint">
            {roleConfig.questionHint}
          </p>
          <textarea
            id={roleQuestionId}
            rows={5}
            placeholder="Write a clear, honest response in your own words…"
            aria-invalid={errors.roleQuestionAnswer ? true : undefined}
            aria-describedby={
              errors.roleQuestionAnswer
                ? `${roleQuestionId}-hint ${roleQuestionId}-error`
                : `${roleQuestionId}-hint`
            }
            className="ap-textarea"
            {...register('roleQuestionAnswer')}
          />
          <FieldError
            id={`${roleQuestionId}-error`}
            message={errors.roleQuestionAnswer?.message}
          />
        </div>
      </ConditionalQuestionGroup>

      <ApplicationActions
        onBack={() => {
          const [common, roleSpecific] = splitValues(getValues());
          onBack(common, roleSpecific);
        }}
        nextLabel="Continue"
      />
    </form>
  );
}
