import { Plus } from 'lucide-react';
import type { ReactNode } from 'react';

export function Accordion({ title, children }: { title: string; children: ReactNode }) {
  return <details className="accordion"><summary>{title}<Plus aria-hidden="true" /></summary><div className="accordion-content">{children}</div></details>;
}
