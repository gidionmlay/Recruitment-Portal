import { Alert, LoadingState } from '../../ui/Feedback';
import type { DataEntryStepIndex } from '../../../features/application/application.types';
import type { SubmissionState } from '../../../features/application/submission/submission.types';

export function SubmissionFeedback({
  state,
  onEdit,
}: {
  state: SubmissionState;
  onEdit: (step: DataEntryStepIndex) => void;
}) {
  if (state.status === 'submitting' || state.status === 'validating')
    return (
      <LoadingState
        label={
          state.status === 'submitting'
            ? 'Submitting application...'
            : 'Checking your application...'
        }
      />
    );
  if (state.status === 'uncertain')
    return (
      <Alert
        tone="warning"
        title="We could not confirm your submission"
        announce
      >
        Your application may have reached the service. Your draft is still here,
        and no second submission will be made. Status checking and safe retry
        are not available until the backend recovery contract is confirmed. Keep
        this tab open; refreshing clears this draft.
      </Alert>
    );
  if (state.status === 'recruitment-closed')
    return (
      <Alert
        tone="warning"
        title="Recruitment is closed for this opportunity"
        announce
      >
        Your responses are still here. Edit your opportunity selection to
        consider another available role.
      </Alert>
    );
  if (state.status === 'rejected')
    return (
      <Alert
        tone="destructive"
        title={
          state.reason === 'network-not-sent'
            ? 'The application was not sent'
            : state.reason === 'unavailable'
              ? 'Live submission is not available'
              : 'The application was not accepted'
        }
        announce
      >
        {state.reason === 'network-not-sent'
          ? 'This simulation confirms that no request was sent. Your responses are preserved. You can try again.'
          : state.reason === 'declined'
            ? 'The service confirmed that it did not accept this application. Your responses are preserved for review.'
            : 'The approved privacy notice and backend connection are still needed. Nothing has been sent.'}
      </Alert>
    );
  if (state.status === 'validation-error')
    return (
      <Alert
        tone="destructive"
        title="A few details need your attention"
        announce
      >
        <ul className="review-errors">
          {state.issues.map((issue, index) => (
            <li key={`${issue.field}-${index}`}>
              {issue.step < 6 ? (
                <button
                  type="button"
                  className="text-link"
                  onClick={() => onEdit(issue.step as DataEntryStepIndex)}
                >
                  Step 0{issue.step}: {issue.message}
                </button>
              ) : (
                <a
                  className="text-link"
                  href={
                    issue.field.startsWith('declarations.')
                      ? `#declaration-${issue.field.split('.')[1]}`
                      : '#declaration-status'
                  }
                >
                  {issue.message}
                </a>
              )}
            </li>
          ))}
        </ul>
      </Alert>
    );
  return null;
}
