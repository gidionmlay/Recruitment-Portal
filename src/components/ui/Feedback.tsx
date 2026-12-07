import { CircleAlert, CircleCheck, Info, LoaderCircle, TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';

export function Alert({ tone = 'info', title, children, announce = false }: { tone?: 'info' | 'success' | 'warning' | 'destructive'; title: string; children?: ReactNode; announce?: boolean }) {
  const Icon = { info: Info, success: CircleCheck, warning: TriangleAlert, destructive: CircleAlert }[tone];
  return <div className={`alert alert--${tone}`} role={announce ? (tone === 'destructive' ? 'alert' : 'status') : undefined}>
    <Icon aria-hidden="true" /><div><strong>{title}</strong>{children && <div className="mt-1 text-caption">{children}</div>}</div>
  </div>;
}
export function LoadingState({ label = 'Loading preview…' }: { label?: string }) {
  return <div className="loading-state" role="status"><LoaderCircle className="spinner" aria-hidden="true" /><span>{label}</span></div>;
}
export function EmptyState({ title, children }: { title: string; children: ReactNode }) {
  return <div className="empty-state"><Info aria-hidden="true" /><h3 className="font-display text-title mt-4">{title}</h3><div className="text-muted-foreground mt-2">{children}</div></div>;
}
