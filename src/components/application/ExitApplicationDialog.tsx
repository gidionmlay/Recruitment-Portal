import { X } from 'lucide-react';
import { useEffect, useId, useRef } from 'react';
import { applicationCopy } from '../../features/application/application.config';
import { Button } from '../ui/Button';

interface ExitApplicationDialogProps {
  open: boolean;
  onStay: () => void;
  onConfirmExit: () => void;
}

export function ExitApplicationDialog({
  open,
  onStay,
  onConfirmExit,
}: ExitApplicationDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const stayBtnRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descId = useId();
  const { exitDialog } = applicationCopy;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
      stayBtnRef.current?.focus();
    } else if (!open && dialog.open) {
      if (typeof dialog.close === 'function') {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
      }
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descId}
      className="dialog"
      onCancel={event => {
        event.preventDefault();
        onStay();
      }}
    >
      <div className="flex items-start justify-between gap-4">
        <h2 id={titleId} className="font-display text-title">
          {exitDialog.title}
        </h2>
        <Button variant="quiet" aria-label="Close exit confirmation" onClick={onStay}>
          <X aria-hidden="true" />
        </Button>
      </div>

      <p id={descId} className="mt-4 text-muted-foreground text-body">
        {exitDialog.description}
      </p>

      <div className="ap-dialog-actions">
        <Button ref={stayBtnRef} variant="secondary" onClick={onStay}>
          {exitDialog.stayLabel}
        </Button>
        <Button variant="destructive" onClick={onConfirmExit}>
          {exitDialog.leaveLabel}
        </Button>
      </div>
    </dialog>
  );
}
