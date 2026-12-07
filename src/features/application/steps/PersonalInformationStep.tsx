import { zodResolver } from '@hookform/resolvers/zod';
import { useId } from 'react';
import { useForm } from 'react-hook-form';
import { ApplicationActions } from '../../../components/application/ApplicationActions';
import { FieldError } from '../../../components/application/FieldError';
import { useSyncStepDirty } from '../application.context';
import { personalStepSchema } from '../application.schemas';
import type { PersonalInformationValues } from '../application.types';
import { normalizePhoneNumber } from '../phone.utils';

interface PersonalInformationStepProps {
  defaultValues: PersonalInformationValues;
  onBackToIntro: (currentValues: PersonalInformationValues) => void;
  onComplete: (values: PersonalInformationValues) => void;
}

export function PersonalInformationStep({
  defaultValues,
  onBackToIntro,
  onComplete,
}: PersonalInformationStepProps) {
  const baseId = useId();
  const form = useForm<PersonalInformationValues>({
    resolver: zodResolver(personalStepSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues,
  });

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    formState: { errors, isDirty },
  } = form;

  useSyncStepDirty(isDirty);

  const nameId = `${baseId}-name`;
  const emailId = `${baseId}-email`;
  const phoneId = `${baseId}-phone`;
  const locationId = `${baseId}-location`;

  return (
    <form
      noValidate
      className="ap-form"
      onSubmit={handleSubmit(values => {
        onComplete({
          ...values,
          phone: normalizePhoneNumber(values.phone),
        });
      })}
    >
      <div className="ap-field">
        <label htmlFor={nameId} className="ap-label">
          <span>Full name</span>
        </label>
        <p id={`${nameId}-hint`} className="ap-hint">
          Your legal or preferred full name as you would like us to address you.
        </p>
        <input
          id={nameId}
          type="text"
          autoComplete="name"
          placeholder="e.g. Neema Mwakasege"
          aria-invalid={errors.fullName ? true : undefined}
          aria-describedby={
            errors.fullName ? `${nameId}-hint ${nameId}-error` : `${nameId}-hint`
          }
          className="ap-input"
          {...register('fullName')}
        />
        <FieldError id={`${nameId}-error`} message={errors.fullName?.message} />
      </div>

      <div className="ap-field">
        <label htmlFor={emailId} className="ap-label">
          <span>Email address</span>
        </label>
        <p id={`${emailId}-hint`} className="ap-hint">
          We will use this address for interview and assessment updates once live recruitment opens.
        </p>
        <input
          id={emailId}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="e.g. neema@example.com"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={
            errors.email ? `${emailId}-hint ${emailId}-error` : `${emailId}-hint`
          }
          className="ap-input"
          {...register('email')}
        />
        <FieldError id={`${emailId}-error`} message={errors.email?.message} />
      </div>

      <div className="ap-field">
        <label htmlFor={phoneId} className="ap-label">
          <span>Phone number</span>
        </label>
        <p id={`${phoneId}-hint`} className="ap-hint">
          Supports all Tanzanian networks (for example, 0712 345 678 or +255 712 345 678).
        </p>
        <input
          id={phoneId}
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="e.g. 0712 345 678"
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={
            errors.phone ? `${phoneId}-hint ${phoneId}-error` : `${phoneId}-hint`
          }
          className="ap-input"
          {...register('phone', {
            onBlur: event => {
              const raw = event.target.value;
              if (raw.trim()) {
                setValue('phone', normalizePhoneNumber(raw), { shouldValidate: false });
              }
            },
          })}
        />
        <FieldError id={`${phoneId}-error`} message={errors.phone?.message} />
      </div>

      <div className="ap-field">
        <label htmlFor={locationId} className="ap-label">
          <span>Current residential location</span>
        </label>
        <p id={`${locationId}-hint`} className="ap-hint">
          Neighbourhood and city — the initial hybrid cohort is based in Arusha, Tanzania.
        </p>
        <input
          id={locationId}
          type="text"
          autoComplete="address-level2"
          placeholder="e.g. Njiro, Arusha"
          aria-invalid={errors.location ? true : undefined}
          aria-describedby={
            errors.location ? `${locationId}-hint ${locationId}-error` : `${locationId}-hint`
          }
          className="ap-input"
          {...register('location')}
        />
        <FieldError id={`${locationId}-error`} message={errors.location?.message} />
      </div>

      <ApplicationActions
        backLabel="Introduction"
        onBack={() => onBackToIntro(getValues())}
        nextLabel="Continue"
      />
    </form>
  );
}

