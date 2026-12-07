import { X } from 'lucide-react';
import { useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { applicationCopy } from '../../features/application/application.config';
import { useApplicationFlow } from '../../features/application/application.context';
import { BrandMark } from '../shared/BrandMark';
import { ExitApplicationDialog } from './ExitApplicationDialog';

export function ApplicationHeader() {
  const { hasUnsavedChanges, resetApplication, submission } =
    useApplicationFlow();
  const navigate = useNavigate();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [pendingTarget, setPendingTarget] = useState('/');
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const requestExit = (target: string, triggerEl: HTMLElement | null) => {
    if (!hasUnsavedChanges) {
      resetApplication();
      void navigate(target);
      return;
    }
    lastTriggerRef.current = triggerEl;
    setPendingTarget(target);
    setConfirmOpen(true);
  };

  const handleStay = () => {
    setConfirmOpen(false);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  return (
    <>
      <header className="ap-header">
        <div className="ap-header__inner">
          <div className="ap-header__brand-group">
            <button
              type="button"
              className="ap-header__brand-btn"
              disabled={submission.busy}
              onClick={(event) => requestExit('/', event.currentTarget)}
            >
              <BrandMark />
            </button>
            <span className="ap-header__divider" aria-hidden="true" />
            <span className="ap-header__identity">
              {applicationCopy.header.programLabel}
            </span>
          </div>

          <button
            type="button"
            className="ap-exit-btn"
            disabled={submission.busy}
            onClick={(event) =>
              requestExit('/opportunities', event.currentTarget)
            }
          >
            <span>{applicationCopy.header.exitLabel}</span>
            <X aria-hidden="true" />
          </button>
        </div>
      </header>

      <ExitApplicationDialog
        open={confirmOpen}
        onStay={handleStay}
        onConfirmExit={() => {
          setConfirmOpen(false);
          resetApplication();
          void navigate(pendingTarget);
        }}
      />
    </>
  );
}
