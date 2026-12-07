import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router';
import { roleDetailsCopy } from '../../../data';
import { buildRoleApplicationHref } from '../../../mocks/opportunities';
import type { Opportunity } from '../../../types/recruitment';

interface OpportunitySummaryProps {
  role: Opportunity;
}

export function OpportunitySummary({ role }: OpportunitySummaryProps) {
  const { summary } = roleDetailsCopy;
  const applyHref = buildRoleApplicationHref(role);

  const rows = [
    { term: summary.fields.location, value: role.location },
    { term: summary.fields.duration, value: role.durationLabel },
    { term: summary.fields.arrangement, value: role.arrangement },
    { term: summary.fields.commitment, value: role.commitmentLabel },
    { term: summary.fields.participation, value: role.compensation },
    { term: summary.fields.audience, value: role.targetAudience },
  ];

  return (
    <aside className="rd-summary" aria-labelledby="opportunity-summary-heading">
      <h2 id="opportunity-summary-heading" className="rd-summary__heading">
        {summary.heading}
      </h2>

      <dl className="rd-summary__list">
        {rows.map(row => (
          <div key={row.term} className="rd-summary__row">
            <dt className="rd-summary__term">{row.term}</dt>
            <dd className="rd-summary__val">{row.value}</dd>
          </div>
        ))}
      </dl>

      {applyHref ? (
        <>
          <Link to={applyHref} className="rd-summary__cta">
            <span>{summary.applyLabel}</span>
            <ArrowUpRight aria-hidden="true" />
          </Link>
          <p className="rd-summary__note">{summary.reassurance}</p>
        </>
      ) : (
        <p className="rd-summary__closed" role="status">
          {summary.closedLabel}
        </p>
      )}
    </aside>
  );
}

