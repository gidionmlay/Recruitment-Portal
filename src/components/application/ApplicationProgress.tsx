import { APPLICATION_STEPS } from '../../features/application/application.config';
import { cx } from '../../utils/cx';

interface ApplicationProgressProps {
  currentStep: 1 | 2 | 3 | 4 | 5 | 6;
}

export function ApplicationProgress({ currentStep }: ApplicationProgressProps) {
  const total = APPLICATION_STEPS.length;
  const activeStep =
    APPLICATION_STEPS.find(step => step.number === currentStep) ?? APPLICATION_STEPS[0]!;

  return (
    <div className="ap-progress">
      <div className="ap-progress__meta">
        <span className="ap-progress__count">
          Step {String(currentStep).padStart(2, '0')} of {String(total).padStart(2, '0')}
        </span>
        <span className="ap-progress__label">{activeStep.label}</span>
      </div>

      <div
        role="progressbar"
        aria-label="Application progress"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={currentStep}
        aria-valuetext={`Step ${currentStep} of ${total}: ${activeStep.label}`}
        className="ap-progress__segments"
      >
        {APPLICATION_STEPS.map(step => (
          <span
            key={step.number}
            className={cx(
              'ap-progress__segment',
              step.number < currentStep && 'ap-progress__segment--done',
              step.number === currentStep && 'ap-progress__segment--active',
            )}
          />
        ))}
      </div>

      <ol className="ap-progress__list" aria-label="Application stages">
        {APPLICATION_STEPS.map(step => (
          <li
            key={step.number}
            className="ap-progress__step-name"
            aria-current={step.number === currentStep ? 'step' : undefined}
          >
            {step.code} {step.shortLabel}
          </li>
        ))}
      </ol>
    </div>
  );
}

