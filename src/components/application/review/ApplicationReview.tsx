import type { ReactNode } from 'react';
import {
  ACADEMIC_STATUS_OPTIONS,
  EDUCATION_LEVEL_OPTIONS,
  EXPERIENCE_LEVEL_OPTIONS,
  HYBRID_AVAILABILITY_OPTIONS,
  REFERRAL_SOURCE_OPTIONS,
  WEEKLY_AVAILABILITY_OPTIONS,
} from '../../../features/application/application.config';
import type {
  DataEntryStepIndex,
  NormalizedApplicationPayload,
} from '../../../features/application/application.types';
import { mockOpportunities } from '../../../mocks/opportunities';

export function ReviewField({
  label,
  children,
}: {
  label: string;
  children?: ReactNode;
}) {
  return (
    <div className="ap-review-row">
      <dt>{label}</dt>
      <dd>{children || 'Not provided'}</dd>
    </div>
  );
}
export function ReviewSection({
  number,
  title,
  onEdit,
  disabled,
  children,
}: {
  number: DataEntryStepIndex;
  title: string;
  onEdit: (step: DataEntryStepIndex) => void;
  disabled: boolean;
  children: ReactNode;
}) {
  return (
    <section className="ap-review-section" aria-labelledby={`review-${number}`}>
      <div className="ap-review-section__header">
        <h2 id={`review-${number}`} className="ap-review-section__title">
          <span className="review-index">0{number}</span>
          {title}
        </h2>
        <button
          type="button"
          className="ap-review-edit-btn"
          aria-label={`Edit ${title.toLowerCase()}`}
          disabled={disabled}
          onClick={() => onEdit(number)}
        >
          Edit<span aria-hidden="true"> ↗</span>
        </button>
      </div>
      <dl className="ap-review-dl">{children}</dl>
    </section>
  );
}
export function ApplicationReview({
  payload: p,
  onEdit,
  disabled,
}: {
  payload: NormalizedApplicationPayload;
  onEdit: (step: DataEntryStepIndex) => void;
  disabled: boolean;
}) {
  const roleName = (slug: string | null) =>
    mockOpportunities.find((role) => role.slug === slug)?.title;
  return (
    <div className="review-sections">
      <ReviewSection
        number={1}
        title="Personal information"
        onEdit={onEdit}
        disabled={disabled}
      >
        <ReviewField label="Full name">{p.personal.fullName}</ReviewField>
        <ReviewField label="Email">{p.personal.email}</ReviewField>
        <ReviewField label="Phone">{p.personal.phone}</ReviewField>
        <ReviewField label="Location">{p.personal.location}</ReviewField>
      </ReviewSection>
      <ReviewSection
        number={2}
        title="Educational background"
        onEdit={onEdit}
        disabled={disabled}
      >
        <ReviewField label="Academic status">
          {
            ACADEMIC_STATUS_OPTIONS.find(
              (o) => o.value === p.education.academicStatus,
            )?.title
          }
        </ReviewField>
        <ReviewField label="Institution">{p.education.institution}</ReviewField>
        <ReviewField label="Field of study">
          {p.education.fieldOfStudy}
        </ReviewField>
        <ReviewField label="Qualification">
          {
            EDUCATION_LEVEL_OPTIONS.find(
              (o) => o.value === p.education.educationLevel,
            )?.label
          }
        </ReviewField>
      </ReviewSection>
      <ReviewSection
        number={3}
        title="Opportunity selection"
        onEdit={onEdit}
        disabled={disabled}
      >
        <ReviewField label="Primary opportunity">
          {roleName(p.opportunity.primaryRoleSlug)}
        </ReviewField>
        <ReviewField label="Alternative opportunity">
          {roleName(p.opportunity.alternativeRoleSlug)}
        </ReviewField>
        <ReviewField label="Why this opportunity">
          {p.opportunity.primaryRoleReason}
        </ReviewField>
      </ReviewSection>
      <ReviewSection
        number={4}
        title="Skills and experience"
        onEdit={onEdit}
        disabled={disabled}
      >
        <ReviewField label="Relevant skills">
          {p.experience.skills.join(' · ')}
        </ReviewField>
        <ReviewField label="Experience level">
          {
            EXPERIENCE_LEVEL_OPTIONS.find(
              (o) => o.value === p.experience.experienceLevel,
            )?.title
          }
        </ReviewField>
        <ReviewField label="Tools">
          {p.experience.noToolsExperience
            ? 'No experience with these tools yet — eager to learn.'
            : p.experience.tools.join(' · ')}
        </ReviewField>
        <ReviewField label="Portfolio or work sample">
          {p.experience.portfolioUrl}
        </ReviewField>
        <ReviewField label={p.experience.roleQuestionPrompt}>
          {p.experience.roleQuestionAnswer}
        </ReviewField>
      </ReviewSection>
      <ReviewSection
        number={5}
        title="Motivation and availability"
        onEdit={onEdit}
        disabled={disabled}
      >
        <ReviewField label="Why Steward Companion">
          {p.motivation.whyJoin}
        </ReviewField>
        <ReviewField label="What you hope to learn">
          {p.motivation.learnDevelop}
        </ReviewField>
        <ReviewField label="How you hope to contribute">
          {p.motivation.contribute}
        </ReviewField>
        <ReviewField label="Weekly availability">
          {
            WEEKLY_AVAILABILITY_OPTIONS.find(
              (o) => o.value === p.motivation.weeklyAvailability,
            )?.title
          }
        </ReviewField>
        <ReviewField label="Hybrid activities in Arusha">
          {
            HYBRID_AVAILABILITY_OPTIONS.find(
              (o) => o.value === p.motivation.hybridAvailability,
            )?.title
          }
        </ReviewField>
        <ReviewField label="How you heard about us">
          {
            REFERRAL_SOURCE_OPTIONS.find(
              (o) => o.value === p.motivation.referralSource,
            )?.label
          }
        </ReviewField>
      </ReviewSection>
    </div>
  );
}
