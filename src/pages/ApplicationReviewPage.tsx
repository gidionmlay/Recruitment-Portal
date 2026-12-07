import { motionSeconds } from '../design/motion';
import { useEffect, useRef } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import { ApplicationProgress } from '../components/application/ApplicationProgress';
import { ApplicationStepHeading } from '../components/application/ApplicationStepHeading';
import { ApplicationReview } from '../components/application/review/ApplicationReview';
import { ApplicationDeclarations } from '../components/application/review/ApplicationDeclarations';
import { SubmissionFeedback } from '../components/application/review/SubmissionFeedback';
import { Alert } from '../components/ui/Feedback';
import { Button } from '../components/ui/Button';
import { Reveal } from '../components/shared/Reveal';
import { useApplicationFlow } from '../features/application/application.context';
import type { DataEntryStepIndex } from '../features/application/application.types';
import type { MockScenario } from '../features/application/submission/submission.types';

export function ApplicationReviewPage() {
  const {
    hasUnsavedChanges,
    validationSummary,
    goToStep,
    beginReviewEdit,
    submission: s,
  } = useApplicationFlow();
  const navigate = useNavigate();
  const heading = useRef<HTMLHeadingElement>(null);
  const feedback = useRef<HTMLDivElement>(null);
  useEffect(() => {
    document.title = 'Review your application — Steward Companion';
    window.scrollTo({ top: 0, behavior: 'auto' });
    heading.current?.focus({ preventScroll: true });
  }, []);
  useEffect(() => {
    if (
      [
        'validation-error',
        'rejected',
        'uncertain',
        'recruitment-closed',
      ].includes(s.state.status)
    )
      feedback.current?.focus();
  }, [s.state]);
  if (s.state.status === 'accepted')
    return <Navigate to="/application/success" replace />;
  const edit = (step: DataEntryStepIndex) => {
    beginReviewEdit(step);
    void navigate('/apply');
  };
  if (!validationSummary.payload)
    return (
      <section>
        <p className="ap-eyebrow">Let’s finish your draft</p>
        <h1 ref={heading} tabIndex={-1} className="ap-heading">
          Complete your application steps before reviewing.
        </h1>
        <p className="ap-description">
          {hasUnsavedChanges
            ? `Step 0${validationSummary.firstInvalidStep ?? 1} needs your attention. Your other responses are still here.`
            : 'No completed in-memory application draft was found. Refreshing this tab clears your responses.'}
        </p>
        <div className="my-6">
          <Alert
            tone="warning"
            title="Draft incomplete — nothing has been submitted"
          >
            Complete the required responses and choose an available opportunity
            before reviewing.
          </Alert>
        </div>
        <Button
          onClick={() => {
            if (hasUnsavedChanges)
              goToStep(validationSummary.firstInvalidStep ?? 1);
            void navigate('/apply');
          }}
        >
          {hasUnsavedChanges
            ? `Continue at Step 0${validationSummary.firstInvalidStep ?? 1}`
            : 'Begin application'}
        </Button>
      </section>
    );
  const missing = Object.values(s.declarations).filter(
    (value) => !value,
  ).length;
  return (
    <Reveal immediate duration={motionSeconds('moderate')}>
      <ApplicationProgress currentStep={6} />
      <ApplicationStepHeading
        ref={heading}
        eyebrow="STEP 06 / 06 · Review & consent"
        heading="One final look."
        description="Take a moment to review your information. You can make changes before submitting your application."
      />
      <div className="review-intro-note">
        <span aria-hidden="true">↳</span> Your draft stays in this tab. No
        application has been submitted.
      </div>
      <ApplicationReview
        payload={validationSummary.payload}
        onEdit={edit}
        disabled={s.frozen}
      />
      <form
        className="review-submit"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          void s.submit();
        }}
      >
        {import.meta.env.DEV && (
          <details className="review-demo">
            <summary>Development simulation · synthetic data only</summary>
            <p>
              No information is sent to Steward Companion. Use invented
              applicant details only. A demo receipt is not a received
              application.
            </p>
            <label className="review-demo-toggle">
              <input
                type="checkbox"
                checked={s.demoEnabled}
                disabled={s.frozen}
                onChange={(event) => s.setDemoEnabled(event.target.checked)}
              />{' '}
              Enable simulation using synthetic information
            </label>
            {s.demoEnabled && (
              <label className="ap-field">
                Mock response
                <select
                  className="ap-select"
                  value={s.scenario}
                  disabled={s.frozen}
                  onChange={(event) =>
                    s.setScenario(event.target.value as MockScenario)
                  }
                >
                  <option value="accepted">Accepted (demo)</option>
                  <option value="delayed">Delayed acceptance (demo)</option>
                  <option value="validation-error">
                    Server validation error
                  </option>
                  <option value="network-error">
                    Network error — confirmed not sent
                  </option>
                  <option value="uncertain">Uncertain submission</option>
                  <option value="recruitment-closed">Recruitment closed</option>
                  <option value="rejected">Confirmed rejection</option>
                  <option value="unexpected">Unexpected transport error</option>
                </select>
              </label>
            )}
          </details>
        )}
        <ApplicationDeclarations />
        <div ref={feedback} tabIndex={-1} className="review-feedback">
          <SubmissionFeedback state={s.state} onEdit={edit} />
        </div>
        <p id="submission-availability" className="ap-hint">
          {s.demoEnabled && import.meta.env.DEV
            ? `${missing ? `${missing} required acknowledgement${missing === 1 ? '' : 's'} remaining. ` : ''}Development simulation only. Nothing will be sent to Steward Companion.`
            : 'Live application submission is unavailable while the privacy notice and backend connection await approval.'}
        </p>
        <Button
          type="submit"
          variant="highlight"
          className="review-submit-button"
          loading={s.busy}
          disabled={
            !s.demoEnabled ||
            !import.meta.env.DEV ||
            s.frozen ||
            s.state.status === 'recruitment-closed'
          }
          aria-describedby="submission-availability"
        >
          {s.busy ? 'Submitting application...' : 'Submit application'}
        </Button>
        <p className="review-footnote">
          An application is an expression of interest. It does not guarantee
          selection.
        </p>
      </form>
      <Link
        className="text-link"
        to="/privacy"
        target="_blank"
        rel="noopener noreferrer"
      >
        Privacy notice status ↗
      </Link>
    </Reveal>
  );
}
