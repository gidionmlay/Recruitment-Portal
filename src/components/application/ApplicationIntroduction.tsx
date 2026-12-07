import { ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router';
import { applicationCopy } from '../../features/application/application.config';
import type { PreselectionStatus } from '../../features/application/application.context';
import { Alert } from '../ui/Feedback';

interface ApplicationIntroductionProps {
  preselection: PreselectionStatus;
  hasExistingProgress: boolean;
  onBegin: () => void;
}

export function ApplicationIntroduction({
  preselection,
  hasExistingProgress,
  onBegin,
}: ApplicationIntroductionProps) {
  const { intro } = applicationCopy;

  return (
    <section aria-labelledby="application-intro-heading">
      <p className="ap-eyebrow">{intro.eyebrow}</p>
      <h1 id="application-intro-heading" className="ap-heading">
        {intro.heading}
      </h1>
      <p className="ap-description">{intro.description}</p>

      <div className="ap-intro__badges">
        <span className="ap-intro__estimate">
          <Clock aria-hidden="true" />
          <span>{intro.estimateLabel}</span>
        </span>
        <span className="ap-intro__estimate-sub">{intro.estimateNote}</span>
      </div>

      {preselection.kind === 'applied' && (
        <div className="mt-6">
          <Alert tone="info" title={`Preselected role: ${preselection.role.title}`}>
            Carried over from the role details page. You remain free to change your primary or
            alternative opportunity during Step 03.
          </Alert>
        </div>
      )}

      {preselection.kind === 'preserved-existing' && (
        <div className="mt-6">
          <Alert tone="info" title={`Keeping your current selection: ${preselection.existingRole.title}`}>
            You already selected {preselection.existingRole.title} in your active draft, so we did
            not overwrite it with {preselection.requestedRole.title}. You can switch roles anytime
            in Step 03.
          </Alert>
        </div>
      )}

      {preselection.kind === 'closed' && (
        <div className="mt-6">
          <Alert tone="warning" title={`${preselection.role.title} is currently closed`}>
            Applications for that specific role are closed, so it was not preselected. You can still
            choose from the open volunteer opportunities in Step 03.
          </Alert>
        </div>
      )}

      {preselection.kind === 'invalid' && (
        <div className="mt-6">
          <Alert tone="warning" title="Requested role link could not be preselected">
            The role identifier in the link was not recognized or is unavailable. You can select
            from all five open volunteer opportunities in Step 03.
          </Alert>
        </div>
      )}

      <div className="ap-intro__ledger">
        <h2 className="ap-intro__ledger-heading">{intro.conditionsHeading}</h2>
        <dl className="ap-intro__conditions">
          {intro.conditions.map(item => (
            <div key={item.label} className="ap-intro__condition-row">
              <dt className="ap-intro__condition-term">{item.label}</dt>
              <dd className="ap-intro__condition-val">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <p className="ap-intro__notice">{intro.memoryNotice}</p>

      <div className="ap-intro__actions">
        <button type="button" className="ap-btn-primary" onClick={onBegin}>
          <span>{hasExistingProgress ? intro.continueLabel : intro.beginLabel}</span>
          <ArrowRight aria-hidden="true" />
        </button>

        <Link to="/opportunities" className="text-link">
          Review role descriptions first
        </Link>
      </div>
    </section>
  );
}
