import { useId, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

export function Dialog({ trigger, title, children }: { trigger: string; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const titleId = useId(); const descriptionId = useId();
  return <>
    <Button variant="secondary" ref={triggerRef} onClick={() => ref.current?.showModal()}>{trigger}</Button>
    <dialog ref={ref} aria-labelledby={titleId} aria-describedby={descriptionId} onClose={() => triggerRef.current?.focus()} className="dialog">
      <div className="flex items-start justify-between gap-4"><h2 id={titleId} className="font-display text-title">{title}</h2><Button variant="quiet" aria-label="Close dialog" onClick={() => ref.current?.close()}><X aria-hidden="true" /></Button></div>
      <div id={descriptionId} className="mt-4 text-muted-foreground">{children}</div>
      <div className="mt-8"><Button onClick={() => ref.current?.close()}>Return to preview</Button></div>
    </dialog>
  </>;
}
