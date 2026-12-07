import { Check } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { motion, useReducedMotion } from 'motion/react';
import { ApplicationReceipt } from '../components/application/review/ApplicationReceipt';
import { RecruitmentNextSteps } from '../components/application/review/RecruitmentNextSteps';
import { Alert } from '../components/ui/Feedback';
import { Reveal } from '../components/shared/Reveal';
import { useApplicationFlow } from '../features/application/application.context';
import { motionSeconds } from '../design/motion';

export function ConfirmationIllustration() {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className="confirmation-illustration"
      aria-hidden="true"
      initial={reduced ? false : { opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: reduced ? 0 : motionSeconds('slow') }}
    >
      <span />
      <Check strokeWidth={1.3} />
    </motion.div>
  );
}
export function ConfirmationPage() {
  const { submission } = useApplicationFlow();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    document.title = 'Application status — Steward Companion';
    window.scrollTo({ top: 0, behavior: 'auto' });
    heading.current?.focus({ preventScroll: true });
  }, []);
  const receipt =
    submission.state.status === 'accepted' ? submission.state.receipt : null;
  if (!receipt || (receipt.source === 'mock' && !import.meta.env.DEV))
    return (
      <section className="confirmation-page">
        <p className="ap-eyebrow">Application status</p>
        <h1 ref={heading} tabIndex={-1} className="ap-heading">
          No receipt is available in this tab.
        </h1>
        <p className="ap-description">
          We cannot confirm an application from this page alone. Refreshing
          clears the in-memory receipt; secure receipt recovery is not available
          yet. This does not establish whether a previous submission was
          received.
        </p>
        <div className="my-6">
          <Alert title="Live submission is not available">
            This portal has no approved backend connection. Development
            demonstrations do not send an application.
          </Alert>
        </div>
        <Link className="button button--secondary" to="/">
          Return home
        </Link>
      </section>
    );
  const demo = receipt.source === 'mock';
  return (
    <Reveal immediate duration={motionSeconds('moderate')}>
      <section className="confirmation-page">
        {demo && (
          <Alert
            tone="warning"
            title="Development demonstration — no application was sent"
          >
            This is a simulated acceptance, not a real recruitment receipt. No
            review or follow-up will take place for this demo.
          </Alert>
        )}
        <ConfirmationIllustration />
        <p className="ap-eyebrow">
          {demo ? 'DEMO APPLICATION RECEIVED' : 'APPLICATION RECEIVED'}
        </p>
        <h1 className="ap-heading" ref={heading} tabIndex={-1}>
          A meaningful first step.
        </h1>
        <p className="ap-description">
          Thank you for taking the time to share your interests, ambitions and
          potential with Steward Companion.
        </p>
        <ApplicationReceipt receipt={receipt} />
        <RecruitmentNextSteps />
        <Link className="button button--primary confirmation-home" to="/">
          Return home <span aria-hidden="true">↗</span>
        </Link>
        <p className="confirmation-motto">Learn. Explore. Build.</p>
      </section>
    </Reveal>
  );
}
