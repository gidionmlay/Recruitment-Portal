import { CircleAlert } from 'lucide-react';
import { useId, type InputHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';

interface FieldProps { label: string; hint?: string; error?: string; }
function FieldShell({ id, label, hint, error, children }: FieldProps & { id: string; children: ReactNode }) {
  return <div className="field">
    <label htmlFor={id}>{label}</label>
    {hint && <p className="field-hint" id={`${id}-hint`}>{hint}</p>}
    {children}
    {error && <p className="field-error" id={`${id}-error`}><CircleAlert aria-hidden="true" />{error}</p>}
  </div>;
}
function describedBy(id: string, hint?: string, error?: string, external?: string) {
  return cx(hint && `${id}-hint`, error && `${id}-error`, external) || undefined;
}
export function Input({ label, hint, error, id: providedId, className, ...props }: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  const generatedId = useId(); const id = providedId ?? generatedId;
  return <FieldShell {...{ id, label, hint, error }}><input {...props} id={id} aria-invalid={error ? true : undefined} aria-describedby={describedBy(id, hint, error, props['aria-describedby'])} className={cx('control', className)} /></FieldShell>;
}
export function Textarea({ label, hint, error, id: providedId, className, ...props }: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const generatedId = useId(); const id = providedId ?? generatedId;
  return <FieldShell {...{ id, label, hint, error }}><textarea rows={4} {...props} id={id} aria-invalid={error ? true : undefined} aria-describedby={describedBy(id, hint, error, props['aria-describedby'])} className={cx('control', className)} /></FieldShell>;
}
export function Select({ label, hint, error, id: providedId, className, children, ...props }: FieldProps & SelectHTMLAttributes<HTMLSelectElement>) {
  const generatedId = useId(); const id = providedId ?? generatedId;
  return <FieldShell {...{ id, label, hint, error }}><select {...props} id={id} aria-invalid={error ? true : undefined} aria-describedby={describedBy(id, hint, error, props['aria-describedby'])} className={cx('control', className)}>{children}</select></FieldShell>;
}
export function Choice({ children, className, ...props }: InputHTMLAttributes<HTMLInputElement> & { children: ReactNode }) {
  return <label className={cx('choice', className)}><input {...props} type={props.type ?? 'checkbox'} /><span>{children}</span></label>;
}
export function SelectionCard({ title, description, ...props }: Omit<InputHTMLAttributes<HTMLInputElement>, 'title'> & { title: string; description: string }) {
  return <label className="selection-card"><input {...props} type="radio" /><span><strong>{title}</strong><span className="block text-caption text-muted-foreground mt-2">{description}</span></span></label>;
}
