import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useApplicationFlow } from '../../features/application/application.context';
import { cx } from '../../utils/cx';

interface ApplicationActionsProps {
  onBack?: () => void;
  backLabel?: string;
  nextLabel?: string;
  isFinalStep?: boolean;
}

export function ApplicationActions({
  onBack,
  backLabel = 'Previous',
  nextLabel = 'Continue',
  isFinalStep = false,
}: ApplicationActionsProps) {
  const { isReviewEditing, cancelReviewEdit } = useApplicationFlow();
  const navigate = useNavigate();
  if (isReviewEditing) {
    backLabel = 'Cancel edits';
    nextLabel = 'Save changes';
    onBack = () => {
      cancelReviewEdit();
      void navigate('/apply/review');
    };
  }
  return (
    <div className="ap-actions">
      {onBack ? (
        <button type="button" className="ap-btn-secondary" onClick={onBack}>
          <ArrowLeft aria-hidden="true" />
          <span>{backLabel}</span>
        </button>
      ) : (
        <span />
      )}

      <button
        type="submit"
        className={cx(
          'ap-btn-primary',
          isFinalStep && 'ap-btn-primary--energy',
        )}
      >
        <span>{nextLabel}</span>
        <ArrowRight aria-hidden="true" />
      </button>
    </div>
  );
}
