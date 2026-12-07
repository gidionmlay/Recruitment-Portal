import { Check } from 'lucide-react';

export function Progress({ stages, current }: { stages: readonly string[]; current: number }) {
  const position = Math.max(0, Math.min(stages.length - 1, current));
  return <div className="progress">
    <div className="flex justify-between gap-4 text-caption mb-4"><span>Step {position + 1} of {stages.length}</span><span>{stages[position]}</span></div>
    <progress aria-label="Application progress" value={position + 1} max={stages.length} />
    <ol className="progress-stages">{stages.map((stage, index) => <li key={stage} aria-current={index === position ? 'step' : undefined} data-complete={index < position}>
      <span className="progress-number">{index < position ? <Check aria-hidden="true" /> : String(index + 1).padStart(2, '0')}</span><span>{stage}</span>
    </li>)}</ol>
  </div>;
}
